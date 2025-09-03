const dotenv = require("dotenv");
const path = require("path");
const envPath = path.resolve(__dirname, "../../.env");

dotenv.config({ path: envPath });

module.exports = {
  port: process.env.PORT,
  db: {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    databaseURL: process.env.DATABASE_URL,
  },
  jwtSecret: process.env.JWT_SECRET,
};
