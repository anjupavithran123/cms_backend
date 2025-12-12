// backend/routes/project.js
import express from "express";
import { supabase } from "../config/supabase.js";

const router = express.Router();

// GET all projects
router.get("/", async (req, res) => {
  try {
    const { data, error } = await supabase.from("projects").select("*");
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single project by id
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const { data, error } = await supabase.from("projects").select("*").eq("id", id).single();
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE a new project
router.post("/", async (req, res) => {
  const { title, description, link } = req.body;
  if (!title) return res.status(400).json({ error: "Title is required" });

  try {
    const { data, error } = await supabase.from("projects").insert([{ title, description, link }]);
    if (error) throw error;
    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE a project
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { title, description, link } = req.body;

  try {
    const { data, error } = await supabase.from("projects").update({ title, description, link }).eq("id", id);
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE a project
router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const { data, error } = await supabase.from("projects").delete().eq("id", id);
    if (error) throw error;
    res.json({ message: "Project deleted", data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
