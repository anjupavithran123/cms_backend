import { supabase } from "../config/supabase.js";

export const getProjects = async (req, res) => {
  const { data, error } = await supabase.from("projects").select("*").order("created_at", { ascending: false });
  if (error) return res.status(500).json({ error });
  res.json(data);
};

export const getProject = async (req, res) => {
  const { id } = req.params;
  const { data, error } = await supabase.from("projects").select("*").eq("id", id).single();
  if (error) return res.status(404).json({ error });
  res.json(data);
};

export const createProject = async (req, res) => {
  const payload = req.body;
  const { data, error } = await supabase.from("projects").insert([payload]).select().single();
  if (error) return res.status(400).json({ error });
  res.status(201).json(data);
};

export const updateProject = async (req, res) => {
  const { id } = req.params;
  const payload = req.body;
  const { data, error } = await supabase.from("projects").update(payload).eq("id", id).select().single();
  if (error) return res.status(400).json({ error });
  res.json(data);
};

export const deleteProject = async (req, res) => {
  const { id } = req.params;
  const { data, error } = await supabase.from("projects").delete().eq("id", id).select().single();
  if (error) return res.status(400).json({ error });
  res.json({ success: true });
};
