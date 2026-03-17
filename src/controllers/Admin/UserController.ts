import User from "../../models/User";
import _RS from "../../helpers/ResponseHelper";
import Auth from "../../Utils/Auth";
import { Types } from "mongoose";
import { randomBytes } from "crypto";

export class UserController {
  static async getUserList(req, res, next) {
    const startTime = new Date().getTime();
    try {
      const {
        page = 1,
        limit = 10,
        search,
        userType: queryUserType,
        isActive,
        start_date,
        end_date,
      } = req.query;

      const reporterId = req.user?.id;
      const currentUserType = (req.user as any)?.type || (req.user as any)?.userType;

      const matchStage: any = {};

      if (search) {
        matchStage.$or = [
          { name: { $regex: search, $options: "i" } },
          { email: { $regex: search, $options: "i" } },
          { mobileNumber: { $regex: search, $options: "i" } },
          { suid: { $regex: search, $options: "i" } },
        ];
      }

      // SuperAdmin: can filter Admin or SubAdmin (or both). Admin: only SubAdmin list.
      if (currentUserType === "SuperAdmin") {
        if (queryUserType === "Admin" || queryUserType === "SubAdmin") {
          matchStage.userType = queryUserType;
        } else {
          matchStage.userType = { $in: ["Admin", "SubAdmin"] };
        }
      } else if (currentUserType === "Admin") {
        matchStage.userType = "SubAdmin";
        matchStage.reporterId = new Types.ObjectId(reporterId);
      } else {
        // SubAdmin or others: no access to this list or only self – restrict to SubAdmin under same reporter
        matchStage.userType = "SubAdmin";
        matchStage.reporterId = new Types.ObjectId(reporterId);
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

  static async addUser(req, res, next) {
    const startTime = new Date().getTime();
    try {
      const {
        name,
        mobileNumber,
        userType = "Admin",
        email,
        location,
        latitude,
        longitude,
        isActive = true,
        strength = 0,
        suid,
        validUntil,
      } = req.body;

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

    // const suid = `SUID_${Date.now()}_${randomBytes(8).toString("hex")}`;
      const encryptedPassword = await Auth.encryptPassword("Test@123");

      const reporterId = req.user?.id || null;

      const user = await User.create({
        name,
        mobileNumber,
        userType: "Admin",
        email: email?.trim()?.toLowerCase(),
        password: encryptedPassword,
        suid,
        location: location || null,
        latitude: latitude != null ? Number(latitude) : undefined,
        longitude: longitude != null ? Number(longitude) : undefined,
        isActive: isActive !== false,
        strength: strength || 0,
        reporterId,
        validUntil: validUntil ? new Date(validUntil) : undefined,
      });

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
      const { _id } = req.body;

      const user: any = await User.findById(_id);
      if (!user) {
        return _RS.notFound(
          res,
          "NOTFOUND",
          "User not found",
          {},
          startTime
        );
      }

      const {
        name,
        mobileNumber,
        email,
        password,
        profilePic,
        location,
        latitude,
        longitude,
        isActive,
        strength,
        validUntil,
      } = req.body;

      if (name !== undefined) user.name = name;
      if (mobileNumber !== undefined) user.mobileNumber = mobileNumber;
      if (email !== undefined) user.email = email?.trim()?.toLowerCase();
      if (profilePic !== undefined) user.profilePic = profilePic;
      if (location !== undefined) user.location = location;
      if (latitude !== undefined) user.latitude = latitude != null ? Number(latitude) : undefined;
      if (longitude !== undefined) user.longitude = longitude != null ? Number(longitude) : undefined;
      if (isActive !== undefined) user.isActive = isActive;
      if (strength !== undefined) user.strength = strength;
      if (validUntil !== undefined) user.validUntil = validUntil ? new Date(validUntil) : null;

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

  static async updateUserStatus(req, res, next) {
    const startTime = new Date().getTime();
    try {
      const { _id } = req.body;

      const user: any = await User.findById(_id);
      if (!user) {
        return _RS.notFound(
          res,
          "NOTFOUND",
          "User not found",
          {},
          startTime
        );
      }

      user.isActive = !user.isActive;
      await user.save();

      const userObj = user.toObject();
      delete userObj.password;

      return _RS.ok(
        res,
        "SUCCESS",
        "User status updated successfully",
        userObj,
        startTime
      );
    } catch (err) {
      next(err);
    }
  }
}
