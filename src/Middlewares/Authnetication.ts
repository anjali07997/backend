import _RS from "../helpers/ResponseHelper";
import Auth from "../Utils/Auth";
import User from "../models/User";
import Admin from "../models/User";

// import Admin from "../models/adminModel"
class Authentication {
  constructor() {}

  static async user(req, res, next) {
    const startTime = new Date().getTime();
    try {
      let token;
      if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
      ) {
        token = req.headers.authorization.split(" ")[1];
      }
      if (!token) {
        return _RS.unAuthenticated(
          res,
          "UNAUTHORIZEE",
          "UNAUTHORIZEE",
          {},
          startTime,
          0
        );
      }

      const decoded: any = await Auth.decodeJwt(token);

      console.log("decoded", decoded);
      const currentUser = await User.findById(decoded.id);

      if (!currentUser) {
        return _RS.unAuthenticated(
          res,
          "UNAUTHORIZE",
          "UNAUTHORIZE",
          {},
          startTime,
          0
        );
      }
      req.user = currentUser;
      req.user.id = decoded.id;
      req.user.type = decoded.type;
      next();
    } catch (err) {
      return next(err);
    }
  }

  static async brand(req, res, next) {
    // console.log(req.headers.cookie,"req.cookie.access_token")
    const startTime = new Date().getTime();
    try {
      let token;
      if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
      ) {
        token = req.headers.authorization.split(" ")[1];
      }

      if (!token) {
        return _RS.unAuthenticated(
          res,
          "UNAUTHORIZE",
          "UNAUTHORIZE",
          {},
          startTime,
          0
        );
      }

      const decoded: any = await Auth.decodeJwt(token);
      const currentUser = await User.findById(decoded.id);

      if (!currentUser) {
        return _RS.unAuthenticated(
          res,
          "UNAUTHORIZE",
          "UNAUTHORIZE",
          {},
          startTime,
          0
        );
      }
      if (!currentUser.isActive) {
        return _RS.unAuthorize(
          res,
          "FORBIDDEN",
          "Account Deactivated Please contact to admin",
          {},
          startTime
        );
      }
      if (currentUser.isDeleted) {
        return _RS.unAuthorize(
          res,
          "FORBIDDEN",
          "Account Delete Please Use another email",
          {},
          startTime
        );
      }
      req.user = currentUser;
      req.user.id = decoded.id;
      next();
    } catch (err) {
      return next(err);
    }
  }

  static async vendor(req, res, next) {
    const startTime = new Date().getTime();
    try {
      let token;
      if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
      ) {
        token = req.headers.authorization.split(" ")[1];
      }

      if (!token) {
        return _RS.unAuthenticated(
          res,
          "UNAUTHORIZE",
          "UNAUTHORIZE",
          {},
          startTime,
          0
        );
      }

      const decoded: any = await Auth.decodeJwt(token);
      const currentUser = await User.findById(decoded.id);

      if (!currentUser) {
        return _RS.unAuthenticated(
          res,
          "UNAUTHORIZE",
          "UNAUTHORIZE",
          {},
          startTime,
          0
        );
      }
      if (!currentUser.isActive) {
        return _RS.unAuthorize(
          res,
          "FORBIDDEN",
          "Account Deactivated Please contact to admin",
          {},
          startTime
        );
      }
      if (currentUser.isDeleted) {
        return _RS.unAuthorize(
          res,
          "FORBIDDEN",
          "Account Delete Please Use another email",
          {},
          startTime
        );
      }
      req.user = currentUser;
      req.user.id = decoded.id;
      next();
    } catch (err) {
      return next(err);
    }
  }

  static async admin(req, res, next) {
    // console.log(req.headers.cookie,"req.cookie.access_token")
    const startTime = new Date().getTime();
    try {
      let token;
      if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
      ) {
        token = req.headers.authorization.split(" ")[1];
      }
      if (!token) {
        return _RS.unAuthenticated(
          res,
          "UNAUTHORIZE",
          "UNAUTHORIZE",
          {},
          startTime,
          0
        );
      }

      const decoded: any = await Auth.decodeJwt(token);

      const currentUser = await Admin.findById(decoded.id);

      if (!currentUser) {
        return _RS.unAuthenticated(
          res,
          "UNAUTHORIZE",
          "UNAUTHORIZE",
          {},
          startTime,
          0
        );
      }

      const userType = (currentUser as any)?.userType ?? (currentUser as any)?.type;
      req.user = currentUser;
      req.user.id = decoded.id;
      req.user.permission = (currentUser as any)?.roleId?.permission;
      req.user.type = userType;

      if (req.user.type === "user") {
        return _RS.unAuthorize(
          res,
          "FORBIDDEN",
          "Access denied. Only SuperAdmin, Admin and SubAdmin can access the panel.",
          {},
          startTime
        );
      }

      if (req.user.type === "Admin") {
        const validUntil = (currentUser as any).validUntil;
        if (validUntil && new Date(validUntil) < new Date()) {
          return _RS.unAuthorize(
            res,
            "FORBIDDEN",
            "Your validity has expired. Contact Super Admin.",
            {},
            startTime
          );
        }
      }
      if (req.user.type === "SubAdmin" && (currentUser as any).reporterId) {
        const reporter: any = await User.findById((currentUser as any).reporterId).select("validUntil").lean();
        if (reporter?.validUntil && new Date(reporter.validUntil) < new Date()) {
          return _RS.unAuthorize(
            res,
            "FORBIDDEN",
            "Your admin's validity has expired. You cannot login.",
            {},
            startTime
          );
        }
      }

      next();
    } catch (err) {
      return next(err);
    }
  }
}

export default Authentication;
