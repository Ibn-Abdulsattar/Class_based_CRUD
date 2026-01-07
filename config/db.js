import { Sequelize } from "sequelize";
import ExpressError from "../utils/expressError.js";
import { StatusCodes } from "http-status-codes";
import dotenv from "dotenv";

dotenv.config();

class Database {
  constructor() {
    this.sequelize = new Sequelize(process.env.DATABASE_URL, {
      dialect: "postgres",
      dialectOptions: {
        ssl: false,
        //  {
        //   require: true,
        //   rejectUnauthorized: false,
        // },
      },
      logging: false, // control: Chattiness: disable logging
    });

    this.connectDB = this.connectDB.bind(this);
    this.disconnectDB = this.disconnectDB.bind(this);

    this.setupProcessListeners();
  }

  async connectDB() {
    try {
      await sequelize.authenticate();
      console.log("✅ Database connected successfully.");

      await sequelize.sync({ alter: true });
      console.log("✅ Database synced.");
    } catch (error) {
      console.error("❌ Connection Error Detail:", error.message);
      throw new ExpressError(
        "Unable to connect to the database: " + error.message,
        StatusCodes.INTERNAL_SERVER_ERROR
      );
    }
  }

  async disconnectDB() {
    const disconnect = await sequelize.close();
    if (!disconnect) {
      throw new ExpressError(
        "Unable to close the database connection",
        StatusCodes.INTERNAL_SERVER_ERROR
      );
    }
    console.log("Database connection closed.");
  }

  setupProcessListeners() {
    const gracefulExit = async (signal) => {
      console.log(`Received ${signal}. Cleaning up...,`);
      await this.disconnectDB();
      process.exit(0);
    };

    process.on("SIGINT", () => gracefulExit("SIGINT"));
    process.on("SIGTERM", () => gracefulExit("SIGTERM"));
  }
};

const db = new Database();

export default  db;

export const sequelize = db.sequelize;
