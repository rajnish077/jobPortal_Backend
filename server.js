import mongoose, { connect } from "mongoose";
import app from "./app.js";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLIENT_NAME,
  api_key: process.env.CLOUDINARY_CLIENT_API,
  api_secret: process.env.CLOUDINARY_CLIENT_SECRET,
});

let isConnected = false;

async function conncetToMongoDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    isConnected = true;
    console.log("Conncted to DB");
  } catch (error) {
    console.log("Error connecting", error);
  }
}

// Add Middleware
app.use((req, res, next) => {
  if (!isConnected) {
    conncetToMongoDB();
  }
  next();
});

module.exports = app;
// app.listen(process.env.PORT, () => {
//   console.log(`Server running at port ${process.env.PORT}`);
// });
