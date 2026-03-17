import { Router } from "express";
import { UserManagementController } from "../../controllers/Admin/UserManagementController";
import Authentication from "../../Middlewares/Authnetication";

class UserManagementRouter {
  public router: Router;

  constructor() {
    this.router = Router();
    this.get();
    this.post();
    this.put();
    this.delete();
  }

  public get() {
    this.router.get(
      "/list",
      Authentication.admin,
      UserManagementController.getUserList
    );
    this.router.get(
      "/export",
      Authentication.admin,
      UserManagementController.exportUserList
    );
    this.router.get(
      "/location/:id",
      Authentication.admin,
      UserManagementController.getUserLocation
    );
    this.router.get(
      "/attendance-register/export",
      Authentication.admin,
      UserManagementController.exportAttendanceRegister
    );
    this.router.get(
      "/email-data-count/export",
      Authentication.admin,
      UserManagementController.exportEmailDataCountByDay
    );
  }

  public post() {
    this.router.post(
      "/add",
      Authentication.admin,
      UserManagementController.addUser
    );
  }

  public put() {
    this.router.put(
      "/update",
      Authentication.admin,
      UserManagementController.updateUser
    );
    this.router.put(
      "/update-status",
      Authentication.admin,
      UserManagementController.updateUserStatus
    );
  }

  public delete() {
    this.router.delete(
      "/delete",
      Authentication.admin,
      UserManagementController.deleteUser
    );
  }
}

export default new UserManagementRouter().router;
