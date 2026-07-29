import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/database.js";

dotenv.config();
const port = process.env.PORT || 8000;
connectDB();

app.listen(port, () => {
  console.log(`server are starting the on this ${port} port`);
});
