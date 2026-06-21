import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected sucesfully");
  } catch (error) {
    console.log("Connection failed", error);
    process.exit(1);
  }
};

export default connectDB;
