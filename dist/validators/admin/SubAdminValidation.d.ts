import { NextFunction } from "express";
import { ReqInterface, ResInterface } from "../../interfaces/RequestInterface";
declare class SubAdminValidation {
    static addSubAdminValidation(req: ReqInterface, res: ResInterface, next: NextFunction): Promise<void>;
    static updateSubAdminValidation(req: ReqInterface, res: ResInterface, next: NextFunction): Promise<void>;
}
export default SubAdminValidation;
