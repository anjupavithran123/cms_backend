// routes/upload.js
import express from "express";
import { supabase } from "../config/supabase.js";

const router = express.Router();
import multer from "multer";

const upload = multer({ storage: multer.memoryStorage() });

// POST /api/upload
router.post("/", upload.single("file"), async (req, res) => {
  try {
    const file = req.file;
    const folder = req.body.folder || "misc";

    if (!file) return res.status(400).json({ message: "No file uploaded" });

    const fileName = `${Date.now()}_${file.originalname}`;

    const { data, error } = await supabase.storage
      .from(folder)
      .upload(fileName, file.buffer, { contentType: file.mimetype });

    if (error) return res.status(400).json({ message: error.message });

    const { publicUrl, error: urlError } = supabase.storage
      .from(folder)
      .getPublicUrl(fileName);

    if (urlError) return res.status(400).json({ message: urlError.message });

    res.json({ url: publicUrl });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
