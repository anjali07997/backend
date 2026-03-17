import { Router } from "express";
// admin routes
import AuthRouter from "./admin/AuthRouter";
import SubAdminRouter from "./admin/SubAdminRouter";
import UserManagementRouter from "./admin/UserManagementRouter";

class Routes {
  public router: Router;
  constructor() {
    this.router = Router();
    this.admin();
  }
  admin() {
    this.router.use("/admin/auth", AuthRouter);
    this.router.use("/admin/sub-admin", SubAdminRouter);
    this.router.use("/admin/user-management", UserManagementRouter);
  }
}
export default new Routes().router;
