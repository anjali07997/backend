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
exports.UserManagementController = void 0;
const User_1 = require("../../models/User");
const emailData_1 = require("../../models/emailData");
const ResponseHelper_1 = require("../../helpers/ResponseHelper");
const Auth_1 = require("../../Utils/Auth");
const mongoose_1 = require("mongoose");
class UserManagementController {
    static getUserList(req, res, next) {
        var _a, _b, _c, _d, _e, _f;
        return __awaiter(this, void 0, void 0, function* () {
            const startTime = new Date().getTime();
            try {
                const { page = 1, limit = 10, search, isActive, start_date, end_date, reporterId: queryReporterId, } = req.query;
                const reporterId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
                if (!reporterId) {
                    return ResponseHelper_1.default.unAuthenticated(res, "UNAUTHORIZED", "Unauthorized", {}, startTime, 0);
                }
                const userType = ((_b = req.user) === null || _b === void 0 ? void 0 : _b.type) || ((_c = req.user) === null || _c === void 0 ? void 0 : _c.userType);
                const matchStage = { userType: "user" };
                // User.reporterId = Sub-admin who created them; Sub-admin.reporterId = Admin who created them
                if (userType === "SuperAdmin") {
                    if (queryReporterId) {
                        const reporter = yield User_1.default.findById(queryReporterId).select("userType").lean();
                        if ((reporter === null || reporter === void 0 ? void 0 : reporter.userType) === "Admin") {
                            const subAdmins = yield User_1.default.find({ userType: "SubAdmin", reporterId: new mongoose_1.Types.ObjectId(queryReporterId) }).select("_id").lean();
                            matchStage.reporterId = { $in: subAdmins.map((s) => s._id) };
                        }
                        else if ((reporter === null || reporter === void 0 ? void 0 : reporter.userType) === "SubAdmin") {
                            matchStage.reporterId = new mongoose_1.Types.ObjectId(queryReporterId);
                        }
                    }
                }
                else if (userType === "Admin") {
                    const subAdmins = yield User_1.default.find({ userType: "SubAdmin", reporterId: new mongoose_1.Types.ObjectId(reporterId) }).select("_id").lean();
                    const subAdminIds = subAdmins.map((s) => s._id);
                    matchStage.reporterId = { $in: subAdminIds };
                    if (queryReporterId) {
                        const allowedAdminId = reporterId;
                        const allowedSubIds = subAdminIds.map((id) => id.toString());
                        if (queryReporterId === allowedAdminId) {
                            matchStage.reporterId = { $in: subAdminIds };
                        }
                        else if (allowedSubIds.includes(queryReporterId)) {
                            matchStage.reporterId = new mongoose_1.Types.ObjectId(queryReporterId);
                        }
                    }
                }
                else {
                    matchStage.reporterId = new mongoose_1.Types.ObjectId(reporterId);
                    if (queryReporterId && queryReporterId === reporterId) {
                        matchStage.reporterId = new mongoose_1.Types.ObjectId(queryReporterId);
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
                        matchStage.created_at.$gte = new Date(start_date);
                    if (end_date) {
                        const end = new Date(end_date);
                        end.setHours(23, 59, 59, 999);
                        matchStage.created_at.$lte = end;
                    }
                }
                const pipeline = [{ $match: matchStage }];
                pipeline.push({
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
                }, {
                    $addFields: {
                        lastLocation: { $ifNull: [{ $arrayElemAt: ["$lastLocationInfo.location", 0] }, null] },
                        lastLocationAt: { $ifNull: [{ $arrayElemAt: ["$lastLocationInfo.mailReceivedAt", 0] }, null] },
                    },
                }, { $project: { lastLocationInfo: 0 } }, 
                // Sort by latest location time descending (most recent first)
                { $sort: { lastLocationAt: -1, created_at: -1 } }, {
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
    static exportUserList(req, res, next) {
        var _a, _b, _c;
        return __awaiter(this, void 0, void 0, function* () {
            const startTime = new Date().getTime();
            try {
                const { search, isActive, start_date, end_date, reporterId: queryReporterId } = req.query;
                const reporterId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
                if (!reporterId) {
                    return ResponseHelper_1.default.unAuthenticated(res, "UNAUTHORIZED", "Unauthorized", {}, startTime, 0);
                }
                const userType = ((_b = req.user) === null || _b === void 0 ? void 0 : _b.type) || ((_c = req.user) === null || _c === void 0 ? void 0 : _c.userType);
                const matchStage = { userType: "user" };
                // User.reporterId = Sub-admin; Sub-admin.reporterId = Admin
                if (userType === "SuperAdmin") {
                    if (queryReporterId) {
                        const reporter = yield User_1.default.findById(queryReporterId).select("userType").lean();
                        if ((reporter === null || reporter === void 0 ? void 0 : reporter.userType) === "Admin") {
                            const subAdmins = yield User_1.default.find({ userType: "SubAdmin", reporterId: new mongoose_1.Types.ObjectId(queryReporterId) }).select("_id").lean();
                            matchStage.reporterId = { $in: subAdmins.map((s) => s._id) };
                        }
                        else if ((reporter === null || reporter === void 0 ? void 0 : reporter.userType) === "SubAdmin") {
                            matchStage.reporterId = new mongoose_1.Types.ObjectId(queryReporterId);
                        }
                    }
                }
                else if (userType === "Admin") {
                    const subAdmins = yield User_1.default.find({ userType: "SubAdmin", reporterId: new mongoose_1.Types.ObjectId(reporterId) }).select("_id").lean();
                    const subAdminIds = subAdmins.map((s) => s._id);
                    matchStage.reporterId = { $in: subAdminIds };
                    if (queryReporterId) {
                        const allowedSubIds = subAdminIds.map((id) => id.toString());
                        if (queryReporterId === reporterId) {
                            matchStage.reporterId = { $in: subAdminIds };
                        }
                        else if (allowedSubIds.includes(queryReporterId)) {
                            matchStage.reporterId = new mongoose_1.Types.ObjectId(queryReporterId);
                        }
                    }
                }
                else {
                    matchStage.reporterId = new mongoose_1.Types.ObjectId(reporterId);
                    if (queryReporterId && queryReporterId === reporterId) {
                        matchStage.reporterId = new mongoose_1.Types.ObjectId(queryReporterId);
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
                        matchStage.created_at.$gte = new Date(start_date);
                    if (end_date) {
                        const end = new Date(end_date);
                        end.setHours(23, 59, 59, 999);
                        matchStage.created_at.$lte = end;
                    }
                }
                const docs = yield User_1.default.aggregate([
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
                return ResponseHelper_1.default.ok(res, "SUCCESS", "Users exported successfully", { list: docs }, startTime);
            }
            catch (err) {
                next(err);
            }
        });
    }
    static addUser(req, res, next) {
        var _a, _b;
        return __awaiter(this, void 0, void 0, function* () {
            const startTime = new Date().getTime();
            try {
                let reporterId = req.body.reporterId || ((_a = req.user) === null || _a === void 0 ? void 0 : _a.id);
                if (!reporterId) {
                    return ResponseHelper_1.default.unAuthenticated(res, "UNAUTHORIZED", "Unauthorized", {}, startTime, 0);
                }
                let superReporterId = null;
                let reporter = null;
                if (req.body.reporterId) {
                    reporter = yield User_1.default.findById(reporterId);
                    if (!reporter || reporter.userType !== "SubAdmin") {
                        return ResponseHelper_1.default.badRequest(res, "BADREQUEST", "Invalid reporter (must be a Sub-admin)", {}, startTime);
                    }
                    if (reporter.reporterId) {
                        superReporterId = new mongoose_1.Types.ObjectId(reporter.reporterId.toString());
                    }
                }
                const { name, mobileNumber, email, location, latitude, longitude, isActive = true, suid, strength = 0, profilePic, } = req.body;
                if (reporter) {
                    const maxUsers = Number(reporter.strength) || 0;
                    const currentCount = yield User_1.default.countDocuments({
                        userType: "user",
                        reporterId: new mongoose_1.Types.ObjectId(reporterId),
                    });
                    if (currentCount >= maxUsers) {
                        return ResponseHelper_1.default.badRequest(res, "BADREQUEST", `Sub-admin cannot have more than ${maxUsers} users under them (limit reached).`, {}, startTime);
                    }
                }
                const emailVal = ((_b = email === null || email === void 0 ? void 0 : email.trim()) === null || _b === void 0 ? void 0 : _b.toLowerCase()) || "";
                if (emailVal) {
                    const existingUser = yield User_1.default.findOne({ email: emailVal });
                    if (existingUser) {
                        return ResponseHelper_1.default.conflict(res, "CONFLICT", "User with this email already exists", {}, startTime);
                    }
                }
                const encryptedPassword = yield Auth_1.default.encryptPassword("Test@123");
                const createPayload = {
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
                    reporterId: new mongoose_1.Types.ObjectId(reporterId),
                };
                if (superReporterId) {
                    createPayload.superReporterId = superReporterId;
                }
                const user = yield User_1.default.create(createPayload);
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
        var _a, _b, _c, _d, _e, _f, _g, _h;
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
                    let allowed = userReporterId === reporterId;
                    if (!allowed && currentUserType === "Admin") {
                        const subAdmins = yield User_1.default.find({ userType: "SubAdmin", reporterId: new mongoose_1.Types.ObjectId(reporterId) }).select("_id").lean();
                        const allowedIds = [reporterId, ...subAdmins.map((s) => s._id.toString())];
                        allowed = allowedIds.includes(userReporterId);
                    }
                    if (!allowed) {
                        return ResponseHelper_1.default.unAuthorize(res, "FORBIDDEN", "You can only update users created by you or your sub-admins", {}, startTime);
                    }
                }
                const { name, mobileNumber, email, location, latitude, longitude, isActive, password, profilePic, strength, suid, reporterId: bodyReporterId, } = req.body;
                if (bodyReporterId) {
                    const newReporter = yield User_1.default.findById(bodyReporterId);
                    if (newReporter && newReporter.userType === "SubAdmin") {
                        const maxUsers = Number(newReporter.strength) || 0;
                        const currentCount = yield User_1.default.countDocuments({
                            userType: "user",
                            reporterId: new mongoose_1.Types.ObjectId(bodyReporterId),
                            _id: { $ne: user._id },
                        });
                        if (currentCount >= maxUsers) {
                            return ResponseHelper_1.default.badRequest(res, "BADREQUEST", `That Sub-admin cannot have more than ${maxUsers} users under them (limit reached).`, {}, startTime);
                        }
                    }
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
                if (suid !== undefined)
                    user.suid = suid != null ? String(suid).trim() : "";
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
                if (profilePic !== undefined)
                    user.profilePic = profilePic;
                if (strength !== undefined)
                    user.strength = strength;
                if (bodyReporterId) {
                    const reporter = yield User_1.default.findById(bodyReporterId);
                    if (reporter && reporter.userType === "SubAdmin") {
                        user.reporterId = new mongoose_1.Types.ObjectId(bodyReporterId);
                        user.superReporterId = reporter.reporterId
                            ? new mongoose_1.Types.ObjectId(reporter.reporterId.toString())
                            : null;
                    }
                }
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
    static getUserLocation(req, res, next) {
        var _a, _b, _c, _d, _e;
        return __awaiter(this, void 0, void 0, function* () {
            const startTime = new Date().getTime();
            try {
                const userId = req.params.id;
                const reporterId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
                const currentUserType = ((_b = req.user) === null || _b === void 0 ? void 0 : _b.type) || ((_c = req.user) === null || _c === void 0 ? void 0 : _c.userType);
                const user = yield User_1.default.findById(userId).select("-password");
                if (!user) {
                    return ResponseHelper_1.default.notFound(res, "NOTFOUND", "User not found", {}, startTime);
                }
                if (currentUserType !== "SuperAdmin") {
                    const userReporterId = ((_e = (_d = user.reporterId) === null || _d === void 0 ? void 0 : _d.toString) === null || _e === void 0 ? void 0 : _e.call(_d)) || user.reporterId;
                    let allowed = userReporterId === reporterId;
                    if (!allowed && currentUserType === "Admin") {
                        const subAdmins = yield User_1.default.find({ userType: "SubAdmin", reporterId: new mongoose_1.Types.ObjectId(reporterId) }).select("_id").lean();
                        allowed = [reporterId, ...subAdmins.map((s) => s._id.toString())].includes(userReporterId);
                    }
                    if (!allowed) {
                        return ResponseHelper_1.default.unAuthorize(res, "FORBIDDEN", "You can only view location of users created by you or your sub-admins", {}, startTime);
                    }
                }
                const locations = [];
                if (user.mobileNumber) {
                    const alerts = yield emailData_1.default.find({
                        mobileNumber: user.mobileNumber,
                        latitude: { $ne: null },
                        longitude: { $ne: null },
                    })
                        .sort({ mailReceivedAt: -1 })
                        .lean();
                    alerts.forEach((a) => {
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
                return ResponseHelper_1.default.ok(res, "SUCCESS", "User location fetched", payload, startTime);
            }
            catch (err) {
                next(err);
            }
        });
    }
    static exportAttendanceRegister(req, res, next) {
        var _a, _b, _c;
        return __awaiter(this, void 0, void 0, function* () {
            const startTime = new Date().getTime();
            try {
                const { search, start_date, end_date } = req.query;
                if (!start_date || !end_date) {
                    return ResponseHelper_1.default.badRequest(res, "BADREQUEST", "start_date and end_date are required", {}, startTime);
                }
                const reporterId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
                if (!reporterId) {
                    return ResponseHelper_1.default.unAuthenticated(res, "UNAUTHORIZED", "Unauthorized", {}, startTime, 0);
                }
                const userType = ((_b = req.user) === null || _b === void 0 ? void 0 : _b.type) || ((_c = req.user) === null || _c === void 0 ? void 0 : _c.userType);
                const matchStage = { userType: "user" };
                if (userType === "SuperAdmin") {
                }
                else if (userType === "Admin") {
                    const subAdmins = yield User_1.default.find({ userType: "SubAdmin", reporterId: new mongoose_1.Types.ObjectId(reporterId) }).select("_id").lean();
                    const reporterIds = [new mongoose_1.Types.ObjectId(reporterId), ...subAdmins.map((s) => s._id)];
                    matchStage.reporterId = { $in: reporterIds };
                }
                else {
                    matchStage.reporterId = new mongoose_1.Types.ObjectId(reporterId);
                }
                if (search) {
                    matchStage.$or = [
                        { name: { $regex: search, $options: "i" } },
                        { email: { $regex: search, $options: "i" } },
                        { mobileNumber: { $regex: search, $options: "i" } },
                        { suid: { $regex: search, $options: "i" } },
                    ];
                }
                const startDate = new Date(start_date);
                const endDate = new Date(end_date);
                endDate.setHours(23, 59, 59, 999);
                const docs = yield User_1.default.aggregate([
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
                return ResponseHelper_1.default.ok(res, "SUCCESS", "Attendance exported successfully", { list: docs }, startTime);
            }
            catch (err) {
                next(err);
            }
        });
    }
    static exportEmailDataCountByDay(req, res, next) {
        var _a, _b, _c;
        return __awaiter(this, void 0, void 0, function* () {
            const startTime = new Date().getTime();
            try {
                const { start_date, end_date } = req.query;
                if (!start_date || !end_date) {
                    return ResponseHelper_1.default.badRequest(res, "BADREQUEST", "start_date and end_date are required", {}, startTime);
                }
                const reporterId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
                if (!reporterId) {
                    return ResponseHelper_1.default.unAuthenticated(res, "UNAUTHORIZED", "Unauthorized", {}, startTime, 0);
                }
                const userType = ((_b = req.user) === null || _b === void 0 ? void 0 : _b.type) || ((_c = req.user) === null || _c === void 0 ? void 0 : _c.userType);
                const matchStage = { userType: "user" };
                if (userType === "SuperAdmin") {
                }
                else if (userType === "Admin") {
                    const subAdmins = yield User_1.default.find({ userType: "SubAdmin", reporterId: new mongoose_1.Types.ObjectId(reporterId) }).select("_id").lean();
                    const reporterIds = [new mongoose_1.Types.ObjectId(reporterId), ...subAdmins.map((s) => s._id)];
                    matchStage.reporterId = { $in: reporterIds };
                }
                else {
                    matchStage.reporterId = new mongoose_1.Types.ObjectId(reporterId);
                }
                const startDate = new Date(start_date);
                const endDate = new Date(end_date);
                endDate.setHours(23, 59, 59, 999);
                const docs = yield User_1.default.aggregate([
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
                return ResponseHelper_1.default.ok(res, "SUCCESS", "Email data count by day exported successfully", { list: docs }, startTime);
            }
            catch (err) {
                next(err);
            }
        });
    }
    static updateUserStatus(req, res, next) {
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
                    let allowed = userReporterId === reporterId;
                    if (!allowed && currentUserType === "Admin") {
                        const subAdmins = yield User_1.default.find({ userType: "SubAdmin", reporterId: new mongoose_1.Types.ObjectId(reporterId) }).select("_id").lean();
                        allowed = [reporterId, ...subAdmins.map((s) => s._id.toString())].includes(userReporterId);
                    }
                    if (!allowed) {
                        return ResponseHelper_1.default.unAuthorize(res, "FORBIDDEN", "You can only update status of users created by you or your sub-admins", {}, startTime);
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
    static deleteUser(req, res, next) {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        return __awaiter(this, void 0, void 0, function* () {
            const startTime = new Date().getTime();
            try {
                const { _id } = req.body;
                const reporterId = ((_c = (_b = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id) === null || _b === void 0 ? void 0 : _b.toString) === null || _c === void 0 ? void 0 : _c.call(_b)) || ((_d = req.user) === null || _d === void 0 ? void 0 : _d.id);
                const currentUserType = ((_e = req.user) === null || _e === void 0 ? void 0 : _e.type) || ((_f = req.user) === null || _f === void 0 ? void 0 : _f.userType);
                const user = yield User_1.default.findById(_id);
                if (!user) {
                    return ResponseHelper_1.default.notFound(res, "NOTFOUND", "User not found", {}, startTime);
                }
                if (currentUserType !== "SuperAdmin") {
                    const userReporterId = ((_h = (_g = user.reporterId) === null || _g === void 0 ? void 0 : _g.toString) === null || _h === void 0 ? void 0 : _h.call(_g)) || user.reporterId;
                    let allowed = userReporterId === reporterId;
                    if (!allowed && currentUserType === "Admin") {
                        const subAdmins = yield User_1.default.find({ userType: "SubAdmin", reporterId: new mongoose_1.Types.ObjectId(reporterId) }).select("_id").lean();
                        allowed = [reporterId, ...subAdmins.map((s) => s._id.toString())].includes(userReporterId);
                    }
                    if (!allowed) {
                        return ResponseHelper_1.default.unAuthorize(res, "FORBIDDEN", "You can only delete users created by you or your sub-admins", {}, startTime);
                    }
                }
                yield User_1.default.findByIdAndDelete(_id);
                return ResponseHelper_1.default.ok(res, "SUCCESS", "User deleted successfully", {}, startTime);
            }
            catch (err) {
                next(err);
            }
        });
    }
}
exports.UserManagementController = UserManagementController;
