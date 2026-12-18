import express from "express";
import {Request, Response} from "express";
import morgan from "morgan";
import authRouter from "./routes/auth.js";
import todoRouter from "./routes/todo.js";
import userRouter from "./routes/user.js";
import { createTodo, getTodoById, getAllTodos } from "./controllers/todo.js";
import { createUser, getUserById, getAllUsers } from "./controllers/user.js";


const app = express();
const PORT = 4000;

app.use(morgan("dev"));

export function home(req : Request, res : Response){
    return res.status(200).json({
        "message" : "welcome to my todo api"
    });
}

app.use(authRouter);

app.get("/", home);
app.post("/todo", createTodo);
app.get("/todo/:todoId", getTodoById);
app.get("/todo/all", getAllTodos);
// app.patch("/todo/:todoId", updateTodo);
// app.delete("/todo/:todoId", deleteTodo);

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});
