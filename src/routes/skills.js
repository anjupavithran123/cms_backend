// backend/routes/skill.js
import express from "express";
import { supabase } from "../config/supabase.js";

const router = express.Router();

// GET all skills
router.get("/", async (req, res) => {
  try {
    const { data, error } = await supabase.from("skills").select("*");
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single skill by id
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const { data, error } = await supabase.from("skills").select("*").eq("id", id).single();
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE a new skill
router.post("/", async (req, res) => {
  const { name, proficiency } = req.body;
  if (!name || !proficiency) {
    return res.status(400).json({ error: "Name and proficiency are required" });
  }

  try {
    const { data, error } = await supabase.from("skills").insert([{ name, proficiency }]);
    if (error) throw error;
    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE a skill
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { name, proficiency } = req.body;

  try {
    const { data, error } = await supabase
      .from("skills")
      .update({ name, proficiency })
      .eq("id", id);
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE a skill
router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const { data, error } = await supabase.from("skills").delete().eq("id", id);
    if (error) throw error;
    res.json({ message: "Skill deleted", data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
