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
exports.SubAdminController = void 0;
const User_1 = require("../../models/User");
const ResponseHelper_1 = require("../../helpers/ResponseHelper");
const Auth_1 = require("../../Utils/Auth");
const mongoose_1 = require("mongoose");
class SubAdminController {
    static getSubAdminList(req, res, next) {
        var _a, _b, _c, _d, _e;
        return __awaiter(this, void 0, void 0, function* () {
            const startTime = new Date().getTime();
            try {
                const { page = 1, limit = 10, search, isActive, start_date, end_date, } = req.query;
                const userType = ((_a = req.user) === null || _a === void 0 ? void 0 : _a.type) || ((_b = req.user) === null || _b === void 0 ? void 0 : _b.userType);
                if (userType === "SubAdmin") {
                    return ResponseHelper_1.default.unAuthorize(res, "FORBIDDEN", "Sub-admins cannot access this list.", {}, startTime);
                }
                const matchStage = {
                    userType: "SubAdmin",
                };
                if (userType !== "SuperAdmin") {
                    matchStage.reporterId = new mongoose_1.Types.ObjectId(req.user.id);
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
                const docs = ((_c = result[0]) === null || _c === void 0 ? void 0 : _c.docs) || [];
                const totalCount = ((_e = (_d = result[0]) === null || _d === void 0 ? void 0 : _d.totalDocs[0]) === null || _e === void 0 ? void 0 : _e.count) || 0;
                return ResponseHelper_1.default.ok(res, "SUCCESS", "Sub-admins fetched successfully", {
                    list: { docs },
                    totalDocs: totalCount,
                }, startTime);
            }
            catch (err) {
                next(err);
            }
        });
    }
    static addSubAdmin(req, res, next) {
        var _a, _b, _c, _d, _e, _f, _g;
        return __awaiter(this, void 0, void 0, function* () {
            const startTime = new Date().getTime();
            try {
                const userType = ((_a = req.user) === null || _a === void 0 ? void 0 : _a.type) || ((_b = req.user) === null || _b === void 0 ? void 0 : _b.userType);
                if (userType !== "Admin" && userType !== "SuperAdmin") {
                    return ResponseHelper_1.default.unAuthorize(res, "FORBIDDEN", "Only Admin or SuperAdmin can add sub-admins.", {}, startTime);
                }
                let reporterId = req.body.reporterId || ((_c = req.user) === null || _c === void 0 ? void 0 : _c.id);
                if (!reporterId) {
                    return ResponseHelper_1.default.unAuthenticated(res, "UNAUTHORIZED", "Unauthorized", {}, startTime, 0);
                }
                let reporter = yield User_1.default.findById(reporterId);
                if (!reporter || reporter.userType !== "Admin") {
                    return ResponseHelper_1.default.badRequest(res, "BADREQUEST", "Invalid reporter (must be an Admin)", {}, startTime);
                }
                const reporterStrength = Number(reporter.strength) || 0;
                const usedStrengthResult = yield User_1.default.aggregate([
                    { $match: { userType: "SubAdmin", reporterId: new mongoose_1.Types.ObjectId(reporterId) } },
                    { $group: { _id: null, total: { $sum: "$strength" } } },
                ]);
                const usedStrength = (_e = (_d = usedStrengthResult[0]) === null || _d === void 0 ? void 0 : _d.total) !== null && _e !== void 0 ? _e : 0;
                const availableStrength = Math.max(0, reporterStrength - usedStrength);
                const { name, mobileNumber, email, location, latitude, longitude, isActive = true, suid, strength = 0, } = req.body;
                const strengthNum = Number(strength) || 0;
                if (strengthNum > reporterStrength) {
                    return ResponseHelper_1.default.badRequest(res, "BADREQUEST", `Sub-admin strength cannot exceed reporter's strength (max ${reporterStrength})`, {}, startTime);
                }
                if (strengthNum > availableStrength) {
                    return ResponseHelper_1.default.badRequest(res, "BADREQUEST", `Total strength assigned to sub-admins cannot exceed reporter's strength. Available for this sub-admin: ${availableStrength}`, {}, startTime);
                }
                const existingUser = yield User_1.default.findOne({
                    email: (_f = email === null || email === void 0 ? void 0 : email.trim()) === null || _f === void 0 ? void 0 : _f.toLowerCase(),
                });
                if (existingUser) {
                    return ResponseHelper_1.default.conflict(res, "CONFLICT", "User with this email already exists", {}, startTime);
                }
                const encryptedPassword = yield Auth_1.default.encryptPassword("Test@123");
                const user = yield User_1.default.create({
                    name,
                    mobileNumber,
                    userType: "SubAdmin",
                    email: (_g = email === null || email === void 0 ? void 0 : email.trim()) === null || _g === void 0 ? void 0 : _g.toLowerCase(),
                    password: encryptedPassword,
                    suid,
                    location: location || null,
                    latitude: latitude != null ? Number(latitude) : undefined,
                    longitude: longitude != null ? Number(longitude) : undefined,
                    isActive: isActive !== false,
                    strength: strengthNum,
                    reporterId: new mongoose_1.Types.ObjectId(reporterId),
                });
                const userObj = user.toObject();
                delete userObj.password;
                return ResponseHelper_1.default.created(res, "CREATED", "Sub-admin added successfully", userObj);
            }
            catch (err) {
                console.log(err, "????");
                next(err);
            }
        });
    }
    static updateSubAdmin(req, res, next) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
        return __awaiter(this, void 0, void 0, function* () {
            const startTime = new Date().getTime();
            try {
                const rawId = req.body._id;
                const _id = rawId && typeof rawId === "object" && rawId.toString ? rawId.toString() : rawId;
                const reporterId = ((_c = (_b = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id) === null || _b === void 0 ? void 0 : _b.toString) === null || _c === void 0 ? void 0 : _c.call(_b)) || ((_d = req.user) === null || _d === void 0 ? void 0 : _d.id);
                const currentUserType = ((_e = req.user) === null || _e === void 0 ? void 0 : _e.type) || ((_f = req.user) === null || _f === void 0 ? void 0 : _f.userType);
                const user = yield User_1.default.findById(_id);
                if (!user) {
                    return ResponseHelper_1.default.notFound(res, "NOTFOUND", "User not found", {}, startTime);
                }
                if (currentUserType !== "SuperAdmin") {
                    const userReporterId = ((_h = (_g = user.reporterId) === null || _g === void 0 ? void 0 : _g.toString) === null || _h === void 0 ? void 0 : _h.call(_g)) || user.reporterId;
                    if (userReporterId !== reporterId) {
                        return ResponseHelper_1.default.unAuthorize(res, "FORBIDDEN", "You can only update users created by you", {}, startTime);
                    }
                }
                const { name, mobileNumber, email, location, latitude, longitude, isActive, password, strength, reporterId: bodyReporterId, } = req.body;
                const effectiveReporterId = bodyReporterId ? new mongoose_1.Types.ObjectId(bodyReporterId) : user.reporterId;
                const reporterForStrength = effectiveReporterId ? yield User_1.default.findById(effectiveReporterId) : null;
                if (reporterForStrength && strength !== undefined) {
                    const reporterStrength = Number(reporterForStrength.strength) || 0;
                    const otherSumResult = yield User_1.default.aggregate([
                        { $match: { userType: "SubAdmin", reporterId: effectiveReporterId, _id: { $ne: user._id } } },
                        { $group: { _id: null, total: { $sum: "$strength" } } },
                    ]);
                    const otherSum = (_k = (_j = otherSumResult[0]) === null || _j === void 0 ? void 0 : _j.total) !== null && _k !== void 0 ? _k : 0;
                    const availableStrength = Math.max(0, reporterStrength - otherSum);
                    const strengthNum = Number(strength) || 0;
                    if (strengthNum > reporterStrength) {
                        return ResponseHelper_1.default.badRequest(res, "BADREQUEST", `Sub-admin strength cannot exceed reporter's strength (max ${reporterStrength})`, {}, startTime);
                    }
                    if (strengthNum > availableStrength) {
                        return ResponseHelper_1.default.badRequest(res, "BADREQUEST", `Total strength assigned to sub-admins cannot exceed reporter's strength. Available for this sub-admin: ${availableStrength}`, {}, startTime);
                    }
                    user.strength = strengthNum;
                }
                if (email !== undefined && email !== null && String(email).trim()) {
                    const newEmail = email.trim().toLowerCase();
                    const existingWithEmail = yield User_1.default.findOne({
                        email: newEmail,
                        _id: { $ne: user._id },
                    });
                    if (existingWithEmail) {
                        return ResponseHelper_1.default.conflict(res, "CONFLICT", "User with this email already exists", {}, startTime);
                    }
                    user.email = newEmail;
                }
                if (name !== undefined)
                    user.name = name;
                if (mobileNumber !== undefined)
                    user.mobileNumber = mobileNumber;
                if (location !== undefined)
                    user.location = location;
                if (latitude !== undefined)
                    user.latitude = latitude != null ? Number(latitude) : undefined;
                if (longitude !== undefined)
                    user.longitude = longitude != null ? Number(longitude) : undefined;
                if (isActive !== undefined)
                    user.isActive = isActive === true || isActive === "true";
                if (bodyReporterId) {
                    const reporter = yield User_1.default.findById(bodyReporterId);
                    if (reporter && reporter.userType === "Admin") {
                        user.reporterId = new mongoose_1.Types.ObjectId(bodyReporterId);
                    }
                }
                if (password && password.trim()) {
                    user.password = yield Auth_1.default.encryptPassword(password);
                }
                yield user.save();
                const userObj = user.toObject();
                delete userObj.password;
                return ResponseHelper_1.default.ok(res, "SUCCESS", "Sub-admin updated successfully", userObj, startTime);
            }
            catch (err) {
                next(err);
            }
        });
    }
    static updateSubAdminStatus(req, res, next) {
        var _a, _b, _c, _d, _e;
        return __awaiter(this, void 0, void 0, function* () {
            const startTime = new Date().getTime();
            try {
                const { _id } = req.body;
                const reporterId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
                const currentUserType = ((_b = req.user) === null || _b === void 0 ? void 0 : _b.type) || ((_c = req.user) === null || _c === void 0 ? void 0 : _c.userType);
                const user = yield User_1.default.findById(_id);
                if (!user) {
                    return ResponseHelper_1.default.notFound(res, "NOTFOUND", "User not found", {}, startTime);
                }
                if (currentUserType !== "SuperAdmin") {
                    const userReporterId = ((_e = (_d = user.reporterId) === null || _d === void 0 ? void 0 : _d.toString) === null || _e === void 0 ? void 0 : _e.call(_d)) || user.reporterId;
                    if (userReporterId !== reporterId) {
                        return ResponseHelper_1.default.unAuthorize(res, "FORBIDDEN", "You can only update status of users created by you", {}, startTime);
                    }
                }
                user.isActive = !user.isActive;
                yield user.save();
                const userObj = user.toObject();
                delete userObj.password;
                return ResponseHelper_1.default.ok(res, "SUCCESS", "Status updated successfully", userObj, startTime);
            }
            catch (err) {
                next(err);
            }
        });
    }
}
exports.SubAdminController = SubAdminController;
