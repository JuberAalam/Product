import express from "express";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  togglePublish,
} from "../controllers/productController.js";

const router = express.Router();

router.get("/", getProducts);
router.post("/", createProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);
router.patch("/:id/publish", togglePublish);

export default router;
