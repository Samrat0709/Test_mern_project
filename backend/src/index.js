import "dotenv/config";
import express from "express";
import cors from "cors";
import router from "./routes/index.js";
import mysqlDb from "./config/mysqlDb.js";
import { connectMongo } from "./config/mongoDb.js";
import cookieParser from "cookie-parser";

const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));


app.use(cookieParser());


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api", router);

if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
}


// Export for Vercel
export default app;
