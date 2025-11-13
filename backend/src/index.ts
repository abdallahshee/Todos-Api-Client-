import { serve } from '@hono/node-server'
import { Hono } from 'hono'
// import {UserController} from './controllers/UserController.js'
import { todoRouter } from './routes/todoRouter.js'
import { userRouter } from './routes/userRouter.js'


const app = new Hono()
app.route('/todos',todoRouter)
app.route('/account',userRouter)

app.get('/', (c) => {
  return c.text('Hello Hono from hono!')
})



serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
