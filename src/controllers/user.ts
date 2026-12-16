import {Request, Response} from "express";

export function home(req : Request, res : Response){
    return res.status(200).json({
        "message" : "welcome to my todo api"
    });
}

export function Createtodo(req : Request, res : Response){
    return res.status(201).json({
        "Todo created succesfully"
    );
}

export function gettodobyId(req : Request, res : Response){
    return res.json(
        "Todo found with id "
    );
}

export function getAlltodos(req : Request, res : Response){
    return res.json(
        "All todos are listed"
    );
}

export function updatetodo(req : Request, res : Response){
    return res.json(
        "Todo updated successfully"
    );
}

export function deletetodo(req : Request, res : Response){
    return res.json(
        "Todo deleted succesfully"
    );
}
