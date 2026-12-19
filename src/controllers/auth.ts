import {Request, Response} from "express";

export function signup (req: Request, res: Response){
    return res.status(200).json({
        message: "user signed up succesfully",
        data: {
            id:"user-001",
            email: "user@gmailcom",
            age: 29,

        }
    })
}

export function login(req : Request, res:Response){
    return res.status(200).json({
        message: "User data fetched succesfully",
        data: {
            id: "user-001",
            email: "user@gmail.com",
            age: 29,
        }
    })
}

export function logout(req : Request, res : Response){
    return res.status(200).json({
        message: "user logged out from session, activites recorded",
        data: {
            id: "user-oo1",
            email: "user@gmail.com",
            age: 29,
        }
    });
}

export function deleteAccount(req:Request, res:Response){
    return res.status(200).json({
        message: "Account succesfuly deleted",
        data: null
    });
}