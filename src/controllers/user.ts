import {Request, Response} from "express";

export function home(req : Request, res : Response){
    return res.status(200).json({
        "message" : "welcome to my todo api"
    });
}



