import Joi from "joi";
import customError from "../util/customError.js";

const registerValidator = {
  body: Joi.object().keys({
    email: Joi.string()
      .email()
      .required()
      .trim()
      .lowercase()
      .description("user email")
      .error(new customError(400, "should be an email")),
    password: Joi.string()
      .required()
      .description("user password")
      .error(new customError(400, "wrong password format")),
  }),
};

const loginValidator = {
  body: Joi.object().keys({
    email: Joi.string()
      .email()
      .required()
      .trim()
      .lowercase()
      .description("user email")
      .error(new customError(400, "should be an email")),
    password: Joi.string()
      .required()
      .description("user password")
      .error(new customError(400, "wrong password format")),
  }),
};

export { registerValidator, loginValidator };
