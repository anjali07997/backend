"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const User_1 = require("../../models/User");
const ResponseHelper_1 = require("../../helpers/ResponseHelper");
const Auth_1 = require("../../Utils/Auth");
const mongoose_1 = require("mongoose");
class UserController {
    static getUserList(req, res, next) {
        var _a, _b, _c, _d, _e, _f;
        return __awaiter(this, void 0, void 0, function* () {
            const startTime = new Date().getTime();
            try {
                const { page = 1, limit = 10, search, userType: queryUserType, isActive, start_date, end_date, } = req.query;
                const reporterId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
                const currentUserType = ((_b = req.user) === null || _b === void 0 ? void 0 : _b.type) || ((_c = req.user) === null || _c === void 0 ? void 0 : _c.userType);
                const matchStage = {};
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
                    }
                    else {
                        matchStage.userType = { $in: ["Admin", "SubAdmin"] };
                    }
                }
                else if (currentUserType === "Admin") {
                    matchStage.userType = "SubAdmin";
                    matchStage.reporterId = new mongoose_1.Types.ObjectId(reporterId);
                }
                else {
                    // SubAdmin or others: no access to this list or only self – restrict to SubAdmin under same reporter
                    matchStage.userType = "SubAdmin";
                    matchStage.reporterId = new mongoose_1.Types.ObjectId(reporterId);
                }
                if (isActive !== undefined && isActive !== "")
                    matchStage.isActive = isActive === "true";
                if (start_date || end_date) {
                    matchStage.created_at = {};
                    if (start_date)
                        matchStage.created_at.$gte = new Date(start_date);
                    if (end_date) {
                        const end = new Date(end_date);
                        end.setHours(23, 59, 59, 999);
                        matchStage.created_at.$lte = end;
                    }
                }
                const pipeline = [{ $match: matchStage }];
                pipeline.push({ $sort: { created_at: -1 } }, {
                    $facet: {
                        docs: [
                            { $skip: (Number(page) - 1) * Number(limit) },
                            { $limit: Number(limit) },
                            { $project: { password: 0 } },
                        ],
                        totalDocs: [{ $count: "count" }],
                    },
                });
                const result = yield User_1.default.aggregate(pipeline);
                const docs = ((_d = result[0]) === null || _d === void 0 ? void 0 : _d.docs) || [];
                const totalCount = ((_f = (_e = result[0]) === null || _e === void 0 ? void 0 : _e.totalDocs[0]) === null || _f === void 0 ? void 0 : _f.count) || 0;
                return ResponseHelper_1.default.ok(res, "SUCCESS", "Users fetched successfully", {
                    list: { docs },
                    totalDocs: totalCount,
                }, startTime);
            }
            catch (err) {
                next(err);
            }
        });
    }
    static addUser(req, res, next) {
        var _a, _b, _c;
        return __awaiter(this, void 0, void 0, function* () {
            const startTime = new Date().getTime();
            try {
                const { name, mobileNumber, userType = "Admin", email, location, latitude, longitude, isActive = true, strength = 0, suid, validUntil, } = req.body;
                const existingUser = yield User_1.default.findOne({
                    email: (_a = email === null || email === void 0 ? void 0 : email.trim()) === null || _a === void 0 ? void 0 : _a.toLowerCase(),
                });
                if (existingUser) {
                    return ResponseHelper_1.default.conflict(res, "CONFLICT", "User with this email already exists", {}, startTime);
                }
                // const suid = `SUID_${Date.now()}_${randomBytes(8).toString("hex")}`;
                const encryptedPassword = yield Auth_1.default.encryptPassword("Test@123");
                const reporterId = ((_b = req.user) === null || _b === void 0 ? void 0 : _b.id) || null;
                const user = yield User_1.default.create({
                    name,
                    mobileNumber,
                    userType: "Admin",
                    email: (_c = email === null || email === void 0 ? void 0 : email.trim()) === null || _c === void 0 ? void 0 : _c.toLowerCase(),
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
                return ResponseHelper_1.default.created(res, "CREATED", "User added successfully", userObj);
            }
            catch (err) {
                next(err);
            }
        });
    }
    static updateUser(req, res, next) {
        var _a;
        return __awaiter(this, void 0, void 0, function* () {
            const startTime = new Date().getTime();
            try {
                const { _id } = req.body;
                const user = yield User_1.default.findById(_id);
                if (!user) {
                    return ResponseHelper_1.default.notFound(res, "NOTFOUND", "User not found", {}, startTime);
                }
                const { name, mobileNumber, email, password, profilePic, location, latitude, longitude, isActive, strength, validUntil, } = req.body;
                if (name !== undefined)
                    user.name = name;
                if (mobileNumber !== undefined)
                    user.mobileNumber = mobileNumber;
                if (email !== undefined)
                    user.email = (_a = email === null || email === void 0 ? void 0 : email.trim()) === null || _a === void 0 ? void 0 : _a.toLowerCase();
                if (profilePic !== undefined)
                    user.profilePic = profilePic;
                if (location !== undefined)
                    user.location = location;
                if (latitude !== undefined)
                    user.latitude = latitude != null ? Number(latitude) : undefined;
                if (longitude !== undefined)
                    user.longitude = longitude != null ? Number(longitude) : undefined;
                if (isActive !== undefined)
                    user.isActive = isActive;
                if (strength !== undefined)
                    user.strength = strength;
                if (validUntil !== undefined)
                    user.validUntil = validUntil ? new Date(validUntil) : null;
                if (password && password.trim()) {
                    user.password = yield Auth_1.default.encryptPassword(password);
                }
                yield user.save();
                const userObj = user.toObject();
                delete userObj.password;
                return ResponseHelper_1.default.ok(res, "SUCCESS", "User updated successfully", userObj, startTime);
            }
            catch (err) {
                next(err);
            }
        });
    }
    static updateUserStatus(req, res, next) {
        return __awaiter(this, void 0, void 0, function* () {
            const startTime = new Date().getTime();
            try {
                const { _id } = req.body;
                const user = yield User_1.default.findById(_id);
                if (!user) {
                    return ResponseHelper_1.default.notFound(res, "NOTFOUND", "User not found", {}, startTime);
                }
                user.isActive = !user.isActive;
                yield user.save();
                const userObj = user.toObject();
                delete userObj.password;
                return ResponseHelper_1.default.ok(res, "SUCCESS", "User status updated successfully", userObj, startTime);
            }
            catch (err) {
                next(err);
            }
        });
    }
}
exports.UserController = UserController;
