import type { Context, Next } from "hono"
import { verify } from "hono/jwt"
// import type{ RegisterResponse, User } from "../models/userModel.js"

export const authMiddleware=async(c:Context, next:Next)=>{
    const header=c.req.header('Authorization')
    if(!header?.startsWith('Bearer')){
        return c.text('Invalid token')
    }else {
        try{
       const token=header.split(" ")[1]
        // const payload:RegisterResponse=await verify(token,'1234')
           const payload = (await verify(token, '1234')) 
        //    console.log(payload);
        c.set('user',payload)
        await next()
        }catch(err){
               return c.text('Invalid or expired token', 401)
        }
 
    }
}