import { supabase } from "../config/supabase.js";
export const addTodo = async (req, res) => {
  const { title, description, userId } = req.body;
  await supabase.from("todos").insert([
    { title, description, user_id: userId }
  ]);
  res.json({ message: "Todo added" });
};
export const getUserTodos = async (req, res) => {
  const { userId } = req.params;
  const { data } = await supabase
    .from("todos")
    .select("*")
    .eq("user_id", userId);
  res.json(data);
};