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
exports.NewMailHelper = void 0;
// import EmailTemplate from "../models/EmailTemplate";
const nodemailer = require("nodemailer");
const axios = require("axios");
class NewMailHelper {
    constructor() { }
    static emailHtml(description, ar_description) {
        const html = `<html lang="en">
        <body style="font-family: 'Lato', 'Merriweather', 'Roboto', sans-serif;">
            <div className="mainEmailWraper" style="max-width: 700px; margin: 0 auto;">
                <div className="emailHeader" style="padding: 16px;background-color:#E8F9FF;border-radius: 8px 8px 0 0;">
                    <div className="logoOuter" style="text-align:center;">
                    <img  src="https://api-ap-south-mum-1.openstack.acecloudhosting.com:8080/invent-colab-obj-bucket/realState/adminTeam%20Intelligence%20Hub.png" alt="Team As One"   />
                    </div>
                </div>

                <div className="emailTempBody" style="">
                    <div style="padding: 16px; background-color: #fff; gap: 16px;">  
                    <table style="display: flex; align-items: start;width: 100%;margin: 0 auto;"> 
                    <tbody> 
                    <tr>   
                    <td valign="top" style="border: 0;padding: 10px; font-family: sans-serif;max-width: 48%;">
                           ${description}  
                         </td> 
                         </tr>
                         </tobdy>
                      </table>

                    </div>
                </div>

                <div style="padding: 16px;font-size: 14px; background-color:#E8F9FF; color: #000; text-align:center;">
                  <div style="font-size: 16px; font-weight: 600; color: #000;">Get in touch</div>

                  <div style="font-size: 14px; font-weight: 400; color: #000;">
                  <a href="TeamAsOne@yopmail.com" style="text-decoration: none; color: #000; font-size: 16px;">support@TeamIntelligenceHub.com</a>
                  </div>
                </div>
                <div className="emailFooter" style="padding: 16px; background-color:#E8F9FF; border-radius: 0 0 8px 8px; text-align: center;padding-top: 0;">
                    <div className="title" style="font-size: 14px; color: #000; font-weight: 500;">Copyright © 2025 Team Intelligence Hub . All rights reserved.</div>
                </div>
            </div>
        </body>
    </html>`;
        return html;
    }
    static sendMail(receiver_mail, subject, html, arHtml) {
        return __awaiter(this, void 0, void 0, function* () {
            const transporter = nodemailer.createTransport({
                service: "gmail",
                auth: {
                    user: process.env.MAIL_USERNAME,
                    pass: process.env.MAIL_PASSWORD,
                },
            });
            let mailOptions = {
                from: process.env.MAIL_USERNAME,
                to: receiver_mail,
                subject: subject,
                html: NewMailHelper.emailHtml(html, arHtml),
            };
            // Send the email
            transporter.sendMail(mailOptions, function (error, info) {
                if (error) {
                    console.error("Error while sending an email : ", error);
                    return false;
                }
                else {
                    console.log("An email has been sent successfully : ", info.response);
                    return true;
                }
            });
        });
    }
    static sendReminderMail(member, survey, subject, html, arHtml) {
        return __awaiter(this, void 0, void 0, function* () {
            const transporter = nodemailer.createTransport({
                service: "gmail",
                auth: {
                    user: process.env.MAIL_USERNAME,
                    pass: process.env.MAIL_PASSWORD,
                },
            });
            const finalHtml = html
                .replace("{{member.email}}", member.email)
                .replace("{{survey.teamName}}", survey.teamName)
                .replace("{{survey.deadline}}", survey.deadline.toISOString().split("T")[0])
                .replace("{{survey.link}}", survey.surveyLink);
            const mailOptions = {
                from: process.env.MAIL_USERNAME,
                to: member.email,
                subject: subject,
                html: NewMailHelper.emailHtml(finalHtml, null),
            };
            try {
                const info = yield transporter.sendMail(mailOptions);
                console.log("Reminder email sent successfully to " + member.email + ": ", info.response);
                return true;
            }
            catch (error) {
                console.error("Error sending reminder email to " + member.email + ": ", error);
                return false;
            }
        });
    }
    static sendCertificateEmail(cpEmail, cpName, mfName, issueDate, pdfUrl, serialNumber, certificateId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                // Check if CP has a valid email addres
                // const emailTemplate = await EmailTemplate.findOne({
                //   slug: "certificate-delivery",
                // });
                let emailTemplate = null;
                if (!emailTemplate) {
                    console.error("Certificate delivery email template not found");
                    return false;
                }
                let subject = emailTemplate.subject;
                let body = emailTemplate.body;
                // Replace placeholders
                subject = subject
                    .replace(/\{\{cp_name\}\}/g, cpName)
                    .replace(/\{\{mf_name\}\}/g, mfName)
                    .replace(/\{\{issue_date\}\}/g, new Date(issueDate).toDateString());
                body = body
                    .replace(/\{\{cp_name\}\}/g, cpName)
                    .replace(/\{\{mf_name\}\}/g, mfName)
                    .replace(/\{\{certificate_link\}\}/g, pdfUrl)
                    .replace(/\{\{issue_date\}\}/g, new Date(issueDate).toDateString());
                // Fetch PDF file for attachment
                let pdfBuffer;
                try {
                    const pdfResponse = yield axios.get(pdfUrl, {
                        responseType: "arraybuffer",
                    });
                    pdfBuffer = Buffer.from(pdfResponse.data);
                }
                catch (pdfError) {
                    console.error("Error fetching PDF file:", pdfError);
                    return false;
                }
                // Setup transporter
                const transporter = nodemailer.createTransport({
                    service: "gmail",
                    auth: {
                        user: process.env.MAIL_USERNAME,
                        pass: process.env.MAIL_PASSWORD,
                    },
                });
                const mailOptions = {
                    from: process.env.MAIL_USERNAME,
                    to: cpEmail,
                    subject: subject,
                    html: NewMailHelper.emailHtml(body, null),
                    attachments: [
                        {
                            filename: `Certificate_${serialNumber}.pdf`,
                            content: pdfBuffer,
                            contentType: "application/pdf",
                        },
                    ],
                };
                const info = yield transporter.sendMail(mailOptions);
                console.log(`Certificate email sent successfully to ${cpEmail}:`, info.response);
                console.log(`Certificate status updated to 'emailed' for ID: ${certificateId}`);
                return true;
            }
            catch (error) {
                console.error(`Failed to send certificate email to ${cpEmail}:`, error);
                return false;
            }
        });
    }
}
exports.NewMailHelper = NewMailHelper;
exports.default = NewMailHelper;
