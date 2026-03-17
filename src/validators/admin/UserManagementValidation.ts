import * as Joi from "joi";
import { NextFunction } from "express";
import { validate } from "../../helpers/ValidationHelper";
import { ReqInterface, ResInterface } from "../../interfaces/RequestInterface";

class UserManagementValidation {
  static async addUserValidation(
    req: ReqInterface,
    res: ResInterface,
    next: NextFunction
  ) {
    const schema = Joi.object().keys({
      name: Joi.string().required().trim(),
      email: Joi.string().optional().allow("", null).trim(),
      suid: Joi.string().required().trim(),
      mobileNumber: Joi.string().optional().allow(""),
      location: Joi.string().optional().allow(""),
      latitude: Joi.number().optional().allow(null),
      longitude: Joi.number().optional().allow(null),
      isActive: Joi.boolean().optional(),
      strength: Joi.number().optional(),
      profilePic: Joi.string().optional().allow(""),
    });
    const isValid = await validate(req.body, res, schema);
    if (isValid) next();
  }

  static async updateUserValidation(
    req: ReqInterface,
    res: ResInterface,
    next: NextFunction
  ) {
    const schema = Joi.object().keys({
      _id: Joi.alternatives().try(Joi.string(), Joi.object()).required(),
      name: Joi.string().optional().trim(),
      email: Joi.string().optional().allow("", null).trim(),
      password: Joi.string().min(3).optional().allow(""),
      suid: Joi.string().optional().trim().allow("", null),
      mobileNumber: Joi.string().optional().allow(""),
      location: Joi.string().optional().allow(""),
      latitude: Joi.number().optional().allow(null),
      longitude: Joi.number().optional().allow(null),
      isActive: Joi.boolean().optional(),
      strength: Joi.number().optional(),
      profilePic: Joi.string().optional().allow(""),
      reporterId: Joi.string().optional().allow("", null),
    });
    const isValid = await validate(req.body, res, schema);
    if (isValid) next();
  }
}

export default UserManagementValidation;
