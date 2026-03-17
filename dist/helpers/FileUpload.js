"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FileUpload = void 0;
const Env_1 = require("../environments/Env");
const AWS = require("aws-sdk");
const fs = require("fs");
const Helper_1 = require("./Helper");
// AWS.config.update({
//   accessKeyId: "IJTXH751MBXUWMTWM0SF" || env().awsAccessKey,
//   secretAccessKey: "lfTPRJ2PqAxsp3poTW9YlHktgaL1cFkLup8LidW9" || env().awsSecretKey,
//   region: env().region,
// });
class FileUpload {
    constructor() { }
    static uploadInS3(image, path) {
        let folderPath = path;
        let fileExtension = ".png";
        const imageRemoteName = `${folderPath}/image_${new Date().getTime()}${fileExtension}`;
        console.log("imageRemoteName", imageRemoteName);
        console.log("image", image);
        console.log("image.path", (0, Env_1.env)().s3Bucket);
        return FileUpload.s3
            .putObject({
            Bucket: (0, Env_1.env)().s3Bucket,
            Body: fs.readFileSync(image.path),
            ContentType: image.mimetype,
            Key: imageRemoteName,
        })
            .promise()
            .then((response) => {
            console.log(":::::::", response);
            return imageRemoteName;
        })
            .catch((err) => {
            console.log("failed:", err);
            return false;
        });
    }
    static uploadFileInS3(file, path) {
        return __awaiter(this, void 0, void 0, function* () {
            let folderPath = path;
            const extension = yield Helper_1.default.getFileExtension(file.name);
            const imageRemoteName = `/${folderPath}/file_${new Date().getTime()}.${extension}`;
            return FileUpload.s3
                .putObject({
                Bucket: (0, Env_1.env)().s3Bucket,
                Body: fs.readFileSync(file.path),
                ContentType: file.mimetype,
                Key: imageRemoteName,
            })
                .promise()
                .then((response) => {
                console.log(response);
                return imageRemoteName;
            })
                .catch((err) => {
                console.log("failed:", err);
                return false;
            });
        });
    }
    /** Upload a buffer (e.g. email attachment) to S3. Returns the S3 key or false. */
    static uploadBufferToS3(buffer, folderPath, contentType, filename) {
        return __awaiter(this, void 0, void 0, function* () {
            const ext = (filename === null || filename === void 0 ? void 0 : filename.includes(".")) ? filename.replace(/^.*\./, "") : (contentType.split("/")[1] || "png");
            const safeExt = ext.replace(/[^a-z0-9]/i, "png") || "png";
            const key = `${folderPath}/image_${Date.now()}.${safeExt}`.replace(/^\/+/, "");
            try {
                yield FileUpload.s3
                    .putObject({
                    Bucket: (0, Env_1.env)().s3Bucket,
                    Body: buffer,
                    ContentType: contentType || "image/png",
                    Key: key,
                })
                    .promise();
                return key;
            }
            catch (err) {
                console.log("[FileUpload] uploadBufferToS3 failed:", err);
                return false;
            }
        });
    }
    static deleteFromS3(path) {
        const params = {
            Bucket: (0, Env_1.env)().s3Bucket,
            Delete: {
                Objects: [
                    {
                        Key: path,
                    },
                ],
            },
        };
        return FileUpload.s3
            .deleteObjects(params)
            .promise()
            .then((response) => {
            console.log("Deleted success", response);
            return true;
        })
            .catch((error) => {
            console.log("failed:", error);
            return false;
        });
    }
}
exports.FileUpload = FileUpload;
// static s3 = new AWS.S3();
FileUpload.s3 = new AWS.S3({
    endpoint: "https://s3-noi.aces3.ai/",
    accessKeyId: "AKIAFBC97UM4I3ILWTIKQ",
    secretAccessKey: "vMUNWcZvMesuFfmUwdUYnsaOr1pp38wu8nOon8eb",
    region: "us-east-1",
    s3ForcePathStyle: true,
});
exports.default = FileUpload;
