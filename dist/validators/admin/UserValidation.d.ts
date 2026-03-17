import { NextFunction } from "express";
import { ReqInterface, ResInterface } from "../../interfaces/RequestInterface";
declare class UserValidation {
    static addUserValidation(req: ReqInterface, res: ResInterface, next: NextFunction): Promise<void>;
    static updateUserValidation(req: ReqInterface, res: ResInterface, next: NextFunction): Promise<void>;
}
export default UserValidation;
