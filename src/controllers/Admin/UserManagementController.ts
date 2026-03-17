import User from "../../models/User";
import EmailData from "../../models/emailData";
import _RS from "../../helpers/ResponseHelper";
import Auth from "../../Utils/Auth";
import { Types } from "mongoose";

export class UserManagementController {
  static async getUserList(req, res, next) {
    const startTime = new Date().getTime();
    try {
      const {
        page = 1,
        limit = 10,
        search,
        isActive,
        start_date,
        end_date,
        reporterId: queryReporterId,
      } = req.query;

      const reporterId = req.user?.id;
      if (!reporterId) {
        return _RS.unAuthenticated(
          res,
          "UNAUTHORIZED",
          "Unauthorized",
          {},
          startTime,
          0
        );
      }

      const userType = (req.user as any)?.type || (req.user as any)?.userType;
      const matchStage: any = { userType: "user" };
      // User.reporterId = Sub-admin who created them; Sub-admin.reporterId = Admin who created them
      if (userType === "SuperAdmin") {
        if (queryReporterId) {
          const reporter = await User.findById(queryReporterId).select("userType").lean();
          if (reporter?.userType === "Admin") {
            const subAdmins = await User.find({ userType: "SubAdmin", reporterId: new Types.ObjectId(queryReporterId as string) }).select("_id").lean();
            matchStage.reporterId = { $in: subAdmins.map((s) => s._id) };
          } else if (reporter?.userType === "SubAdmin") {
            matchStage.reporterId = new Types.ObjectId(queryReporterId as string);
          }
        }
      } else if (userType === "Admin") {
        const subAdmins = await User.find({ userType: "SubAdmin", reporterId: new Types.ObjectId(reporterId) }).select("_id").lean();
        const subAdminIds = subAdmins.map((s) => s._id);
        matchStage.reporterId = { $in: subAdminIds };
        if (queryReporterId) {
          const allowedAdminId = reporterId;
          const allowedSubIds = subAdminIds.map((id) => id.toString());
          if (queryReporterId === allowedAdminId) {
            matchStage.reporterId = { $in: subAdminIds };
          } else if (allowedSubIds.includes(queryReporterId as string)) {
            matchStage.reporterId = new Types.ObjectId(queryReporterId as string);
          }
        }
      } else {
        matchStage.reporterId = new Types.ObjectId(reporterId);
        if (queryReporterId && queryReporterId === reporterId) {
          matchStage.reporterId = new Types.ObjectId(queryReporterId as string);
        }
      }

      if (search) {
        matchStage.$or = [
          { name: { $regex: search, $options: "i" } },
          { email: { $regex: search, $options: "i" } },
          { mobileNumber: { $regex: search, $options: "i" } },
          { suid: { $regex: search, $options: "i" } },
        ];
      }
      if (isActive !== undefined && isActive !== "")
        matchStage.isActive = isActive === "true";

      if (start_date || end_date) {
        matchStage.created_at = {};
        if (start_date)
          matchStage.created_at.$gte = new Date(start_date as string);
        if (end_date) {
          const end = new Date(end_date as string);
          end.setHours(23, 59, 59, 999);
          matchStage.created_at.$lte = end;
        }
      }

      const pipeline: any[] = [{ $match: matchStage }];

      pipeline.push(
        {
          $lookup: {
            from: "emaildatas",
            let: { mobile: "$mobileNumber" },
            pipeline: [
              { $match: { $expr: { $eq: ["$mobileNumber", "$$mobile"] } } },
              { $sort: { mailReceivedAt: -1 } },
              { $limit: 1 },
              { $project: { location: 1, mailReceivedAt: 1, _id: 0 } },
            ],
            as: "lastLocationInfo",
          },
        },
        {
          $addFields: {
            lastLocation: { $ifNull: [{ $arrayElemAt: ["$lastLocationInfo.location", 0] }, null] },
            lastLocationAt: { $ifNull: [{ $arrayElemAt: ["$lastLocationInfo.mailReceivedAt", 0] }, null] },
          },
        },
        { $project: { lastLocationInfo: 0 } },
        // Sort by latest location time descending (most recent first)
        { $sort: { lastLocationAt: -1, created_at: -1 } },
        {
          $facet: {
            docs: [
              { $skip: (Number(page) - 1) * Number(limit) },
              { $limit: Number(limit) },
              { $project: { password: 0 } },
            ],
            totalDocs: [{ $count: "count" }],
          },
        }
      );

      const result = await User.aggregate(pipeline);

      const docs = result[0]?.docs || [];
      const totalCount = result[0]?.totalDocs[0]?.count || 0;

      return _RS.ok(
        res,
        "SUCCESS",
        "Users fetched successfully",
        {
          list: { docs },
          totalDocs: totalCount,
        },
        startTime
      );
    } catch (err) {
      next(err);
    }
  }

  static async exportUserList(req, res, next) {
    const startTime = new Date().getTime();
    try {
      const { search, isActive, start_date, end_date, reporterId: queryReporterId } = req.query;

      const reporterId = req.user?.id;
      if (!reporterId) {
        return _RS.unAuthenticated(
          res,
          "UNAUTHORIZED",
          "Unauthorized",
          {},
          startTime,
          0
        );
      }

      const userType = (req.user as any)?.type || (req.user as any)?.userType;
      const matchStage: any = { userType: "user" };
      // User.reporterId = Sub-admin; Sub-admin.reporterId = Admin
      if (userType === "SuperAdmin") {
        if (queryReporterId) {
          const reporter = await User.findById(queryReporterId).select("userType").lean();
          if (reporter?.userType === "Admin") {
            const subAdmins = await User.find({ userType: "SubAdmin", reporterId: new Types.ObjectId(queryReporterId as string) }).select("_id").lean();
            matchStage.reporterId = { $in: subAdmins.map((s) => s._id) };
          } else if (reporter?.userType === "SubAdmin") {
            matchStage.reporterId = new Types.ObjectId(queryReporterId as string);
          }
        }
      } else if (userType === "Admin") {
        const subAdmins = await User.find({ userType: "SubAdmin", reporterId: new Types.ObjectId(reporterId) }).select("_id").lean();
        const subAdminIds = subAdmins.map((s) => s._id);
        matchStage.reporterId = { $in: subAdminIds };
        if (queryReporterId) {
          const allowedSubIds = subAdminIds.map((id) => id.toString());
          if (queryReporterId === reporterId) {
            matchStage.reporterId = { $in: subAdminIds };
          } else if (allowedSubIds.includes(queryReporterId as string)) {
            matchStage.reporterId = new Types.ObjectId(queryReporterId as string);
          }
        }
      } else {
        matchStage.reporterId = new Types.ObjectId(reporterId);
        if (queryReporterId && queryReporterId === reporterId) {
          matchStage.reporterId = new Types.ObjectId(queryReporterId as string);
        }
      }

      if (search) {
        matchStage.$or = [
          { name: { $regex: search, $options: "i" } },
          { email: { $regex: search, $options: "i" } },
          { mobileNumber: { $regex: search, $options: "i" } },
          { suid: { $regex: search, $options: "i" } },
        ];
      }
      if (isActive !== undefined && isActive !== "")
        matchStage.isActive = isActive === "true";

      if (start_date || end_date) {
        matchStage.created_at = {};
        if (start_date)
          matchStage.created_at.$gte = new Date(start_date as string);
        if (end_date) {
          const end = new Date(end_date as string);
          end.setHours(23, 59, 59, 999);
          matchStage.created_at.$lte = end;
        }
      }

      const docs = await User.aggregate([
        { $match: matchStage },
        {
          $lookup: {
            from: "emaildatas",
            let: { mobile: "$mobileNumber" },
            pipeline: [
              { $match: { $expr: { $eq: ["$mobileNumber", "$$mobile"] } } },
              { $sort: { mailReceivedAt: -1 } },
              { $limit: 1 },
              { $project: { location: 1, mailReceivedAt: 1, _id: 0 } },
            ],
            as: "lastLocationInfo",
          },
        },
        {
          $addFields: {
            lastLocation: { $ifNull: [{ $arrayElemAt: ["$lastLocationInfo.location", 0] }, null] },
            lastLocationAt: { $ifNull: [{ $arrayElemAt: ["$lastLocationInfo.mailReceivedAt", 0] }, null] },
          },
        },
        { $project: { lastLocationInfo: 0, password: 0 } },
        // Sort export by latest location time as well
        { $sort: { lastLocationAt: -1, created_at: -1 } },
      ]);

      return _RS.ok(
        res,
        "SUCCESS",
        "Users exported successfully",
        { list: docs },
        startTime
      );
    } catch (err) {
      next(err);
    }
  }

  static async addUser(req, res, next) {
    const startTime = new Date().getTime();
    try {
      let reporterId = req.body.reporterId || req.user?.id;
      if (!reporterId) {
        return _RS.unAuthenticated(
          res,
          "UNAUTHORIZED",
          "Unauthorized",
          {},
          startTime,
          0
        );
      }
      let superReporterId = null;
      let reporter: any = null;
      if (req.body.reporterId) {
        reporter = await User.findById(reporterId);
        if (!reporter || reporter.userType !== "SubAdmin") {
          return _RS.badRequest(res, "BADREQUEST", "Invalid reporter (must be a Sub-admin)", {}, startTime);
        }
        if (reporter.reporterId) {
          superReporterId = new Types.ObjectId(reporter.reporterId.toString());
        }
      }

      const {
        name,
        mobileNumber,
        email,
        location,
        latitude,
        longitude,
        isActive = true,
        suid,
        strength = 0,
        profilePic,
      } = req.body;

      if (reporter) {
        const maxUsers = Number(reporter.strength) || 0;
        const currentCount = await User.countDocuments({
          userType: "user",
          reporterId: new Types.ObjectId(reporterId as string),
        });
        if (currentCount >= maxUsers) {
          return _RS.badRequest(
            res,
            "BADREQUEST",
            `Sub-admin cannot have more than ${maxUsers} users under them (limit reached).`,
            {},
            startTime
          );
        }
      }

      const emailVal = email?.trim()?.toLowerCase() || "";
      if (emailVal) {
        const existingUser = await User.findOne({ email: emailVal });
        if (existingUser) {
          return _RS.conflict(
            res,
            "CONFLICT",
            "User with this email already exists",
            {},
            startTime
          );
        }
      }

      const encryptedPassword = await Auth.encryptPassword("Test@123");

      const createPayload: any = {
        name,
        mobileNumber,
        userType: "user",
        email: emailVal || null,
        password: encryptedPassword,
        suid,
        location: location || null,
        latitude: latitude != null ? Number(latitude) : undefined,
        longitude: longitude != null ? Number(longitude) : undefined,
        isActive: isActive !== false,
        strength: strength || 0,
        profilePic: profilePic || null,
        reporterId: new Types.ObjectId(reporterId as string),
      };
      if (superReporterId) {
        createPayload.superReporterId = superReporterId;
      }
      const user = await User.create(createPayload);

      const userObj = user.toObject();
      delete userObj.password;

      return _RS.created(
        res,
        "CREATED",
        "User added successfully",
        userObj
      );
    } catch (err) {
      next(err);
    }
  }

  static async updateUser(req, res, next) {
    const startTime = new Date().getTime();
    try {
      const rawId = req.body._id;
      const _id = rawId && typeof rawId === "object" && rawId.toString ? rawId.toString() : rawId;
      const reporterId = req.user?.id?.toString?.() || req.user?.id;
      const currentUserType = (req.user as any)?.type || (req.user as any)?.userType;

      const user: any = await User.findById(_id);
      if (!user) {
        return _RS.notFound(res, "NOTFOUND", "User not found", {}, startTime);
      }

      if (currentUserType !== "SuperAdmin") {
        const userReporterId = user.reporterId?.toString?.() || user.reporterId;
        let allowed = userReporterId === reporterId;
        if (!allowed && currentUserType === "Admin") {
          const subAdmins = await User.find({ userType: "SubAdmin", reporterId: new Types.ObjectId(reporterId) }).select("_id").lean();
          const allowedIds = [reporterId, ...subAdmins.map((s) => s._id.toString())];
          allowed = allowedIds.includes(userReporterId);
        }
        if (!allowed) {
          return _RS.unAuthorize(
            res,
            "FORBIDDEN",
            "You can only update users created by you or your sub-admins",
            {},
            startTime
          );
        }
      }

      const {
        name,
        mobileNumber,
        email,
        location,
        latitude,
        longitude,
        isActive,
        password,
        profilePic,
        strength,
        suid,
        reporterId: bodyReporterId,
      } = req.body;

      if (bodyReporterId) {
        const newReporter: any = await User.findById(bodyReporterId);
        if (newReporter && newReporter.userType === "SubAdmin") {
          const maxUsers = Number(newReporter.strength) || 0;
          const currentCount = await User.countDocuments({
            userType: "user",
            reporterId: new Types.ObjectId(bodyReporterId),
            _id: { $ne: user._id },
          });
          if (currentCount >= maxUsers) {
            return _RS.badRequest(
              res,
              "BADREQUEST",
              `That Sub-admin cannot have more than ${maxUsers} users under them (limit reached).`,
              {},
              startTime
            );
          }
        }
      }

      if (email !== undefined && email !== null && String(email).trim()) {
        const newEmail = email.trim().toLowerCase();
        const existingWithEmail = await User.findOne({
          email: newEmail,
          _id: { $ne: user._id },
        });
        if (existingWithEmail) {
          return _RS.conflict(
            res,
            "CONFLICT",
            "User with this email already exists",
            {},
            startTime
          );
        }
        user.email = newEmail;
      }
      if (name !== undefined) user.name = name;
      if (suid !== undefined) user.suid = suid != null ? String(suid).trim() : "";
      if (mobileNumber !== undefined) user.mobileNumber = mobileNumber;
      if (location !== undefined) user.location = location;
      if (latitude !== undefined) user.latitude = latitude != null ? Number(latitude) : undefined;
      if (longitude !== undefined) user.longitude = longitude != null ? Number(longitude) : undefined;
      if (isActive !== undefined) user.isActive = isActive === true || isActive === "true";
      if (profilePic !== undefined) user.profilePic = profilePic;
      if (strength !== undefined) user.strength = strength;
      if (bodyReporterId) {
        const reporter: any = await User.findById(bodyReporterId);
        if (reporter && reporter.userType === "SubAdmin") {
          user.reporterId = new Types.ObjectId(bodyReporterId);
          user.superReporterId = reporter.reporterId
            ? new Types.ObjectId(reporter.reporterId.toString())
            : null;
        }
      }

      if (password && password.trim()) {
        user.password = await Auth.encryptPassword(password);
      }

      await user.save();

      const userObj = user.toObject();
      delete userObj.password;

      return _RS.ok(
        res,
        "SUCCESS",
        "User updated successfully",
        userObj,
        startTime
      );
    } catch (err) {
      next(err);
    }
  }

  static async getUserLocation(req, res, next) {
    const startTime = new Date().getTime();
    try {
      const userId = req.params.id;
      const reporterId = req.user?.id;
      const currentUserType = (req.user as any)?.type || (req.user as any)?.userType;

      const user: any = await User.findById(userId).select("-password");
      if (!user) {
        return _RS.notFound(res, "NOTFOUND", "User not found", {}, startTime);
      }

      if (currentUserType !== "SuperAdmin") {
        const userReporterId = user.reporterId?.toString?.() || user.reporterId;
        let allowed = userReporterId === reporterId;
        if (!allowed && currentUserType === "Admin") {
          const subAdmins = await User.find({ userType: "SubAdmin", reporterId: new Types.ObjectId(reporterId) }).select("_id").lean();
          allowed = [reporterId, ...subAdmins.map((s) => s._id.toString())].includes(userReporterId);
        }
        if (!allowed) {
          return _RS.unAuthorize(
            res,
            "FORBIDDEN",
            "You can only view location of users created by you or your sub-admins",
            {},
            startTime
          );
        }
      }

      const locations: Array<{
        latitude: number;
        longitude: number;
        location?: string;
        mailReceivedAt?: Date | string | null;
        imageUrl?: string | null;
      }> = [];

      if (user.mobileNumber) {
        const alerts = await EmailData.find({
          mobileNumber: user.mobileNumber,
          latitude: { $ne: null },
          longitude: { $ne: null },
        })
          .sort({ mailReceivedAt: -1 })
          .lean();
        alerts.forEach((a: any) => {
          if (a.latitude != null && a.longitude != null) {
            locations.push({
              latitude: a.latitude,
              longitude: a.longitude,
              location: a.location,
              mailReceivedAt: a.mailReceivedAt,
              imageUrl: a.imageUrl || null,
            });
          }
        });
      }

      const payload = {
        user: {
          _id: user._id,
          name: user.name,
          mobileNumber: user.mobileNumber,
          email: user.email,
          location: user.location,
          latitude: user.latitude,
          longitude: user.longitude,
        },
        locations,
      };

      return _RS.ok(res, "SUCCESS", "User location fetched", payload, startTime);
    } catch (err) {
      next(err);
    }
  }

  static async exportAttendanceRegister(req, res, next) {
    const startTime = new Date().getTime();
    try {
      const { search, start_date, end_date } = req.query;

      if (!start_date || !end_date) {
        return _RS.badRequest(
          res,
          "BADREQUEST",
          "start_date and end_date are required",
          {},
          startTime
        );
      }

      const reporterId = req.user?.id;
      if (!reporterId) {
        return _RS.unAuthenticated(
          res,
          "UNAUTHORIZED",
          "Unauthorized",
          {},
          startTime,
          0
        );
      }

      const userType = (req.user as any)?.type || (req.user as any)?.userType;
      const matchStage: any = { userType: "user" };
      if (userType === "SuperAdmin") {
      } else if (userType === "Admin") {
        const subAdmins = await User.find({ userType: "SubAdmin", reporterId: new Types.ObjectId(reporterId) }).select("_id").lean();
        const reporterIds = [new Types.ObjectId(reporterId), ...subAdmins.map((s) => s._id)];
        matchStage.reporterId = { $in: reporterIds };
      } else {
        matchStage.reporterId = new Types.ObjectId(reporterId);
      }

      if (search) {
        matchStage.$or = [
          { name: { $regex: search, $options: "i" } },
          { email: { $regex: search, $options: "i" } },
          { mobileNumber: { $regex: search, $options: "i" } },
          { suid: { $regex: search, $options: "i" } },
        ];
      }

      const startDate = new Date(start_date as string);
      const endDate = new Date(end_date as string);
      endDate.setHours(23, 59, 59, 999);

      const docs = await User.aggregate([
        { $match: matchStage },
        {
          $lookup: {
            from: "emaildatas",
            let: { mobile: "$mobileNumber" },
            pipeline: [
              {
                $match: {
                  $expr: { $eq: ["$mobileNumber", "$$mobile"] },
                  mailReceivedAt: { $gte: startDate, $lte: endDate },
                },
              },
              {
                $project: {
                  dateStr: {
                    $dateToString: { format: "%Y-%m-%d", date: "$mailReceivedAt" },
                  },
                },
              },
              { $group: { _id: null, dates: { $addToSet: "$dateStr" } } },
            ],
            as: "attendanceInfo",
          },
        },
        {
          $addFields: {
            attendanceDates: {
              $ifNull: [
                { $arrayElemAt: ["$attendanceInfo.dates", 0] },
                [],
              ],
            },
          },
        },
        { $project: { password: 0, attendanceInfo: 0 } },
        { $sort: { name: 1, created_at: -1 } },
      ]);

      return _RS.ok(
        res,
        "SUCCESS",
        "Attendance exported successfully",
        { list: docs },
        startTime
      );
    } catch (err) {
      next(err);
    }
  }

  static async exportEmailDataCountByDay(req, res, next) {
    const startTime = new Date().getTime();
    try {
      const { start_date, end_date } = req.query;

      if (!start_date || !end_date) {
        return _RS.badRequest(
          res,
          "BADREQUEST",
          "start_date and end_date are required",
          {},
          startTime
        );
      }

      const reporterId = req.user?.id;
      if (!reporterId) {
        return _RS.unAuthenticated(
          res,
          "UNAUTHORIZED",
          "Unauthorized",
          {},
          startTime,
          0
        );
      }

      const userType = (req.user as any)?.type || (req.user as any)?.userType;
      const matchStage: any = { userType: "user" };
      if (userType === "SuperAdmin") {
      } else if (userType === "Admin") {
        const subAdmins = await User.find({ userType: "SubAdmin", reporterId: new Types.ObjectId(reporterId) }).select("_id").lean();
        const reporterIds = [new Types.ObjectId(reporterId), ...subAdmins.map((s) => s._id)];
        matchStage.reporterId = { $in: reporterIds };
      } else {
        matchStage.reporterId = new Types.ObjectId(reporterId);
      }

      const startDate = new Date(start_date as string);
      const endDate = new Date(end_date as string);
      endDate.setHours(23, 59, 59, 999);

      const docs = await User.aggregate([
        { $match: matchStage },
        {
          $lookup: {
            from: "emaildatas",
            let: { mobile: "$mobileNumber" },
            pipeline: [
              {
                $match: {
                  $expr: { $eq: ["$mobileNumber", "$$mobile"] },
                  mailReceivedAt: { $gte: startDate, $lte: endDate },
                },
              },
              {
                $group: {
                  _id: {
                    $dateToString: { format: "%Y-%m-%d", date: "$mailReceivedAt" },
                  },
                  count: { $sum: 1 },
                },
              },
              { $project: { dateStr: "$_id", count: 1, _id: 0 } },
            ],
            as: "emailDataCountByDate",
          },
        },
        { $project: { password: 0 } },
        { $sort: { name: 1, created_at: -1 } },
      ]);

      return _RS.ok(
        res,
        "SUCCESS",
        "Email data count by day exported successfully",
        { list: docs },
        startTime
      );
    } catch (err) {
      next(err);
    }
  }

  static async updateUserStatus(req, res, next) {
    const startTime = new Date().getTime();
    try {
      const { _id } = req.body;
      const reporterId = req.user?.id;
      const currentUserType = (req.user as any)?.type || (req.user as any)?.userType;

      const user: any = await User.findById(_id);
      if (!user) {
        return _RS.notFound(res, "NOTFOUND", "User not found", {}, startTime);
      }

      if (currentUserType !== "SuperAdmin") {
        const userReporterId = user.reporterId?.toString?.() || user.reporterId;
        let allowed = userReporterId === reporterId;
        if (!allowed && currentUserType === "Admin") {
          const subAdmins = await User.find({ userType: "SubAdmin", reporterId: new Types.ObjectId(reporterId) }).select("_id").lean();
          allowed = [reporterId, ...subAdmins.map((s) => s._id.toString())].includes(userReporterId);
        }
        if (!allowed) {
          return _RS.unAuthorize(
            res,
            "FORBIDDEN",
            "You can only update status of users created by you or your sub-admins",
            {},
            startTime
          );
        }
      }

      user.isActive = !user.isActive;
      await user.save();

      const userObj = user.toObject();
      delete userObj.password;

      return _RS.ok(
        res,
        "SUCCESS",
        "Status updated successfully",
        userObj,
        startTime
      );
    } catch (err) {
      next(err);
    }
  }

  static async deleteUser(req, res, next) {
    const startTime = new Date().getTime();
    try {
      const { _id } = req.body;
      const reporterId = req.user?.id?.toString?.() || req.user?.id;
      const currentUserType = (req.user as any)?.type || (req.user as any)?.userType;

      const user: any = await User.findById(_id);
      if (!user) {
        return _RS.notFound(res, "NOTFOUND", "User not found", {}, startTime);
      }

      if (currentUserType !== "SuperAdmin") {
        const userReporterId = user.reporterId?.toString?.() || user.reporterId;
        let allowed = userReporterId === reporterId;
        if (!allowed && currentUserType === "Admin") {
          const subAdmins = await User.find({ userType: "SubAdmin", reporterId: new Types.ObjectId(reporterId) }).select("_id").lean();
          allowed = [reporterId, ...subAdmins.map((s) => s._id.toString())].includes(userReporterId);
        }
        if (!allowed) {
          return _RS.unAuthorize(
            res,
            "FORBIDDEN",
            "You can only delete users created by you or your sub-admins",
            {},
            startTime
          );
        }
      }

      await User.findByIdAndDelete(_id);

      return _RS.ok(
        res,
        "SUCCESS",
        "User deleted successfully",
        {},
        startTime
      );
    } catch (err) {
      next(err);
    }
  }
}
