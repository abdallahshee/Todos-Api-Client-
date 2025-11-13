import {Hono} from 'hono'
import { TodoController } from '../controllers/todoController.js'
import type { Todo, TodoRequestDTO } from '../models/todoModel.js'
import { authMiddleware } from '../middlewares/authMIddleware.js'
// import { authMiddleware } from '../middlewares/authMIddleware.js'

export const todoRouter=new Hono()
const userController=new TodoController()

//Creating todo 
todoRouter.use(authMiddleware)
todoRouter.post('/',async(c)=>{
    const item=await c.req.json() as TodoRequestDTO
    const todo:Todo={
        id:"etfyg",
        ...item,
        createdAt:new Date(),
        updatedAt:new Date()
    }
    const result=await userController.create(todo)
    return c.json(result)
})

//Getting All todos
todoRouter.get('/', async(c)=>{
    const result=await userController.findAll()
    return c.json(result)
})


//Getting a Single Todo BY ID
todoRouter.get('/:id',async(c)=>{
    const id=c.req.param('id')
    const result=await userController.findById(id)
    return c.json(result)
})


todoRouter.post('/:id',async(c)=>{
    const item=await c.req.json() as TodoRequestDTO
    const id=c.req.param('id')
    const result=await userController.update(id,item)
    return c.json(result)
})


todoRouter.delete('/:id',async(c)=>{
    // const item=await c.req.json() as TodoRequestDTO
    const id=c.req.param('id')
    const result=await userController.delete(id)
    return c.json(result)
})


//   create(item: DTO): Promise<T>
//   findById(id: string): Promise<T | null>
//   findAll(): Promise<T[]>
//   update(id: string, item: DTO): Promise<T | null>
//   delete(id: string): Promise<boolean>