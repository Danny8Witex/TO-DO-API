import express from "express";
import {Request, Response} from "express";
const app = express();
const PORT = 4000;
function getList(req : Request, res : Response){
    return res.send(
        "My TODO List"
    );
}
function getList1(req : Request, res : Response){
    return res.send(
        "Hello there, i "
    );
}

function getListAll(req : Request, res : Response){
    return res.send(
        "I am learning backend"
    );
}

function getListId(req : Request, res : Response){
    return res.send(
        "Hello there, i "
    );
}


app.post("/james", getList1);
app.post("/todo", getList);
app.get("/todo/all", getListAll);
app.get("/todo/:todoId", getListId);
app.patch("/todo/:todoId", getList);
app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});
