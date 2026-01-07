import Product from "../models/Product.js"; 
import ExpressError from "../utils/expressError.js";
import { StatusCodes } from "http-status-codes";
import BaseController from "./BaseController.js";

class ProductController extends BaseController {
  
  // Get
  async getAllProducts(req, res) {
    const products = await Product.findAll();
    res.status(200).json({ success: true, data: products });
  }

  // Post
  async createProduct(req, res) {
    const product = await Product.create(req.body);
    res.status(201).json({ success: true, data: product });
  }

  // Update
  async updateProduct(req, res) {
    const [updatedRows] = await Product.update(req.body, {
      where: { id: req.params.id },
    });

    if (updatedRows === 0) throw new ExpressError("Product not found", StatusCodes.NOT_FOUND);
    
    res.status(200).json({ success: true, message: "Product updated successfully" });
  }

  // Delete
  async deleteProduct(req, res) {
    const deleted = await Product.destroy({ where: { id: req.params.id } });
    if (!deleted) throw new ExpressError("Product not found", StatusCodes.NOT_FOUND);
    
    res.status(200).json({ success: true, message: "Product deleted" });
  }
}

export default new ProductController();
