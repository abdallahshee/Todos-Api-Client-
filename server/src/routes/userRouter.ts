import { Hono } from "hono";
import { UserController } from "../controllers/UserController.js";
import type { LoginDTO, UserRequestDTO } from "../models/userModel.js";

export const userRouter=new Hono
const userController=new UserController()

userRouter.post('/register',async(c)=>{
    const item=await c.req.json() as UserRequestDTO
    const result=await userController.register(item)
    return c.json(result)
})

userRouter.post('/login',async(c)=>{
    const item=await c.req.json() as LoginDTO
    const result=await userController.login(item)
    return c.json(result)
})