export declare class NewMailHelper {
    constructor();
    static emailHtml(description: any, ar_description: any): string;
    static sendMail(receiver_mail: any, subject: any, html: any, arHtml?: any): Promise<void>;
    static sendReminderMail(member: any, survey: any, subject: string, html: any, arHtml?: any): Promise<boolean>;
    static sendCertificateEmail(cpEmail: any, cpName: any, mfName: any, issueDate: any, pdfUrl: any, serialNumber: any, certificateId: any): Promise<boolean>;
}
export default NewMailHelper;
