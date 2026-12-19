import {Request, Response} from "express";


export function createTodo(req : Request, res : Response){
    return res.status(201).json({
        "message" : "Todo created succesfully"
 } );
}


export function getTodoById(req : Request, res : Response){
    return res.json({
      message : "Todo found with id"  
    });
}

export function getAllTodos(req : Request, res : Response){
    return res.json({
        message:"All todos are listed"
});
}

export function updatetodo(req : Request, res : Response){
    return res.json({
 message: "Todo updated successfully"
    }
        
    );
}

export function deletetodo(req : Request, res : Response){
    return res.json({
message: "Todo deleted succesfully"
    }
       
    );
}

