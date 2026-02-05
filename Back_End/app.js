import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/db.js";
import todoRoutes from "./routes/todoRoutes.js";


dotenv.config();

const app = express();

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173", // frontend (vite)
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);
app.use(express.json());

// Routes
app.use("/api/todos", todoRoutes);

connectDB();

// start server after db connect
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Is Runing On PORT ${PORT}`);
});
