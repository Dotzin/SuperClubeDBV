import dotenv from "dotenv";

dotenv.config();


export default class config {
  public static port: number = parseInt(process.env.PORT || "3000");
  public static db_host: string = process.env.DB_HOST || "localhost";
  public static db_port: number = parseInt(process.env.DB_PORT || "3306");
  public static db_user: string = process.env.DB_USER || "root";
  public static db_password: string = process.env.DB_PASSWORD || "";
  public static db_name: string = process.env.DB_NAME || "superclube";
  public static db_url: string =
    process.env.DATABASE_URL ||
    `mysql://${encodeURIComponent(config.db_user)}:${encodeURIComponent(config.db_password)}@${config.db_host}:${config.db_port}/${config.db_name}`;
}