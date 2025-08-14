import express from "express";
const router = express.Router();

import {
  addProduct,
  getStoreProducts,
  editStoreProduct,
  deleteStoreProduct,
  getProducts,
} from "../controllers/productController.js";

import { jwtMiddlewareOwner, jwtMiddlewareGuest } from "../middlewares/jwt.js";
import checkAccess from "../middlewares/checkAccess.js";
import validatorMiddleware from "../middlewares/validatorMiddleware.js";

import {
  addProductValidator,
  getStoreProductsValidator,
  editStoreProductValidator,
  deleteStoreProductValidator,
  getProductsValidator,
} from "../validators/productValidator.js";

router.post(
  "/store",
  jwtMiddlewareOwner,
  checkAccess("createOwn.product"),
  validatorMiddleware(addProductValidator),
  addProduct
);

router.get(
  "/store",
  jwtMiddlewareOwner,
  checkAccess("readOwn.product"),
  validatorMiddleware(getStoreProductsValidator),
  getStoreProducts
);

router.put(
  "/store/:productId",
  jwtMiddlewareOwner,
  checkAccess("updateOwn.product"),
  validatorMiddleware(editStoreProductValidator),
  editStoreProduct
);

router.delete(
  "/store/:productId",
  jwtMiddlewareOwner,
  checkAccess("deleteOwn.product"),
  validatorMiddleware(deleteStoreProductValidator),
  deleteStoreProduct
);

router.get(
  "/",
  jwtMiddlewareGuest,
  validatorMiddleware(getProductsValidator),
  getProducts
);

export default router;
