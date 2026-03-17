import { Router } from "express";
import { SubAdminController } from "../../controllers/Admin/SubAdminController";
import Authentication from "../../Middlewares/Authnetication";
import SubAdminValidation from "../../validators/admin/SubAdminValidation";

class SubAdminRouter {
  public router: Router;

  constructor() {
    this.router = Router();
    this.get();
    this.post();
    this.put();
  }

  public get() {
    this.router.get(
      "/list",
      Authentication.admin,
      SubAdminController.getSubAdminList
    );
  }

  public post() {
    this.router.post(
      "/add",
      Authentication.admin,
      SubAdminController.addSubAdmin
    );
  }

  public put() {
    this.router.put(
      "/update",
      Authentication.admin,
      SubAdminController.updateSubAdmin
    );
    this.router.put(
      "/update-status",
      Authentication.admin,
      SubAdminController.updateSubAdminStatus
    );
  }
}

export default new SubAdminRouter().router;
