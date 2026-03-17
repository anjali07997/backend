import * as mongoose from "mongoose";
import { model, AggregatePaginateModel } from "mongoose";
const Schema = mongoose.Schema;
const emailData = new Schema(
  {
   name: { type: String },
   mobileNumber: { type: String },
   location: { type: String },
   email: { type: String },
   latitude: { type: Number },
   longitude: { type: Number },
   mailReceivedAt: { type: Date },
   emailMessageId: { type: String, unique: true },
   imageUrl: { type: String },
  },
  {
    timestamps: {
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  }
);


export default model<any, AggregatePaginateModel<any>>("emailData", emailData);
