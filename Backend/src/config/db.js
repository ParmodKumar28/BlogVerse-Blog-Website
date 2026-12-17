import mongoose from "mongoose";
import env from "./env.js";

const connectToDB = async () => {
  await mongoose.connect(env.dbUrl, { family: 4 });
  console.log("Database connected");
};

export default connectToDB;
