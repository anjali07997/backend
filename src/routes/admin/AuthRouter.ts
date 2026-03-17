import { Router } from "express";
import { AuthController } from "../../controllers/Admin/AuthController";
import { UserController } from "../../controllers/Admin/UserController";
import Authentication from "../../Middlewares/Authnetication";
import AdminAuthValidation from "../../validators/admin/AdminAuthValidation";
import UserValidation from "../../validators/admin/UserValidation";

class AuthRouter {
  public router: Router;

  constructor() {
    this.router = Router();
    this.post();
    this.get();
    this.put();
  }

  public put() {
    this.router.put(
      "/update-user",
      Authentication.admin,
      UserController.updateUser
    );
    this.router.put(
      "/update-user-status",
      Authentication.admin,
      UserController.updateUserStatus
    );
  }

  public post() {
    this.router.post("/google-login", AuthController.googleLogin);

    this.router.post(
      "/login",
      AdminAuthValidation.loginValidation,
      AuthController.login
    );

    this.router.post(
      "/change-password",
      Authentication.admin,
      AuthController.changePassword
    );
    this.router.post(
      "/update-profile",
      Authentication.admin,
      AuthController.updateProfile
    );
    this.router.post("/forgot-password", AuthController.forgotPassword);
    this.router.post("/reset-password", AuthController.resetPassword);

    this.router.post("/generate-token", AuthController.generateToken);

    this.router.post(
      "/add-user",
      Authentication.admin,
      UserController.addUser
    );
  }

  public get() {
    this.router.get(
      "/get-profile",
      Authentication.admin,
      AuthController.getProfile
    );
    this.router.get(
      "/user-list",
      Authentication.admin,
      UserController.getUserList
    );
  }
}

export default new AuthRouter().router;
