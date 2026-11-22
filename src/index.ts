import express from "express";
import {Request, Response } from "express"
const app = express ();
const PORT = 4000;
function getList(req : Request, res : Response){
    return res.send(
        "My TODO List"
    )
}
app.get("/getDashboard");
app.get("/accounts", getList)

app.get("/", getList);
app.post("/todo", getList);
app.get("/todo/all", getList);
app.get("/todo/:todoId", getList);
app.patch("/todo/:todoId", getList);
app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});
