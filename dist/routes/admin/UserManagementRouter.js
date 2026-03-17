"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const UserManagementController_1 = require("../../controllers/Admin/UserManagementController");
const Authnetication_1 = require("../../Middlewares/Authnetication");
class UserManagementRouter {
    constructor() {
        this.router = (0, express_1.Router)();
        this.get();
        this.post();
        this.put();
        this.delete();
    }
    get() {
        this.router.get("/list", Authnetication_1.default.admin, UserManagementController_1.UserManagementController.getUserList);
        this.router.get("/export", Authnetication_1.default.admin, UserManagementController_1.UserManagementController.exportUserList);
        this.router.get("/location/:id", Authnetication_1.default.admin, UserManagementController_1.UserManagementController.getUserLocation);
        this.router.get("/attendance-register/export", Authnetication_1.default.admin, UserManagementController_1.UserManagementController.exportAttendanceRegister);
        this.router.get("/email-data-count/export", Authnetication_1.default.admin, UserManagementController_1.UserManagementController.exportEmailDataCountByDay);
    }
    post() {
        this.router.post("/add", Authnetication_1.default.admin, UserManagementController_1.UserManagementController.addUser);
    }
    put() {
        this.router.put("/update", Authnetication_1.default.admin, UserManagementController_1.UserManagementController.updateUser);
        this.router.put("/update-status", Authnetication_1.default.admin, UserManagementController_1.UserManagementController.updateUserStatus);
    }
    delete() {
        this.router.delete("/delete", Authnetication_1.default.admin, UserManagementController_1.UserManagementController.deleteUser);
    }
}
exports.default = new UserManagementRouter().router;
