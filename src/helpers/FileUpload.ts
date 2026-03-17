import { S3 } from "aws-sdk";
import { env } from "../environments/Env";
import AWS = require("aws-sdk");
import * as fs from "fs";
import Helper from "./Helper";

// AWS.config.update({
//   accessKeyId: "IJTXH751MBXUWMTWM0SF" || env().awsAccessKey,
//   secretAccessKey: "lfTPRJ2PqAxsp3poTW9YlHktgaL1cFkLup8LidW9" || env().awsSecretKey,
//   region: env().region,
// });

export class FileUpload {
  constructor() {}

  // static s3 = new AWS.S3();
  static s3 = new AWS.S3({
    endpoint: "https://s3-noi.aces3.ai/",
    accessKeyId: "AKIAFBC97UM4I3ILWTIKQ",
    secretAccessKey: "vMUNWcZvMesuFfmUwdUYnsaOr1pp38wu8nOon8eb",
    region: "us-east-1",
    s3ForcePathStyle: true,
  });

  static uploadInS3(image, path) {
    let folderPath = path;
    let fileExtension = ".png";
    const imageRemoteName = `${folderPath}/image_${new Date().getTime()}${fileExtension}`;
    console.log("imageRemoteName", imageRemoteName);
    console.log("image", image);
    console.log("image.path", env().s3Bucket);
    return FileUpload.s3
      .putObject({
        Bucket: env().s3Bucket,
        Body: fs.readFileSync(image.path),
        ContentType: image.mimetype,
        Key: imageRemoteName,
      })
      .promise()
      .then((response) => {
        console.log(":::::::",response);
        return imageRemoteName;
      })
      .catch((err) => {
        console.log("failed:", err);
        return false;
      });
  }

  static async uploadFileInS3(file, path) {
    let folderPath = path;
    const extension = await Helper.getFileExtension(file.name);

    const imageRemoteName = `/${folderPath}/file_${new Date().getTime()}.${extension}`;

    return FileUpload.s3
      .putObject({
        Bucket: env().s3Bucket,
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
  }

  /** Upload a buffer (e.g. email attachment) to S3. Returns the S3 key or false. */
  static async uploadBufferToS3(
    buffer: Buffer,
    folderPath: string,
    contentType: string,
    filename?: string
  ): Promise<string | false> {
    const ext = filename?.includes(".") ? filename.replace(/^.*\./, "") : (contentType.split("/")[1] || "png");
    const safeExt = ext.replace(/[^a-z0-9]/i, "png") || "png";
    const key = `${folderPath}/image_${Date.now()}.${safeExt}`.replace(/^\/+/, "");
    try {
      await FileUpload.s3
        .putObject({
          Bucket: env().s3Bucket,
          Body: buffer,
          ContentType: contentType || "image/png",
          Key: key,
        })
        .promise();
      return key;
    } catch (err) {
      console.log("[FileUpload] uploadBufferToS3 failed:", err);
      return false;
    }
  }

  static deleteFromS3(path) {
    const params = {
      Bucket: env().s3Bucket,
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

export default FileUpload;
