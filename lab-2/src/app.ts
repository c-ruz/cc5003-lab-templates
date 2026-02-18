import express from "express";
import mongoose from "mongoose";
import path from "path";

const app = express();

app.use(express.static(path.join(__dirname, "../public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose
  .connect("mongodb://fulls:fulls@fullstack.dcc.uchile.cl:27019", { dbName: "fullstack" })
  .then(() => console.log("Connected to MongoDB!"))
  .catch((err) => console.error("Failed to connect to MongoDB:", err));

export default app;
