"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const AuthController_1 = require("../../controllers/Admin/AuthController");
const UserController_1 = require("../../controllers/Admin/UserController");
const Authnetication_1 = require("../../Middlewares/Authnetication");
const AdminAuthValidation_1 = require("../../validators/admin/AdminAuthValidation");
class AuthRouter {
    constructor() {
        this.router = (0, express_1.Router)();
        this.post();
        this.get();
        this.put();
    }
    put() {
        this.router.put("/update-user", Authnetication_1.default.admin, UserController_1.UserController.updateUser);
        this.router.put("/update-user-status", Authnetication_1.default.admin, UserController_1.UserController.updateUserStatus);
    }
    post() {
        this.router.post("/google-login", AuthController_1.AuthController.googleLogin);
        this.router.post("/login", AdminAuthValidation_1.default.loginValidation, AuthController_1.AuthController.login);
        this.router.post("/change-password", Authnetication_1.default.admin, AuthController_1.AuthController.changePassword);
        this.router.post("/update-profile", Authnetication_1.default.admin, AuthController_1.AuthController.updateProfile);
        this.router.post("/forgot-password", AuthController_1.AuthController.forgotPassword);
        this.router.post("/reset-password", AuthController_1.AuthController.resetPassword);
        this.router.post("/generate-token", AuthController_1.AuthController.generateToken);
        this.router.post("/add-user", Authnetication_1.default.admin, UserController_1.UserController.addUser);
    }
    get() {
        this.router.get("/get-profile", Authnetication_1.default.admin, AuthController_1.AuthController.getProfile);
        this.router.get("/user-list", Authnetication_1.default.admin, UserController_1.UserController.getUserList);
    }
}
exports.default = new AuthRouter().router;
