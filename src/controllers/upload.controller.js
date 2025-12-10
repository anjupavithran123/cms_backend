import { supabase } from "../config/supabase.js";
import { v4 as uuidv4 } from "uuid";

export const uploadFile = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file provided" });

    const bucket = "assets"; // create this bucket in Supabase Storage
    const fileExt = req.file.originalname.split(".").pop();
    const filename = `${uuidv4()}.${fileExt}`;
    const filePath = `uploads/${filename}`;

    // Upload buffer to Supabase Storage (server-side using service role key)
    const { data, error } = await supabase.storage.from(bucket).upload(filePath, req.file.buffer, {
      contentType: req.file.mimetype,
      upsert: false
    });

    if (error) return res.status(500).json({ error });

    // Create public URL (or use signed URL for restricted access)
    const { publicURL, error: urlErr } = supabase.storage.from(bucket).getPublicUrl(filePath);
    if (urlErr) return res.status(500).json({ error: urlErr });

    res.status(201).json({ path: filePath, url: publicURL });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
