import mongoose from "mongoose";
import ProductModel from "../models/productModel.js";

class ProductService {
  Model;
  constructor(Model) {
    this.Model = Model;
  }

  async addProduct(user_id, name, description, price, category, image) {
    const product = await this.Model.create({
      name,
      description,
      price,
      category,
      image,
      store: new mongoose.Types.ObjectId(user_id),
    });
    return { product };
  }

  async getStoreProducts(user_id, skip = 0, limit = 20) {
    const [products, totalProducts] = await Promise.all([
      this.Model.find({
        store: new mongoose.Types.ObjectId(user_id),
      })
        .skip(skip)
        .limit(limit),
      this.Model.countDocuments({
        store: new mongoose.Types.ObjectId(user_id),
      }),
    ]);
    return { products, totalProducts };
  }

  async editProduct(
    user_id,
    productId,
    name,
    description,
    price,
    category,
    image
  ) {
    const product = await this.Model.findOneAndUpdate(
      {
        _id: new mongoose.Types.ObjectId(productId),
        store: new mongoose.Types.ObjectId(user_id),
      },
      {
        name,
        description,
        price,
        category,
        image,
      },
      { new: true }
    );
    return { product };
  }

  async deleteProduct(user_id, productId) {
    await this.Model.findOneAndDelete({
      _id: new mongoose.Types.ObjectId(productId),
      store: new mongoose.Types.ObjectId(user_id),
    });
    return { message: "product deleted" };
  }

  async getProducts(category, price, skip = 0, limit = 20) {
    let query = {};
    if (category) query = { ...query, category: category };
    let sort = { price: 1 };
    if (price == "desc") sort = { price: -1 };
    const [products, totalProducts] = await Promise.all([
      this.Model.find({
        ...query,
      })
        .sort(sort)
        .skip(skip)
        .limit(limit),
      this.Model.countDocuments({ ...query }),
    ]);
    return { products, totalProducts };
  }
}

export default new ProductService(ProductModel);
