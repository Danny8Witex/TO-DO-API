import express from "express";
import {Request, Response} from "express";
import morgan from "morgan";
import authRouter from "./routes/auth.js";
import todoRouter from "./routes/todo.js";
import userRouter from "./routes/user.js";
import "dotenv/config";
// import dotenv from "dotenv";
// dotenv.config()


const app = express();
const PORT = 4000;

app.use(morgan("dev"));

export function home(req : Request, res : Response){
    return res.status(200).json({
        "message" : "welcome to my todo api"
    });
}

app.use(authRouter);
app.use(todoRouter);
app.use(userRouter);

app.get("/", home);



app.listen(PORT, () => {
    console.log(process.env.APP_ENV)
    console.log(`Server started on port ${PORT}`);
});
