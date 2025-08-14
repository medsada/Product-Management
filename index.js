import "dotenv/config";
import express from "express";
import mongoose from "mongoose";

import config from "./config/config.js";
import errorHandler from "./middlewares/errorHandler.js";

import productRouter from "./routes/productRoute.js";
import userRouter from "./routes/userRoute.js";

const connect = async () => {
  mongoose.connect(config.mongoUrl, config.mongoOptions);
  const db = mongoose.connection;
  db.once("error", (error) => {
    console.error(error);
  });
  db.on("open", () => {
    console.info("Mongo Connected");
  });
};

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use("/api/user", userRouter);
app.use("/api/product", productRouter);

app.use(errorHandler);

const port = process.env.PORT || "5050";

app.listen(port, () => {
  connect();
  console.log(`app is running up on port = ${port}`);
});
