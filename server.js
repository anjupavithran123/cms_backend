import express from "express";
import cors from "cors";
import authRoutes from "./src/routes/authroute.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);


// HOME ROUTE
// -------------------------------------------------
app.get("/", (req, res) => {
    res.send("Backend is running!");
  });
  
  // -------------------------------------------------
  // START SERVER
  // -------------------------------------------------
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log("🚀 Backend running on port", PORT);
  });
  