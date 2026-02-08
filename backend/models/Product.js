import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: String,
    type: String,
    stock: Number,
    mrp: Number,
    sellingPrice: Number,
    brand: String,
    images: [String],
    exchange: Boolean,
    published: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
