
import 'dotenv/config';

import express from "express";
import cors from "cors";
import authRoutes from "./src/routes/authroute.js";
import aboutRoutes from "./src/routes/about.js";
import uploadRoutes from "./src/routes/uploadRoutes.js";
import skillRoutes from "./src/routes/skills.js"
import projectRoutes from "./src/routes/projects.js";
import blogRoutes from "./src/routes/blog.js";
import blogsUploadRoute from "./src/routes/bloguplod.js";


const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/about", aboutRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/skills", skillRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/blogsupload", blogsUploadRoute);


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
  