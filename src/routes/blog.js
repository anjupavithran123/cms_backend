// backend/routes/blog.js
import express from "express";
import { supabase } from "../config/supabase.js";

const router = express.Router();

// GET all blogs
router.get("/", async (req, res) => {
  try {
    const { data, error } = await supabase.from("blogs").select("*").order("createdat", { ascending: false });
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single blog by id
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const { data, error } = await supabase.from("blogs").select("*").eq("id", id).single();
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE a blog
router.post("/", async (req, res) => {
  const { title, slug, category, content, published, coverimage } = req.body;
  try {
    const { data, error } = await supabase.from("blogs").insert([{
      title,
      slug,
      category,
      content,
      published,
      coverimage,
      createdat: new Date().toISOString()
    }]).select().single();
    if (error) throw error;
    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE blog
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { title, slug, category, content, published, coverimage } = req.body;
  try {
    const { data, error } = await supabase.from("blogs").update({
      title,
      slug,
      category,
      content,
      published,
      coverimage
    }).eq("id", id).select().single();
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE blog
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const { data, error } = await supabase.from("blogs").delete().eq("id", id);
    if (error) throw error;
    res.json({ message: "Blog deleted", data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
