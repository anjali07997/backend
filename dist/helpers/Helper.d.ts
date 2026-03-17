declare class Helper {
    adminId: string;
    generatePassword(length: any, options: any): Promise<string>;
    generateRandomString(length: any, options: any): Promise<string>;
    sendNotificationUser(fromId: any, toId: any, title: any, description: any, ar_title: any, ar_description: any, data?: any): Promise<void>;
    sendNotification({ toId, notification }: any): Promise<any>;
    getFileExtension(url: any): Promise<any>;
    getYearAndMonth(data: any): Promise<{
        years: any[];
        months: any[];
    }>;
}
declare const _default: Helper;
export default _default;
