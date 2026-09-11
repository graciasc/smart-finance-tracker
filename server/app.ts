import express from "express";
import cors from "cors";
import errorMiddleware from "./middleware/errorMiddleware";

const app = express();

app.use(cors());
app.use(express.json());


app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    message: "Smart Finance API is running"
  });
});

app.get("/api/test-error", (_req, _res, next) => {
  next(new Error("This is a test error"));
});

app.use(errorMiddleware);

export default app;