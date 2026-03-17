import User from "../../models/User";
import _RS from "../../helpers/ResponseHelper";
import Auth from "../../Utils/Auth";
import { Types } from "mongoose";

export class SubAdminController {
  static async getSubAdminList(req, res, next) {
    const startTime = new Date().getTime();
    try {
      const {
        page = 1,
        limit = 10,
        search,
        isActive,
        start_date,
        end_date,
      } = req.query;

      const userType = (req.user as any)?.type || (req.user as any)?.userType;
      if (userType === "SubAdmin") {
        return _RS.unAuthorize(
          res,
          "FORBIDDEN",
          "Sub-admins cannot access this list.",
          {},
          startTime
        );
      }

      const matchStage: any = {
        userType: "SubAdmin",
      };
      if (userType !== "SuperAdmin") {
        matchStage.reporterId = new Types.ObjectId(req.user.id);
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
        { $sort: { created_at: -1 } },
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
        "Sub-admins fetched successfully",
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

  static async addSubAdmin(req, res, next) {
    const startTime = new Date().getTime();
    try {
      const userType = (req.user as any)?.type || (req.user as any)?.userType;
      if (userType !== "Admin" && userType !== "SuperAdmin") {
        return _RS.unAuthorize(
          res,
          "FORBIDDEN",
          "Only Admin or SuperAdmin can add sub-admins.",
          {},
          startTime
        );
      }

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
      let reporter: any = await User.findById(reporterId);
      if (!reporter || reporter.userType !== "Admin") {
        return _RS.badRequest(res, "BADREQUEST", "Invalid reporter (must be an Admin)", {}, startTime);
      }

      const reporterStrength = Number(reporter.strength) || 0;
      const usedStrengthResult = await User.aggregate([
        { $match: { userType: "SubAdmin", reporterId: new Types.ObjectId(reporterId as string) } },
        { $group: { _id: null, total: { $sum: "$strength" } } },
      ]);
      const usedStrength = usedStrengthResult[0]?.total ?? 0;
      const availableStrength = Math.max(0, reporterStrength - usedStrength);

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
      } = req.body;

      const strengthNum = Number(strength) || 0;
      if (strengthNum > reporterStrength) {
        return _RS.badRequest(
          res,
          "BADREQUEST",
          `Sub-admin strength cannot exceed reporter's strength (max ${reporterStrength})`,
          {},
          startTime
        );
      }
      if (strengthNum > availableStrength) {
        return _RS.badRequest(
          res,
          "BADREQUEST",
          `Total strength assigned to sub-admins cannot exceed reporter's strength. Available for this sub-admin: ${availableStrength}`,
          {},
          startTime
        );
      }

      const existingUser = await User.findOne({
        email: email?.trim()?.toLowerCase(),
      });
      if (existingUser) {
        return _RS.conflict(
          res,
          "CONFLICT",
          "User with this email already exists",
          {},
          startTime
        );
      }

      const encryptedPassword = await Auth.encryptPassword("Test@123");

      const user = await User.create({
        name,
        mobileNumber,
        userType: "SubAdmin",
        email: email?.trim()?.toLowerCase(),
        password: encryptedPassword,
        suid,
        location: location || null,
        latitude: latitude != null ? Number(latitude) : undefined,
        longitude: longitude != null ? Number(longitude) : undefined,
        isActive: isActive !== false,
        strength: strengthNum,
        reporterId: new Types.ObjectId(reporterId as string),
      });

      const userObj = user.toObject();
      delete userObj.password;

      return _RS.created(
        res,
        "CREATED",
        "Sub-admin added successfully",
        userObj
      );
    } catch (err) {
      console.log(err,"????");
      next(err);
    }
  }

  static async updateSubAdmin(req, res, next) {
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
        if (userReporterId !== reporterId) {
          return _RS.unAuthorize(
            res,
            "FORBIDDEN",
            "You can only update users created by you",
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
        strength,
        reporterId: bodyReporterId,
      } = req.body;

      const effectiveReporterId = bodyReporterId ? new Types.ObjectId(bodyReporterId) : user.reporterId;
      const reporterForStrength = effectiveReporterId ? await User.findById(effectiveReporterId) : null;
      if (reporterForStrength && strength !== undefined) {
        const reporterStrength = Number(reporterForStrength.strength) || 0;
        const otherSumResult = await User.aggregate([
          { $match: { userType: "SubAdmin", reporterId: effectiveReporterId, _id: { $ne: user._id } } },
          { $group: { _id: null, total: { $sum: "$strength" } } },
        ]);
        const otherSum = otherSumResult[0]?.total ?? 0;
        const availableStrength = Math.max(0, reporterStrength - otherSum);
        const strengthNum = Number(strength) || 0;
        if (strengthNum > reporterStrength) {
          return _RS.badRequest(
            res,
            "BADREQUEST",
            `Sub-admin strength cannot exceed reporter's strength (max ${reporterStrength})`,
            {},
            startTime
          );
        }
        if (strengthNum > availableStrength) {
          return _RS.badRequest(
            res,
            "BADREQUEST",
            `Total strength assigned to sub-admins cannot exceed reporter's strength. Available for this sub-admin: ${availableStrength}`,
            {},
            startTime
          );
        }
        user.strength = strengthNum;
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
      if (mobileNumber !== undefined) user.mobileNumber = mobileNumber;
      if (location !== undefined) user.location = location;
      if (latitude !== undefined) user.latitude = latitude != null ? Number(latitude) : undefined;
      if (longitude !== undefined) user.longitude = longitude != null ? Number(longitude) : undefined;
      if (isActive !== undefined) user.isActive = isActive === true || isActive === "true";
      if (bodyReporterId) {
        const reporter = await User.findById(bodyReporterId);
        if (reporter && (reporter as any).userType === "Admin") {
          user.reporterId = new Types.ObjectId(bodyReporterId);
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
        "Sub-admin updated successfully",
        userObj,
        startTime
      );
    } catch (err) {
      next(err);
    }
  }

  static async updateSubAdminStatus(req, res, next) {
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
        if (userReporterId !== reporterId) {
          return _RS.unAuthorize(
            res,
            "FORBIDDEN",
            "You can only update status of users created by you",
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
}
