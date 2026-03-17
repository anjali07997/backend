"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose = require("mongoose");
const mongoose_1 = require("mongoose");
const Schema = mongoose.Schema;
const emailData = new Schema({
    name: { type: String },
    mobileNumber: { type: String },
    location: { type: String },
    email: { type: String },
    latitude: { type: Number },
    longitude: { type: Number },
    mailReceivedAt: { type: Date },
    emailMessageId: { type: String, unique: true },
    imageUrl: { type: String },
}, {
    timestamps: {
        createdAt: "created_at",
        updatedAt: "updated_at",
    },
});
exports.default = (0, mongoose_1.model)("emailData", emailData);
