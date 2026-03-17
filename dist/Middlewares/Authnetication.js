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
const ResponseHelper_1 = require("../helpers/ResponseHelper");
const Auth_1 = require("../Utils/Auth");
const User_1 = require("../models/User");
const User_2 = require("../models/User");
// import Admin from "../models/adminModel"
class Authentication {
    constructor() { }
    static user(req, res, next) {
        return __awaiter(this, void 0, void 0, function* () {
            const startTime = new Date().getTime();
            try {
                let token;
                if (req.headers.authorization &&
                    req.headers.authorization.startsWith("Bearer")) {
                    token = req.headers.authorization.split(" ")[1];
                }
                if (!token) {
                    return ResponseHelper_1.default.unAuthenticated(res, "UNAUTHORIZEE", "UNAUTHORIZEE", {}, startTime, 0);
                }
                const decoded = yield Auth_1.default.decodeJwt(token);
                console.log("decoded", decoded);
                const currentUser = yield User_1.default.findById(decoded.id);
                if (!currentUser) {
                    return ResponseHelper_1.default.unAuthenticated(res, "UNAUTHORIZE", "UNAUTHORIZE", {}, startTime, 0);
                }
                req.user = currentUser;
                req.user.id = decoded.id;
                req.user.type = decoded.type;
                next();
            }
            catch (err) {
                return next(err);
            }
        });
    }
    static brand(req, res, next) {
        return __awaiter(this, void 0, void 0, function* () {
            // console.log(req.headers.cookie,"req.cookie.access_token")
            const startTime = new Date().getTime();
            try {
                let token;
                if (req.headers.authorization &&
                    req.headers.authorization.startsWith("Bearer")) {
                    token = req.headers.authorization.split(" ")[1];
                }
                if (!token) {
                    return ResponseHelper_1.default.unAuthenticated(res, "UNAUTHORIZE", "UNAUTHORIZE", {}, startTime, 0);
                }
                const decoded = yield Auth_1.default.decodeJwt(token);
                const currentUser = yield User_1.default.findById(decoded.id);
                if (!currentUser) {
                    return ResponseHelper_1.default.unAuthenticated(res, "UNAUTHORIZE", "UNAUTHORIZE", {}, startTime, 0);
                }
                if (!currentUser.isActive) {
                    return ResponseHelper_1.default.unAuthorize(res, "FORBIDDEN", "Account Deactivated Please contact to admin", {}, startTime);
                }
                if (currentUser.isDeleted) {
                    return ResponseHelper_1.default.unAuthorize(res, "FORBIDDEN", "Account Delete Please Use another email", {}, startTime);
                }
                req.user = currentUser;
                req.user.id = decoded.id;
                next();
            }
            catch (err) {
                return next(err);
            }
        });
    }
    static vendor(req, res, next) {
        return __awaiter(this, void 0, void 0, function* () {
            const startTime = new Date().getTime();
            try {
                let token;
                if (req.headers.authorization &&
                    req.headers.authorization.startsWith("Bearer")) {
                    token = req.headers.authorization.split(" ")[1];
                }
                if (!token) {
                    return ResponseHelper_1.default.unAuthenticated(res, "UNAUTHORIZE", "UNAUTHORIZE", {}, startTime, 0);
                }
                const decoded = yield Auth_1.default.decodeJwt(token);
                const currentUser = yield User_1.default.findById(decoded.id);
                if (!currentUser) {
                    return ResponseHelper_1.default.unAuthenticated(res, "UNAUTHORIZE", "UNAUTHORIZE", {}, startTime, 0);
                }
                if (!currentUser.isActive) {
                    return ResponseHelper_1.default.unAuthorize(res, "FORBIDDEN", "Account Deactivated Please contact to admin", {}, startTime);
                }
                if (currentUser.isDeleted) {
                    return ResponseHelper_1.default.unAuthorize(res, "FORBIDDEN", "Account Delete Please Use another email", {}, startTime);
                }
                req.user = currentUser;
                req.user.id = decoded.id;
                next();
            }
            catch (err) {
                return next(err);
            }
        });
    }
    static admin(req, res, next) {
        var _a, _b;
        return __awaiter(this, void 0, void 0, function* () {
            // console.log(req.headers.cookie,"req.cookie.access_token")
            const startTime = new Date().getTime();
            try {
                let token;
                if (req.headers.authorization &&
                    req.headers.authorization.startsWith("Bearer")) {
                    token = req.headers.authorization.split(" ")[1];
                }
                if (!token) {
                    return ResponseHelper_1.default.unAuthenticated(res, "UNAUTHORIZE", "UNAUTHORIZE", {}, startTime, 0);
                }
                const decoded = yield Auth_1.default.decodeJwt(token);
                const currentUser = yield User_2.default.findById(decoded.id);
                if (!currentUser) {
                    return ResponseHelper_1.default.unAuthenticated(res, "UNAUTHORIZE", "UNAUTHORIZE", {}, startTime, 0);
                }
                const userType = (_a = currentUser === null || currentUser === void 0 ? void 0 : currentUser.userType) !== null && _a !== void 0 ? _a : currentUser === null || currentUser === void 0 ? void 0 : currentUser.type;
                req.user = currentUser;
                req.user.id = decoded.id;
                req.user.permission = (_b = currentUser === null || currentUser === void 0 ? void 0 : currentUser.roleId) === null || _b === void 0 ? void 0 : _b.permission;
                req.user.type = userType;
                if (req.user.type === "user") {
                    return ResponseHelper_1.default.unAuthorize(res, "FORBIDDEN", "Access denied. Only SuperAdmin, Admin and SubAdmin can access the panel.", {}, startTime);
                }
                if (req.user.type === "Admin") {
                    const validUntil = currentUser.validUntil;
                    if (validUntil && new Date(validUntil) < new Date()) {
                        return ResponseHelper_1.default.unAuthorize(res, "FORBIDDEN", "Your validity has expired. Contact Super Admin.", {}, startTime);
                    }
                }
                if (req.user.type === "SubAdmin" && currentUser.reporterId) {
                    const reporter = yield User_1.default.findById(currentUser.reporterId).select("validUntil").lean();
                    if ((reporter === null || reporter === void 0 ? void 0 : reporter.validUntil) && new Date(reporter.validUntil) < new Date()) {
                        return ResponseHelper_1.default.unAuthorize(res, "FORBIDDEN", "Your admin's validity has expired. You cannot login.", {}, startTime);
                    }
                }
                next();
            }
            catch (err) {
                return next(err);
            }
        });
    }
}
exports.default = Authentication;
