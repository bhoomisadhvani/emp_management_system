import express from "express";
import HttpError from "./middleware/HttpError.js";
import connectDB from "./config/connectDB.js";
import dotenv from "dotenv";
import router from "./routes/emp.routes.js";

const app = express();

app.use(express.json());

app.use(express.urlencoded({ extended: true }));


app.use("/employee", router);

dotenv.config({ path: "./.env" });

app.get("/", (req, res) => {
  res.json("hello from server");
});

app.use((req, res, next) => {
  next(new HttpError("requested route not found", 404));
});

app.use((error, req, res, next) => {
  if (res.headerSent) {
    next(error);
  }
  res
    .status(error.statusCode || 500)
    .json({ error: error.message || "internal server error" });
});

const port = 3400;

async function startServer() {
  try {
    await connectDB();

    app.listen(port, (err) => {
      if (err) {
        throw new Error(err);
      }

      console.log(`server is running on port ${port} - server.js:50`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exitCode = 1;
  }
}

startServer();
