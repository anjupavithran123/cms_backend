import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { supabase } from "../config/supabase.js";

export const loginAdmin = async (req, res) => {
  const { email, password } = req.body;

  const { data, error } = await supabase
    .from("admin_users")
    .select("*")
    .eq("email", email)
    .single();

  if (!data) return res.status(404).json({ error: "User not found" });

  const valid = await bcrypt.compare(password, data.password);
  if (!valid) return res.status(401).json({ error: "Invalid password" });

  const token = jwt.sign(
    { id: data.id, email: data.email },
    process.env.JWT_SECRET,
    { expiresIn: "12h" }
  );

  res.json({ token });
};
