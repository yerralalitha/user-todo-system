import express from "express";
import crypto from "crypto";
const app = express();
app.use(express.json());
let users = [];
let todos = [];
app.post("/signup", (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: "All fields required" });
  }
  const exists = users.find((u) => u.email === email);
  if (exists) {
    return res.status(409).json({ error: "Email already exists" });
  }
  const newUser = {
    id: crypto.randomUUID(),
    name,
    email,
    password
  };
  users.push(newUser);
  res.status(201).json({
    message: "User created",
    user: newUser
  });
});
app.post("/add-todo", (req, res) => {
  const { title, description, userId } = req.body;
  if (!title || !userId) {
    return res.status(400).json({ error: "Title & userId required" });
  }
  const userExists = users.find((u) => u.id === userId);
  if (!userExists) {
    return res.status(404).json({ error: "User not found" });
  }
  const todo = {
    id: crypto.randomUUID(),
    title,
    description,
    is_completed: false,
    user_id: userId
  };
  todos.push(todo);
  res.status(201).json(todo);
});
app.get("/get-my-todo/:userId", (req, res) => {
  const { userId } = req.params;
  const userExists = users.find((u) => u.id === userId);
  if (!userExists) {
    return res.status(404).json({ error: "User not found" });
  }
  const userTodos = todos.filter((t) => t.user_id === userId);
  res.json(userTodos);
});
app.put("/update-todo/:todoId", (req, res) => {
  const { todoId } = req.params;
  const todo = todos.find((t) => t.id === todoId);
  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }
  Object.assign(todo, req.body);
  res.json({ message: "Todo updated", todo });
});
app.delete("/delete-todo/:todoId", (req, res) => {
  const { todoId } = req.params;

  todos = todos.filter((t) => t.id !== todoId);
  res.json({ message: "Todo deleted" });
});
app.delete("/users/:id", (req, res) => {
  const { id } = req.params;
  users = users.filter((u) => u.id !== id);
  todos = todos.filter((t) => t.user_id !== id);
  res.json({ message: "User & related todos deleted" });
});
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
