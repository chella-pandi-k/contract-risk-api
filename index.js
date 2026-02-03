import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import aiRoutes from "./routers/ai.js";

dotenv.config();
console.log("Groq key loaded:", !!process.env.GROQ_API_KEY);

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/ai", aiRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
