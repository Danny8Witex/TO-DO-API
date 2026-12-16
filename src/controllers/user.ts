import {Request, Response} from "express";

export function home(req : Request, res : Response){
    return res.status(200).json({
        "message" : "welcome to my todo api"
    });
}

export function createUser(req:Request, res:Response){
    return res.status(200).json({
        message : "user created succesfully",
        data : "null"
    })
}

export function getUserById(req:Request, res:Response){
    return res.status(200).json({
         message : "user created succesfully",
        data : "null"
    })
}

export function getAllUsers (req:Request, res:Response){
    return res.status(200).json({
         message : "user created succesfully",
        data : "null"
    })
}