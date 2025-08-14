import Joi from "joi";
import customError from "../util/customError.js";

const addProductValidator = {
  body: Joi.object()
    .keys({
      name: Joi.string()
        .required()
        .description("name")
        .error(new customError(400, "name required string")),
      description: Joi.string()
        .required()
        .description("description")
        .error(new customError(400, "description required string")),
      category: Joi.string()
        .required()
        .description("category")
        .error(new customError(400, "category required string")),
      price: Joi.number()
        .required()
        .description("price")
        .error(new customError(400, "price required number")),
      image: Joi.string()
        .description("image")
        .error(new customError(400, "should be a string")),
    })
    .error(new customError(400, "invalid data")),
};
const getStoreProductsValidator = {
  query: Joi.object()
    .keys({
      skip: Joi.number()
        .default(0)
        .description("skip")
        .error(new customError(400, "should be a number")),
      limit: Joi.number()
        .default(20)
        .description("limit")
        .error(new customError(400, "should be a number")),
    })
    .error(new customError(400, "invalid data")),
};
const editStoreProductValidator = {
  params: Joi.object().keys({
    productId: Joi.string()
      .regex(/^[a-f\d]{24}$/i)
      .description("product Id")
      .error(new customError(400, "should be a valid id")),
  }),
  body: Joi.object()
    .keys({
      name: Joi.string()
        .description("name")
        .error(new customError(400, "should be a string")),
      description: Joi.string()
        .description("description")
        .error(new customError(400, "should be a string")),
      category: Joi.string()
        .description("category")
        .error(new customError(400, "should be a string")),
      price: Joi.number()
        .description("price")
        .error(new customError(400, "should be a number")),
      image: Joi.string()
        .description("image")
        .error(new customError(400, "should be a string")),
    })
    .error(new customError(400, "invalid data")),
};

const deleteStoreProductValidator = {
  params: Joi.object()
    .keys({
      productId: Joi.string()
        .regex(/^[a-f\d]{24}$/i)
        .description("product Id")
        .error(new customError(400, "should be a valid string")),
    })
    .error(new customError(400, "invalid data")),
};
const getProductsValidator = {
  query: Joi.object()
    .keys({
      category: Joi.string()
        .description("category")
        .error(new customError(400, "should be a string")),
      price: Joi.string()
        .description("price")
        .error(new customError(400, "should be a string")),
      skip: Joi.number()
        .default(0)
        .description("skip")
        .error(new customError(400, "should be a number")),
      limit: Joi.number()
        .default(20)
        .description("limit")
        .error(new customError(400, "should be a number")),
    })
    .error(new customError(400, "invalid data")),
};

export {
  addProductValidator,
  getStoreProductsValidator,
  editStoreProductValidator,
  deleteStoreProductValidator,
  getProductsValidator,
};
