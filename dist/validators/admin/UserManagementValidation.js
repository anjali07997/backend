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
const Joi = require("joi");
const ValidationHelper_1 = require("../../helpers/ValidationHelper");
class UserManagementValidation {
    static addUserValidation(req, res, next) {
        return __awaiter(this, void 0, void 0, function* () {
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
            const isValid = yield (0, ValidationHelper_1.validate)(req.body, res, schema);
            if (isValid)
                next();
        });
    }
    static updateUserValidation(req, res, next) {
        return __awaiter(this, void 0, void 0, function* () {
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
            const isValid = yield (0, ValidationHelper_1.validate)(req.body, res, schema);
            if (isValid)
                next();
        });
    }
}
exports.default = UserManagementValidation;
