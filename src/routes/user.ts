import {Router} from "express"
import { createUser, getUserById, getAllUsers } from "../controllers/user.js"

const userRouter = Router();

userRouter.post("/user/createUser", createUser);
userRouter.post("/user/getUserById", getUserById);
userRouter.post("/user/getAllUsers", getAllUsers);

export default userRouter;