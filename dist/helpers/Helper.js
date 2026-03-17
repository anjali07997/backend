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
// import NotificationUser from "../models/NotificationUser";
const User_1 = require("../models/User");
const Firebase_1 = require("./Firebase");
require("dotenv").config();
class Helper {
    constructor() {
        this.adminId = "66dafc224f846ff992ffdb69";
    }
    generatePassword(length, options) {
        return __awaiter(this, void 0, void 0, function* () {
            const optionsChars = {
                digits: "1234567890",
                lowercase: "abcdefghijklmnopqrstuvwxyz",
                uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
                symbols: "@$!%&",
            };
            const chars = [];
            for (let key in options) {
                if (options.hasOwnProperty(key) &&
                    options[key] &&
                    optionsChars.hasOwnProperty(key)) {
                    chars.push(optionsChars[key]);
                }
            }
            if (!chars.length)
                return "";
            let password = "";
            for (let j = 0; j < chars.length; j++) {
                password += chars[j].charAt(Math.floor(Math.random() * chars[j].length));
            }
            if (length > chars.length) {
                length = length - chars.length;
                for (let i = 0; i < length; i++) {
                    const index = Math.floor(Math.random() * chars.length);
                    password += chars[index].charAt(Math.floor(Math.random() * chars[index].length));
                }
            }
            return password;
        });
    }
    generateRandomString(length, options) {
        return __awaiter(this, void 0, void 0, function* () {
            const optionsChars = {
                digits: "1234567890",
                lowercase: "abcdefghijklmnopqrstuvwxyz",
                uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
            };
            const chars = [];
            for (let key in options) {
                if (options.hasOwnProperty(key) &&
                    options[key] &&
                    optionsChars.hasOwnProperty(key)) {
                    chars.push(optionsChars[key]);
                }
            }
            if (!chars.length)
                return "";
            let randomString = "";
            for (let j = 0; j < chars.length; j++) {
                randomString += chars[j].charAt(Math.floor(Math.random() * chars[j].length));
            }
            if (length > chars.length) {
                length = length - chars.length;
                for (let i = 0; i < length; i++) {
                    const index = Math.floor(Math.random() * chars.length);
                    randomString += chars[index].charAt(Math.floor(Math.random() * chars[index].length));
                }
            }
            return randomString;
        });
    }
    sendNotificationUser(fromId, toId, title, description, ar_title, ar_description, data = {
        type: "GENERAL",
    }) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                // Get To User ID Token.
                const receiver = yield User_1.default.findById(toId);
                console.log("sender id ", receiver);
                // await new NotificationUser({
                //   fromId: fromId,
                //   toId: toId,
                //   title: title,
                //   description: description,
                //   ar_title: ar_title,
                //   ar_description: ar_description,
                //   data,
                // }).save();
                // console.log(receiver.deviceToken);
                if (receiver &&
                    !receiver.isNotificationOn &&
                    receiver.type === "customer") {
                    console.log("Required Notification Preference To Be ONN!");
                    return;
                }
                if (receiver && receiver.deviceToken) {
                    const message = {
                        token: receiver.deviceToken,
                        notification: {
                            title: title,
                            body: description,
                        },
                        data: data,
                    };
                    Firebase_1.default
                        .messaging()
                        .send(message)
                        .then((response) => {
                        console.log("Notification sent successfully : ", response);
                    })
                        .catch((err) => console.log("Error while sending notification jiii : ", err));
                }
            }
            catch (error) {
                console.log("Error while sending notification : ", error);
            }
        });
    }
    sendNotification({ toId, notification }) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const receiver = yield User_1.default.findById(toId);
                if (receiver && receiver.deviceToken) {
                    const message = {
                        token: receiver.deviceToken,
                        notification: {
                            title: notification.title,
                            body: notification.description,
                        },
                    };
                    Firebase_1.default
                        .messaging()
                        .send(message)
                        .then((response) => {
                        console.log("Notification sent successfully : ", response);
                    })
                        .catch((error) => {
                        console.log(error);
                    });
                }
            }
            catch (error) {
                console.log("Error while sending notification : ", error);
                return error;
            }
        });
    }
    // async sendInvoice(receiver_mail: any, subject: any, description: any) {
    //   try {
    //     console.log(
    //       description?.items[0]?.product_id?.parent_id?.thumbnail,
    //       "aaaaaa"
    //     );
    //     const arr = description?.items?.map(
    //       (item, idx) =>
    //         `<tr>
    //                   <td style="border: 0;padding: 7px;border: 1px solid #ddd;text-align: center;">${
    //                     idx + 1
    //                   }</td>
    //                   <td style="border: 0;padding: 7px;border: 1px solid #ddd;">
    //                       <img src=${
    //                         item?.product_id?.parent_id?.thumbnail
    //                       } alt="Product Image" style="width: 100px;">
    //                   </td>
    //                   <td style="border: 0;padding: 7px;border: 1px solid #ddd;">${
    //                     item?.product_id?.parent_id?.name
    //                   } ( ${item?.product_id?.value?.map(
    //           (itm) => itm?.name + "=" + itm?.value + ", "
    //         )})</td>
    //                   <td style="border: 0;padding: 7px;border: 1px solid #ddd;">${
    //                     item?.product_id?.vendor_price -
    //                     item?.product_id?.discount_price
    //                   } OMR </td>
    //                   <td style="border: 0;padding: 7px;border: 1px solid #ddd;"> ${
    //                     item?.qty
    //                   } </td>
    //                   <td style="border: 0;padding: 7px;border: 1px solid #ddd;"> ${
    //                     item?.qty *
    //                     (item?.product_id?.vendor_price -
    //                       item?.product_id?.discount_price)
    //                   } </td>
    //               </tr>`
    //     );
    //     var emailHtml = `<!DOCTYPE html>
    //           <html>
    //               <head>
    //                   <title>Quickly - Invoice</title>
    //               </head>
    //               <body>
    //                   <table style=" width: 850px; margin: 0 auto; border: solid 1px #f1f1f1; box-shadow: 0 0 4px rgb(0 0 0 / 15%); padding: 20px; font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;">
    //                       <tbody>
    //                           <tr>
    //                               <td>
    //                                   <div>
    //                                       <p><b>Name:</b> <span>${
    //                                         description?.customer_id?.name
    //                                       }</span></p>
    //                                       <p><b>Email :</b>  <span>${
    //                                         description?.customer_id?.email
    //                                       }</span></p>
    //                                   </div>
    //                               </td>
    //                               <td>
    //                                   <div>
    //                                       <p><b>Mobile:</b> <span>+${
    //                                         description?.customer_id?.country_code
    //                                       } ${
    //       description?.customer_id?.mobile_number
    //     }</span></p>
    //                                       <p><b>Order Id :</b>  <span>${
    //                                         description?.order_id
    //                                       }</span></p>
    //                                   </div>
    //                               </td>
    //                           </tr>
    //                           <tr>
    //                               <td  colspan="9">
    //                                   <table style="box-sizing: border-box;border-collapse: collapse;width: 100%;font-family:Arial,sans-serif;color: rgb(81,84,85);font-size: 14px;text-align: center;">
    //                                       <thead>
    //                                           <tr>
    //                                           <th style="border: 0;padding: 7px;border: 1px solid #ddd;text-align: center;">S. no</th>
    //                                           <th style="border: 0;padding: 7px;border: 1px solid #ddd;">Image</th>
    //                                           <th style="border: 0;padding: 7px;border: 1px solid #ddd;">Item</th>
    //                                           <th style="border: 0;padding: 7px;border: 1px solid #ddd;">MRP</th>
    //                                           <th style="border: 0;padding: 7px;border: 1px solid #ddd;">Qty </th>
    //                                           <th style="border: 0;padding: 7px;border: 1px solid #ddd;">Total </th>
    //                                           </tr>
    //                                       </thead>
    //                                       ${arr?.join("")}
    //                                   </table>
    //                               </td>
    //                           </tr>
    //                           <tr >
    //                               <td colspan="9" >
    //                                   <table style="border-collapse: collapse;width: 100%;">
    //                                       <tr style="padding: 8px;border: 1px solid #ddd;vertical-align: top;text-align: right;">
    //                                           <td >
    //                                           <span style="font-size: 14px;display: inline-block;font-weight: bold; text-align:left;">Sub Total(Exc VAT):</span>
    //                                           </td>
    //                                           <td style="
    //                                           width: 100px;
    //                                       ">  <span style="font-size: 15px; ">${
    //                                         description?.total_payable / 1.05
    //                                       } OMR</span></td>
    //                                       </tr>
    //                                       <tr style="padding: 8px;border: 1px solid #ddd;vertical-align: top;text-align: right;">
    //                                           <td >
    //                                           <span style="font-size: 14px;display: inline-block;font-weight: bold; text-align:left;">Shipping :</span>
    //                                           </td>
    //                                           <td style="
    //                                           width: 100px;
    //                                       ">
    //                                           <span style="font-size: 15px; "> 2 OMR </span>
    //                                           </td>
    //                                       </tr>
    //                                       <tr style="padding: 8px;border: 1px solid #ddd;vertical-align: top;text-align: right;">
    //                                           <td >
    //                                           <span style="font-size: 14px;display: inline-block;font-weight: bold; text-align:left;">Discount:</span>
    //                                           </td>
    //                                           <td style="
    //                                           width: 100px;
    //                                       ">
    //                                           <span style="font-size: 15px; ">${
    //                                             description?.discount
    //                                           } OMR</span>
    //                                           </td>
    //                                       </tr>
    //                                       <tr style="padding: 8px;border: 1px solid #ddd;vertical-align: top;text-align: right;">
    //                                           <td >
    //                                           <span style="font-size: 14px;display: inline-block;font-weight: bold; text-align:left;">VAT:</span>
    //                                           </td>
    //                                           <td style="
    //                                           width: 100px;
    //                                       ">
    //                                           <span style="font-size: 15px; "> ${
    //                                             description?.total_payable -
    //                                             description?.total_payable / 1.05
    //                                           } OMR </span>
    //                                           </td>
    //                                       </tr>
    //                                       <tr style="padding: 8px;border: 1px solid #ddd;vertical-align: top;text-align: right;">
    //                                           <td >
    //                                           <span style="font-size: 14px;display: inline-block;font-weight: bold; text-align:left;">Payable Amount:</span>
    //                                           </td >
    //                                           <td style="
    //                                           width: 100px;
    //                                       ">
    //                                           <span style="font-size: 15px; ">${
    //                                             description?.total_payable + 2
    //                                           } OMR</span>
    //                                           </td>
    //                                       </tr>
    //                                   </table>
    //                               </td>
    //                               </tr>
    //                       </tbody>
    //                   </table>
    //               </body>
    //           </html>`;
    //     const browser = await puppeteer.launch({
    //       executablePath: "/usr/bin/chromium-browser",
    //       args: ["--no-sandbox", "--disable-setuid-sandbox"],
    //       headless: true,
    //     });
    //     const page = await browser.newPage();
    //     await page.setContent(emailHtml, { waitUntil: "domcontentloaded" });
    //     await page.emulateMediaType("screen");
    //     var filePath = `${description?.order_id}.pdf`;
    //     var fileName = `${description?.order_id}.pdf`;
    //     await page.pdf({
    //       path: filePath,
    //       margin: { top: "100px", right: "50px", bottom: "100px", left: "50px" },
    //       printBackground: true,
    //       format: "A4",
    //     });
    //     await browser.close();
    //     // const fileUrl = await FileUpload.uploadFileInS3(fileName, filePath);
    //     var transporter = nodemailer.createTransport({
    //       service: "gmail",
    //       auth: {
    //         user: process.env.MAIL_USERNAME,
    //         pass: process.env.MAIL_PASSWORD,
    //       },
    //     });
    //     const mailOptions = {
    //       from: `"Quickly Team" <${process.env.MAIL_USERNAME}>`,
    //       to: receiver_mail,
    //       subject: subject,
    //       html: "<h2>Your Order Invoice</h2>",
    //       attachments: [
    //         {
    //           filename: fileName,
    //           path: filePath,
    //         },
    //       ],
    //     };
    //     transporter.sendMail(mailOptions, function (err, info) {
    //       if (err) {
    //         console.log(err);
    //         return false;
    //       } else {
    //         console.log("Mail has been successfully sent to your email address");
    //         return true;
    //       }
    //     });
    //     return true;
    //   } catch (err) {
    //     console.log("puppeteer Failed", err);
    //     return false;
    //   }
    // }
    getFileExtension(url) {
        return __awaiter(this, void 0, void 0, function* () {
            const filename = url.substring(url.lastIndexOf("/") + 1);
            const extension = filename.substring(filename.lastIndexOf(".") + 1);
            return extension;
        });
    }
    getYearAndMonth(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const years = [];
            const months = [];
            data.forEach((obj) => {
                const createdAt = new Date(obj.created_at);
                const year = createdAt.getFullYear();
                const month = createdAt.getMonth() + 1;
                if (!years.includes(year)) {
                    years.push(year);
                }
                if (!months.includes(month)) {
                    months.push(month);
                }
            });
            return { years, months };
        });
    }
}
exports.default = new Helper();
