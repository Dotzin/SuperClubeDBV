import e from "express";
import { prisma } from "./utils/database/db";
import config from "./utils/config/config";

export default class App {
  static async init() {
    const app = e();

    try {
      await prisma.$connect();
      console.log("Database connected");
    } catch (error) {
      console.error("Failed to connect to the database:", error);
      process.exit(1);
    }

    app.listen(config.port, () => {
      console.log(`Server is running on port ${config.port}`);
    });
  }
}
