// backend/routes/blogsUpload.js
import express from "express";
import multer from "multer";
import { supabase } from "../config/supabase.js";
import path from "path";
import { randomUUID } from "crypto";

const router = express.Router();
const upload = multer(); // multer in memory

// POST /api/blogs/upload
router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const fileExt = path.extname(req.file.originalname);
    const fileName = `${Date.now()}-${randomUUID()}${fileExt}`;
    const fileBuffer = req.file.buffer;

    // Upload to Supabase storage (bucket: 'uploads')
    const { data, error } = await supabase.storage
      .from("uploads")
      .upload(fileName, fileBuffer, { contentType: req.file.mimetype });

    if (error) throw error;

    // Get public URL
    const { publicUrl } = supabase.storage.from("uploads").getPublicUrl(fileName);

    res.json({ url: publicUrl });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
