import express from "express";
import dotenv from "dotenv";

dotenv.config();

class App {
  constructor() {
    this.app = express();
    this.setRoutes();
    this.setMidddleware();
    this.setErrorHandling();
  }

  setMidddleware() {
    this.app.use(express.urlencoded({ extended: true }));
  }

  setRoutes() {
    this.app.get("/", (req, res) => {
      res.status(200).json({
        message: "Welcome to the Class_Based_CRUD_Backend API",
        status: 200,
      });
    });
  }

  setErrorHandling() {
    this.app.use((err, req, res, next) => {
      console.error("🔥 Error:", err);
      const statusCode = err.statusCode || 500;
      const message = err.message || "Internal Server Error";
      res.status(statusCode).json({ message });
    });
  }
}

export default new App().app;
