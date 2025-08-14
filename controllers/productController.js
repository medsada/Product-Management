import ProductService from "../services/productService.js";

const addProduct = async (req, res, next) => {
  try {
    const { name, description, price, category, image } = req.body;
    const response = await ProductService.addProduct(
      res.locals.user.id,
      name,
      description,
      price,
      category,
      image
    );
    res.json({
      success: true,
      response: response,
    });
  } catch (e) {
    next(e);
  }
};

const getStoreProducts = async (req, res, next) => {
  try {
    const { skip, limit } = req.query;
    const response = await ProductService.getStoreProducts(
      res.locals.user.id,
      skip || 0,
      limit || 20
    );
    res.json({
      success: true,
      response: response,
    });
  } catch (e) {
    next(e);
  }
};

const editStoreProduct = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const { name, description, price, category, image } = req.body;
    const response = await ProductService.editProduct(
      res.locals.user.id,
      productId,
      name,
      description,
      price,
      category,
      image
    );
    res.json({
      success: true,
      response: response,
    });
  } catch (e) {
    next(e);
  }
};

const deleteStoreProduct = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const response = await ProductService.deleteProduct(
      res.locals.user.id,
      productId
    );
    res.json({
      success: true,
      response: response,
    });
  } catch (e) {
    next(e);
  }
};

const getProducts = async (req, res, next) => {
  try {
    const { category, price, skip, limit } = req.query;
    const response = await ProductService.getProducts(
      category || "",
      price || "asc",
      skip || 0,
      limit || 20
    );
    res.json({
      success: true,
      response: response,
    });
  } catch (e) {
    next(e);
  }
};

export {
  addProduct,
  getStoreProducts,
  editStoreProduct,
  deleteStoreProduct,
  getProducts,
};
