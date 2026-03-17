import User from "../../models/User";
import _RS from "../../helpers/ResponseHelper";
import Auth from "../../Utils/Auth";
import Admin from "../../models/User";
import firebaseAdmin from "../../helpers/Firebase";
import { ObjectId } from "mongodb";

export class AuthController {
  static async googleLogin(req, res, next) {
    const startTime = new Date().getTime();
    const { idToken } = req.body;
    try {
      if (!idToken) {
        return _RS.badRequest(
          res,
          "BADREQUEST",
          "Google token is required",
          {},
          startTime
        );
      }
      const decodedToken = await firebaseAdmin.auth().verifyIdToken(idToken);
      const email = decodedToken.email?.trim()?.toLowerCase();
      const name = decodedToken.name || decodedToken.email?.split("@")[0] || "User";
      const profilePic = decodedToken.picture || null;
      const socialId = decodedToken.uid; // Google/Firebase UID

      if (!email) {
        return _RS.badRequest(
          res,
          "BADREQUEST",
          "Email not found in Google account",
          {},
          startTime
        );
      }

      const user = await User.findOne({ email });
      if (!user) {
        return _RS.unAuthorize(
          res,
          "FORBIDDEN",
          "You are not authorized to login. Contact admin to get access.",
          {},
          startTime
        );
      }

      if (!user.isActive) {
        return _RS.unAuthorize(
          res,
          "FORBIDDEN",
          "Your account is deactivated. Contact admin.",
          {},
          startTime
        );
      }

      if ((user as any).userType === "user") {
        return _RS.unAuthorize(
          res,
          "FORBIDDEN",
          "Users with role 'user' are not allowed to login to the panel.",
          {},
          startTime
        );
      }

      const userType = (user as any).userType || (user as any).type;
      if (userType === "Admin") {
        const validUntil = (user as any).validUntil;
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
      if (userType === "SubAdmin" && (user as any).reporterId) {
        const reporter: any = await User.findById((user as any).reporterId).select("validUntil").lean();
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

      // Save/update social ID (Google UID) on every Google login
      if (socialId && user.socialId !== socialId) {
        user.socialId = socialId;
        if (name) user.name = name;
        if (profilePic) user.profilePic = profilePic;
        await user.save();
      }

      const userObj = user.toObject ? user.toObject() : user;
      delete userObj.password;

      const payload = { id: user._id, email: user.email };
      const token = await Auth.getToken(payload, "12h", next);

      return _RS.ok(
        res,
        "SUCCESS",
        "Login successfully",
        { user: userObj, token },
        startTime
      );
    } catch (err) {
      console.log(err,"err");
      if (err?.code === "auth/id-token-expired" || err?.code === "auth/argument-error") {
        return _RS.unAuthenticated(
          res,
          "UNAUTHORIZED",
          "Invalid or expired Google token",
          {},
          startTime,
          0
        );
      }
      next(err);
    }
  }

  static async login(req, res, next) {
    const startTime = new Date().getTime();
    const { email, password } = req.body;
    try {
      let isUserExist = await User.findOne({
        email: email?.trim()?.toLowerCase(),
      });
      if (!isUserExist) {
        return _RS.notFound(
          res,
          "NOTFOUND",
          "User not exist, Please check the credentials",
          isUserExist,
          startTime
        );
      }
      const isPasswordValid = await Auth.comparePassword(
        password,
        isUserExist.password
      );

      if (!isPasswordValid) {
        return _RS.badRequest(
          res,
          "BADREQUEST",
          "Invalid password",
          {},
          startTime
        );
      }

      if ((isUserExist as any).userType === "user") {
        return _RS.unAuthorize(
          res,
          "FORBIDDEN",
          "Users with role 'user' are not allowed to login to the panel.",
          {},
          startTime
        );
      }

      const uType = (isUserExist as any).userType || (isUserExist as any).type;
      if (uType === "Admin") {
        const validUntil = (isUserExist as any).validUntil;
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
      if (uType === "SubAdmin" && (isUserExist as any).reporterId) {
        const reporter: any = await User.findById((isUserExist as any).reporterId).select("validUntil").lean();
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

      const payload = {
        id: isUserExist._id,
        email: isUserExist.email,
      };

      const token = await Auth.getToken(payload, "12h", next);
      const userObj = (isUserExist as any).toObject ? (isUserExist as any).toObject() : { ...isUserExist };
      delete userObj.password;
      return _RS.ok(
        res,
        "SUCCESS",
        "Login successfully",
        { user: userObj, token },
        startTime
      );
    } catch (err) {
      next(err);
    }
  }

  static async getProfile(req, res, next) {
    const startTime = new Date().getTime();
    try {
      let getAdmin = await Admin.findOne({
        _id: req.user.id,
      });

      if (!getAdmin) {
        return _RS.notFound(
          res,
          "NOTFOUND",
          "User not exist , go to signup page",
          getAdmin,
          startTime
        );
      }
      return _RS.ok(
        res,
        "SUCCESS",
        "Get Profile Successfully",
        getAdmin,
        startTime
      );
    } catch (err) {
      next(err);
    }
  }

  static async changePassword(req, res, next) {
    const startTime = new Date().getTime();
    const { old_password, new_password } = req.body;
    try {
      console.log("called");
      console.log(req.user);

      const admin: any = await Admin.findById(req.user.id);

      const isPasswordCurrentCorrect = await Auth.comparePassword(
        old_password,
        admin.password
      );

      if (!isPasswordCurrentCorrect) {
        return _RS.badRequest(
          res,
          "BADREQUEST",
          "Old password does not match",
          {},
          startTime
        );
        // return next(
        //   new AppError("Old password does not match", RESPONSE.HTTP_BAD_REQUEST)
        // );
      }

      const isSamePassword = await Auth.comparePassword(
        new_password,
        admin.password
      );

      if (isSamePassword) {
        return _RS.badRequest(
          res,
          "BADREQUEST",
          "New password cannot be the same as the old password",
          {},
          startTime
        );
      }

      const encryptedPassword = await Auth.encryptPassword(new_password);

      admin.password = encryptedPassword;

      await admin.save();

      console.log("done");

      return _RS.ok(
        res,
        "SUCCESS",
        "Password changed successfully",
        {},
        startTime
      );
      // res.status(RESPONSE.HTTP_OK).json({
      //   status: RESPONSE.HTTP_OK,

      //   message: "password changed successfully",

      //   data: {},
      // });
    } catch (err) {
      next(err);
    }
  }

  static async updateProfile(req, res, next) {
    const startTime = new Date().getTime();
    const { email, name, profilePic, mobileNumber } = req.body;
    try {
      let getAdmin = await Admin.findOne({
        _id: req.user.id,
      });

      if (!getAdmin) {
        return _RS.notFound(
          res,
          "NOTFOUND",
          "User not exist , go to signup page",
          getAdmin,
          new Date().getTime()
        );
      }
      if (name !== undefined) getAdmin.name = name;
      if (email !== undefined) getAdmin.email = email?.trim()?.toLowerCase();
      if (profilePic !== undefined) getAdmin.profilePic = profilePic;
      if (mobileNumber !== undefined) getAdmin.mobileNumber = mobileNumber;
      await getAdmin.save();

      return _RS.ok(
        res,
        "SUCCESS",
        "Update Profile Successfully",
        getAdmin,
        startTime
      );
    } catch (error) {
      next(error);
    }
  }

  static async forgotPassword(req, res, next) {
    const email = req.body.email?.trim()?.toLowerCase();
    try {
      let admin = await Admin.findOne({ email: email });

      if (!admin) {
        let msg =
          "This credential is not match in our record ,So Please use correct one.";
        return _RS.notFound(res, "SUCCESS", msg, admin, new Date().getTime());
      }
      // const link = `${process.env.FRONTEND_URL}/reset-password?adminId=${admin._id}`;
      const link = `http://103.189.173.7:3837/reset-password?adminId=${admin._id}`;
      return _RS.ok(
        res,
        "SUCCESS",
        "Link has been sent on email!",
        {},
        new Date().getTime()
      );
    } catch (error) {
      next(error);
    }
  }

  static async resetPassword(req, res, next) {
    const { adminId, password } = req.body;
    try {
      let user = await Admin.findOne({ _id: adminId });
      console.log(user, "uuuuuuuuuuuu");

      if (!user) {
        let msg = "User not found";
        return _RS.notFound(res, "notFound", msg, {}, new Date().getTime());
      }

      user.password = await Auth.encryptPassword(password);
      await user.save();

      let msg = "Password changed successfully.";
      return _RS.ok(res, "SUCCESS", msg, {}, new Date().getTime());
    } catch (error) {
      next(error);
    }
  }

  static async generateToken(req, res, next) {
    try {
      const { email } = req.body;
      
      const user = await User.findOne({ email: email, isDeleted: false });
      if (!user) {
        return res
          .status(400)
          .json({ success: false, message: "User not found!" });
      }
      const payload = {
        id: user._id,
        email: user.email,
        // type: "impersonate",
      };

      const token = await Auth.getToken(payload, "12h", next);

      res.json({
        success: true,
        token,
      });
    } catch (error) {
      console.error("Error generating CP Panel token:", error);
      res.status(500).json({
        success: false,
        message: "Failed to generate token",
      });
    }
  }
}
