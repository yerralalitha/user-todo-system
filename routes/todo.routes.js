import express from "express";
import { addTodo, getUserTodos } from "../controllers/todo.controller.js";
const router = express.Router();
router.post("/add-todo", addTodo);
router.get("/get-my-todo/:userId", getUserTodos);
export default router;