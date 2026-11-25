import express from "express";
import {Request, Response} from "express";
import morgan from "morgan";

const app = express();
const PORT = 4000;

app.use(morgan("dev"));

function home(req : Request, res : Response){
    return res.json({
        "message" : "welcome to my todo api"
    });
}
app.get("/", home);

function Createtodo(req : Request, res : Response){
    return res.json(
        "Todo created succesfully"
    );
}
app.post("/todo", Createtodo);

function gettodobyId(req : Request, res : Response){
    return res.json(
        "Todo found with id "
    );
}
app.get("/todo/:todoId", gettodobyId);

function getAlltodos(req : Request, res : Response){
    return res.json(
        "All todos are listed"
    );
}
app.get("/todo/all", getAlltodos);

function updatetodo(req : Request, res : Response){
    return res.json(
        "Todo updated successfully"
    );
}
app.patch("/todo/:todoId", updatetodo);

function deletetodo(req : Request, res : Response){
    return res.json(
        "Todo deleted succesfully"
    );
}
app.delete("/todo/:todoId", deletetodo);

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});
