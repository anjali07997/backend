import * as Joi from "joi";
import { NextFunction } from "express";
import { validate } from "../../helpers/ValidationHelper";
import { ReqInterface, ResInterface } from "../../interfaces/RequestInterface";

class UserValidation {
  static async addUserValidation(
    req: ReqInterface,
    res: ResInterface,
    next: NextFunction
  ) {
    const schema = Joi.object().keys({
      name: Joi.string().required().trim(),
      email: Joi.string().required().email().trim(),
      password: Joi.string().min(3).optional(),
      mobileNumber: Joi.string().optional().allow(""),
      userType: Joi.string().optional().allow(""),
      profilePic: Joi.string().optional().allow(""),
      location: Joi.string().optional().allow(""),
      latitude: Joi.number().optional().allow(null),
      longitude: Joi.number().optional().allow(null),
      isActive: Joi.boolean().optional(),
      strength: Joi.number().optional(),
      validUntil: Joi.date().optional().allow(null, ""),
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
      _id: Joi.string().required(),
      name: Joi.string().optional().trim(),
      email: Joi.string().optional().email().trim(),
      password: Joi.string().min(3).optional().allow(""),
      mobileNumber: Joi.string().optional().allow(""),
      userType: Joi.string().optional().allow(""),
      profilePic: Joi.string().optional().allow(""),
      location: Joi.string().optional().allow(""),
      latitude: Joi.number().optional().allow(null),
      longitude: Joi.number().optional().allow(null),
      isActive: Joi.boolean().optional(),
      strength: Joi.number().optional(),
      validUntil: Joi.date().optional().allow(null, ""),
    });
    const isValid = await validate(req.body, res, schema);
    if (isValid) next();
  }
}

export default UserValidation;
