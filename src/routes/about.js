import express from "express";
import { supabase } from "../config/supabase.js";

const router = express.Router();

// CREATE
router.post("/", async (req, res) => {
  try {
    const { name, content, phone, resume, photo } = req.body;

    if (!name || !content)
      return res.status(400).json({ message: "Missing required fields" });

    const { error } = await supabase.from("about").insert([
      { name, content, phone, resume, photo }
    ]);

    if (error) return res.status(400).json({ message: error.message });

    res.json({ success: true, message: "About entry created" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET ALL
router.get("/", async (req, res) => {
  const { data, error } = await supabase.from("about").select("*");

  if (error) return res.status(400).json({ message: error.message });

  res.json(data);
});

// GET ONE
router.get("/:id", async (req, res) => {
  const { id } = req.params;

  const { data, error } = await supabase
    .from("about")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return res.status(404).json({ message: "Not found" });

  res.json(data);
});

// UPDATE
router.put("/:id", async (req, res) => {
  const { id } = req.params;

  const { error } = await supabase
    .from("about")
    .update(req.body)
    .eq("id", id);

  if (error) return res.status(400).json({ message: error.message });

  res.json({ success: true });
});

// DELETE
router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  const { error } = await supabase.from("about").delete().eq("id", id);

  if (error) return res.status(400).json({ message: error.message });

  res.json({ success: true });
});

export default router;
