import express from "express";
import {Request, Response} from "express";
import morgan from "morgan";

const app = express();
const PORT = 4000;

app.use(morgan("dev"));


app.get("/", home);
app.post("/todo", Createtodo);
app.get("/todo/:todoId", gettodobyId);
app.get("/todo/all", getAlltodos);
app.patch("/todo/:todoId", updatetodo);
app.delete("/todo/:todoId", deletetodo);

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});
