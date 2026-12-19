import {Router} from "express";
import { signup, login, logout, deleteAccount } from "../controllers/auth.js";

const authRouter = Router();

authRouter.post("/auth/signup", signup);
authRouter.post("/auth/login", login);
authRouter.post("/auth/logout", logout);
authRouter.post("/auth/delete", deleteAccount);

export default authRouter;



