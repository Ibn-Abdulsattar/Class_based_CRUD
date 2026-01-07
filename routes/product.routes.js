import express from "express";
import productController from "../controllers/ProductController.js";

const router = express.Router();

router.route("/")
  .get(productController.safe(productController.getAllProducts))
  .post(productController.safe(productController.createProduct));

router.route("/:id")
  .patch(productController.safe(productController.updateProduct))
  .delete(productController.safe(productController.deleteProduct));

export default router;
