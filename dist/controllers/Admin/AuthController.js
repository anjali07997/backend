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
exports.AuthController = void 0;
const User_1 = require("../../models/User");
const ResponseHelper_1 = require("../../helpers/ResponseHelper");
const Auth_1 = require("../../Utils/Auth");
const User_2 = require("../../models/User");
const Firebase_1 = require("../../helpers/Firebase");
class AuthController {
    static googleLogin(req, res, next) {
        var _a, _b, _c;
        return __awaiter(this, void 0, void 0, function* () {
            const startTime = new Date().getTime();
            const { idToken } = req.body;
            try {
                if (!idToken) {
                    return ResponseHelper_1.default.badRequest(res, "BADREQUEST", "Google token is required", {}, startTime);
                }
                const decodedToken = yield Firebase_1.default.auth().verifyIdToken(idToken);
                const email = (_b = (_a = decodedToken.email) === null || _a === void 0 ? void 0 : _a.trim()) === null || _b === void 0 ? void 0 : _b.toLowerCase();
                const name = decodedToken.name || ((_c = decodedToken.email) === null || _c === void 0 ? void 0 : _c.split("@")[0]) || "User";
                const profilePic = decodedToken.picture || null;
                const socialId = decodedToken.uid; // Google/Firebase UID
                if (!email) {
                    return ResponseHelper_1.default.badRequest(res, "BADREQUEST", "Email not found in Google account", {}, startTime);
                }
                const user = yield User_1.default.findOne({ email });
                if (!user) {
                    return ResponseHelper_1.default.unAuthorize(res, "FORBIDDEN", "You are not authorized to login. Contact admin to get access.", {}, startTime);
                }
                if (!user.isActive) {
                    return ResponseHelper_1.default.unAuthorize(res, "FORBIDDEN", "Your account is deactivated. Contact admin.", {}, startTime);
                }
                if (user.userType === "user") {
                    return ResponseHelper_1.default.unAuthorize(res, "FORBIDDEN", "Users with role 'user' are not allowed to login to the panel.", {}, startTime);
                }
                const userType = user.userType || user.type;
                if (userType === "Admin") {
                    const validUntil = user.validUntil;
                    if (validUntil && new Date(validUntil) < new Date()) {
                        return ResponseHelper_1.default.unAuthorize(res, "FORBIDDEN", "Your validity has expired. Contact Super Admin.", {}, startTime);
                    }
                }
                if (userType === "SubAdmin" && user.reporterId) {
                    const reporter = yield User_1.default.findById(user.reporterId).select("validUntil").lean();
                    if ((reporter === null || reporter === void 0 ? void 0 : reporter.validUntil) && new Date(reporter.validUntil) < new Date()) {
                        return ResponseHelper_1.default.unAuthorize(res, "FORBIDDEN", "Your admin's validity has expired. You cannot login.", {}, startTime);
                    }
                }
                // Save/update social ID (Google UID) on every Google login
                if (socialId && user.socialId !== socialId) {
                    user.socialId = socialId;
                    if (name)
                        user.name = name;
                    if (profilePic)
                        user.profilePic = profilePic;
                    yield user.save();
                }
                const userObj = user.toObject ? user.toObject() : user;
                delete userObj.password;
                const payload = { id: user._id, email: user.email };
                const token = yield Auth_1.default.getToken(payload, "12h", next);
                return ResponseHelper_1.default.ok(res, "SUCCESS", "Login successfully", { user: userObj, token }, startTime);
            }
            catch (err) {
                console.log(err, "err");
                if ((err === null || err === void 0 ? void 0 : err.code) === "auth/id-token-expired" || (err === null || err === void 0 ? void 0 : err.code) === "auth/argument-error") {
                    return ResponseHelper_1.default.unAuthenticated(res, "UNAUTHORIZED", "Invalid or expired Google token", {}, startTime, 0);
                }
                next(err);
            }
        });
    }
    static login(req, res, next) {
        var _a;
        return __awaiter(this, void 0, void 0, function* () {
            const startTime = new Date().getTime();
            const { email, password } = req.body;
            try {
                let isUserExist = yield User_1.default.findOne({
                    email: (_a = email === null || email === void 0 ? void 0 : email.trim()) === null || _a === void 0 ? void 0 : _a.toLowerCase(),
                });
                if (!isUserExist) {
                    return ResponseHelper_1.default.notFound(res, "NOTFOUND", "User not exist, Please check the credentials", isUserExist, startTime);
                }
                const isPasswordValid = yield Auth_1.default.comparePassword(password, isUserExist.password);
                if (!isPasswordValid) {
                    return ResponseHelper_1.default.badRequest(res, "BADREQUEST", "Invalid password", {}, startTime);
                }
                if (isUserExist.userType === "user") {
                    return ResponseHelper_1.default.unAuthorize(res, "FORBIDDEN", "Users with role 'user' are not allowed to login to the panel.", {}, startTime);
                }
                const uType = isUserExist.userType || isUserExist.type;
                if (uType === "Admin") {
                    const validUntil = isUserExist.validUntil;
                    if (validUntil && new Date(validUntil) < new Date()) {
                        return ResponseHelper_1.default.unAuthorize(res, "FORBIDDEN", "Your validity has expired. Contact Super Admin.", {}, startTime);
                    }
                }
                if (uType === "SubAdmin" && isUserExist.reporterId) {
                    const reporter = yield User_1.default.findById(isUserExist.reporterId).select("validUntil").lean();
                    if ((reporter === null || reporter === void 0 ? void 0 : reporter.validUntil) && new Date(reporter.validUntil) < new Date()) {
                        return ResponseHelper_1.default.unAuthorize(res, "FORBIDDEN", "Your admin's validity has expired. You cannot login.", {}, startTime);
                    }
                }
                const payload = {
                    id: isUserExist._id,
                    email: isUserExist.email,
                };
                const token = yield Auth_1.default.getToken(payload, "12h", next);
                const userObj = isUserExist.toObject ? isUserExist.toObject() : Object.assign({}, isUserExist);
                delete userObj.password;
                return ResponseHelper_1.default.ok(res, "SUCCESS", "Login successfully", { user: userObj, token }, startTime);
            }
            catch (err) {
                next(err);
            }
        });
    }
    static getProfile(req, res, next) {
        return __awaiter(this, void 0, void 0, function* () {
            const startTime = new Date().getTime();
            try {
                let getAdmin = yield User_2.default.findOne({
                    _id: req.user.id,
                });
                if (!getAdmin) {
                    return ResponseHelper_1.default.notFound(res, "NOTFOUND", "User not exist , go to signup page", getAdmin, startTime);
                }
                return ResponseHelper_1.default.ok(res, "SUCCESS", "Get Profile Successfully", getAdmin, startTime);
            }
            catch (err) {
                next(err);
            }
        });
    }
    static changePassword(req, res, next) {
        return __awaiter(this, void 0, void 0, function* () {
            const startTime = new Date().getTime();
            const { old_password, new_password } = req.body;
            try {
                console.log("called");
                console.log(req.user);
                const admin = yield User_2.default.findById(req.user.id);
                const isPasswordCurrentCorrect = yield Auth_1.default.comparePassword(old_password, admin.password);
                if (!isPasswordCurrentCorrect) {
                    return ResponseHelper_1.default.badRequest(res, "BADREQUEST", "Old password does not match", {}, startTime);
                    // return next(
                    //   new AppError("Old password does not match", RESPONSE.HTTP_BAD_REQUEST)
                    // );
                }
                const isSamePassword = yield Auth_1.default.comparePassword(new_password, admin.password);
                if (isSamePassword) {
                    return ResponseHelper_1.default.badRequest(res, "BADREQUEST", "New password cannot be the same as the old password", {}, startTime);
                }
                const encryptedPassword = yield Auth_1.default.encryptPassword(new_password);
                admin.password = encryptedPassword;
                yield admin.save();
                console.log("done");
                return ResponseHelper_1.default.ok(res, "SUCCESS", "Password changed successfully", {}, startTime);
                // res.status(RESPONSE.HTTP_OK).json({
                //   status: RESPONSE.HTTP_OK,
                //   message: "password changed successfully",
                //   data: {},
                // });
            }
            catch (err) {
                next(err);
            }
        });
    }
    static updateProfile(req, res, next) {
        var _a;
        return __awaiter(this, void 0, void 0, function* () {
            const startTime = new Date().getTime();
            const { email, name, profilePic, mobileNumber } = req.body;
            try {
                let getAdmin = yield User_2.default.findOne({
                    _id: req.user.id,
                });
                if (!getAdmin) {
                    return ResponseHelper_1.default.notFound(res, "NOTFOUND", "User not exist , go to signup page", getAdmin, new Date().getTime());
                }
                if (name !== undefined)
                    getAdmin.name = name;
                if (email !== undefined)
                    getAdmin.email = (_a = email === null || email === void 0 ? void 0 : email.trim()) === null || _a === void 0 ? void 0 : _a.toLowerCase();
                if (profilePic !== undefined)
                    getAdmin.profilePic = profilePic;
                if (mobileNumber !== undefined)
                    getAdmin.mobileNumber = mobileNumber;
                yield getAdmin.save();
                return ResponseHelper_1.default.ok(res, "SUCCESS", "Update Profile Successfully", getAdmin, startTime);
            }
            catch (error) {
                next(error);
            }
        });
    }
    static forgotPassword(req, res, next) {
        var _a, _b;
        return __awaiter(this, void 0, void 0, function* () {
            const email = (_b = (_a = req.body.email) === null || _a === void 0 ? void 0 : _a.trim()) === null || _b === void 0 ? void 0 : _b.toLowerCase();
            try {
                let admin = yield User_2.default.findOne({ email: email });
                if (!admin) {
                    let msg = "This credential is not match in our record ,So Please use correct one.";
                    return ResponseHelper_1.default.notFound(res, "SUCCESS", msg, admin, new Date().getTime());
                }
                // const link = `${process.env.FRONTEND_URL}/reset-password?adminId=${admin._id}`;
                const link = `http://103.189.173.7:3837/reset-password?adminId=${admin._id}`;
                return ResponseHelper_1.default.ok(res, "SUCCESS", "Link has been sent on email!", {}, new Date().getTime());
            }
            catch (error) {
                next(error);
            }
        });
    }
    static resetPassword(req, res, next) {
        return __awaiter(this, void 0, void 0, function* () {
            const { adminId, password } = req.body;
            try {
                let user = yield User_2.default.findOne({ _id: adminId });
                console.log(user, "uuuuuuuuuuuu");
                if (!user) {
                    let msg = "User not found";
                    return ResponseHelper_1.default.notFound(res, "notFound", msg, {}, new Date().getTime());
                }
                user.password = yield Auth_1.default.encryptPassword(password);
                yield user.save();
                let msg = "Password changed successfully.";
                return ResponseHelper_1.default.ok(res, "SUCCESS", msg, {}, new Date().getTime());
            }
            catch (error) {
                next(error);
            }
        });
    }
    static generateToken(req, res, next) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { email } = req.body;
                const user = yield User_1.default.findOne({ email: email, isDeleted: false });
                if (!user) {
                    return res
                        .status(400)
                        .json({ success: false, message: "User not found!" });
                }
                const payload = {
                    id: user._id,
                    email: user.email,
                    // type: "impersonate",
                };
                const token = yield Auth_1.default.getToken(payload, "12h", next);
                res.json({
                    success: true,
                    token,
                });
            }
            catch (error) {
                console.error("Error generating CP Panel token:", error);
                res.status(500).json({
                    success: false,
                    message: "Failed to generate token",
                });
            }
        });
    }
}
exports.AuthController = AuthController;
