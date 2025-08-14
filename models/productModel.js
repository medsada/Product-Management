import { Schema, model } from "mongoose";

const productSchema = new Schema(
  {
    store: { type: Schema.Types.ObjectId, required: true, ref: "user" },
    category: { type: String, required: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String },
    status: { type: String, default: "valid", required: true },
  },
  {
    timestamps: true,
  }
);

productSchema.index({ store: 1 });
productSchema.index({ name: 1 });
productSchema.index({ category: 1 });

const ProductModel = model("product", productSchema);
export default ProductModel;
