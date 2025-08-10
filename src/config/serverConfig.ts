import dotenv from "dotenv";
import process = require("process");

dotenv.config();

export default {
  PORT: process.env.PORT || 5000,
};
