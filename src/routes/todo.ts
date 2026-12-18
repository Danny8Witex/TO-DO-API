import{Router} from "express";
import {createTodo, getTodoById, getAllTodos } from "../controllers/todo.js"
// import authRouter from "./auth.js";

const todoRouter = Router();

todoRouter.post("/todo/createTodo", createTodo)
todoRouter.post("/todo/getTodoById", getTodoById)
todoRouter.post("/todo/getAllTodos", getAllTodos)



export default todoRouter;