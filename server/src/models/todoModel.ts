import type { DbItem, DTO } from "./common.js"

export interface Todo extends DbItem{
    id:string
    title:string
    userId:string
    done:boolean
    todoImage:string
    description:string
    createdAt:Date
    updatedAt:Date
}


export interface TodoRequestDTO extends DTO, Omit<Todo, 'id' |'createdAt'|'updatedAt'>{}


// export interface TodoRequestDTO extends DTO, Omit<Todo, 'id' |'createdAt'|'updatedAt'>{}
