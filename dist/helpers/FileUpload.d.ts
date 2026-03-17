import { S3 } from "aws-sdk";
export declare class FileUpload {
    constructor();
    static s3: S3;
    static uploadInS3(image: any, path: any): Promise<string | boolean>;
    static uploadFileInS3(file: any, path: any): Promise<string | boolean>;
    /** Upload a buffer (e.g. email attachment) to S3. Returns the S3 key or false. */
    static uploadBufferToS3(buffer: Buffer, folderPath: string, contentType: string, filename?: string): Promise<string | false>;
    static deleteFromS3(path: any): Promise<boolean>;
}
export default FileUpload;
