import * as mongoose from "mongoose";
import { model, AggregatePaginateModel } from "mongoose";
import AdminAuthValidation from "../validators/admin/AdminAuthValidation";
import { preferences } from "joi";
import { randomBytes } from "crypto";
const aggregatePaginate = require("mongoose-aggregate-paginate-v2");
const Schema = mongoose.Schema;
const User = new Schema(
  {
   name: { type: String },
   mobileNumber: { type: String },
    userType: {
      type: String,
    },
    email:{ type: String  },
    password:{ type: String  },
    profilePic: { type: String },
    suid:{ type: String,},
    location:{ type: String },
    latitude: { type: Number },
    longitude: { type: Number },
    isActive:{ type: Boolean, default: true },
    strength:{ type: Number, default: 0 },
    reporterId:{ type: mongoose.Schema.Types.ObjectId, ref: "User" },
    superReporterId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // SubAdmin's reporterId (admin above SubAdmin)
    socialId: { type: String }, // Google/Firebase UID - saved on first social login
    validUntil: { type: Date }, // Admin validity – after this date Admin and their Sub-admins cannot login
  },
  {
    timestamps: {
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  }
);

mongoose.plugin(aggregatePaginate);
User.index({ userLocation: "2dsphere" });

export default model<any, AggregatePaginateModel<any>>("User", User);
