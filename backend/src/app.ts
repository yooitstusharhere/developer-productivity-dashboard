
import express from "express";

import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes";
import testRoutes from "./routes/test.routes";
import leadRoutes from "./routes/lead.routes";
import {
  errorHandler,
} from "./middleware/error.middleware";

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

app.use(cookieParser());

app.use(morgan("dev"));

app.use(
  "/api/auth",
  authRoutes
);
app.use(
  "/api/test",
  testRoutes
);
app.use(
  "/api/leads",
  leadRoutes
);
app.use(
  errorHandler
);

app.get("/", (req, res) => {
  res.send("API Running");
});

export default app;