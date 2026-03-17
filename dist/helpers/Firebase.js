"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const firebaseAdmin = require("firebase-admin");
const path = require("path");
// rudra-156ea project key (frontend jis project se login hai)
const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH ||
    path.join(__dirname, "../../rudra-firebase-serviceAccount.json");
const serviceAccount = require(serviceAccountPath);
if (!firebaseAdmin.apps.length) {
    firebaseAdmin.initializeApp({
        credential: firebaseAdmin.credential.cert(serviceAccount),
    });
}
exports.default = firebaseAdmin;
