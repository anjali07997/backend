"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
// admin routes
const AuthRouter_1 = require("./admin/AuthRouter");
const SubAdminRouter_1 = require("./admin/SubAdminRouter");
const UserManagementRouter_1 = require("./admin/UserManagementRouter");
class Routes {
    constructor() {
        this.router = (0, express_1.Router)();
        this.admin();
    }
    admin() {
        this.router.use("/admin/auth", AuthRouter_1.default);
        this.router.use("/admin/sub-admin", SubAdminRouter_1.default);
        this.router.use("/admin/user-management", UserManagementRouter_1.default);
    }
}
exports.default = new Routes().router;
