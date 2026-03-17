"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const SubAdminController_1 = require("../../controllers/Admin/SubAdminController");
const Authnetication_1 = require("../../Middlewares/Authnetication");
class SubAdminRouter {
    constructor() {
        this.router = (0, express_1.Router)();
        this.get();
        this.post();
        this.put();
    }
    get() {
        this.router.get("/list", Authnetication_1.default.admin, SubAdminController_1.SubAdminController.getSubAdminList);
    }
    post() {
        this.router.post("/add", Authnetication_1.default.admin, SubAdminController_1.SubAdminController.addSubAdmin);
    }
    put() {
        this.router.put("/update", Authnetication_1.default.admin, SubAdminController_1.SubAdminController.updateSubAdmin);
        this.router.put("/update-status", Authnetication_1.default.admin, SubAdminController_1.SubAdminController.updateSubAdminStatus);
    }
}
exports.default = new SubAdminRouter().router;
