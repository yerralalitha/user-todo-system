import { supabase } from "../config/supabase.js";
import bcrypt from "bcrypt";
export const signupUser = async (req, res) => {
  const { name, email, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  await supabase.from("users").insert([
    { name, email, password: hashed }
  ]);
  res.json({ message: "User created" });
};