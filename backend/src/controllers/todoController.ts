import { nanoid } from "nanoid";
import type { DTO, IRepository } from "../models/common.js";
import type { Todo, TodoRequestDTO } from "../models/todoModel.js";

export class TodoController implements IRepository<Todo> {
  // In-memory data store (for demo)
  private todos: Todo[] = [
    {
      id: "drdftgy",
      updatedAt: new Date(),
      userId: "rrdtfyg",
      title: "rtyxcvb",
      done: false,
      todoImage: "xcvbhfcvghb",
      description: "yxcvybfcvg",
      createdAt: new Date(),
    },
  ];

  async create(item: TodoRequestDTO): Promise<Todo> {
    const todo: Todo = {
      id: nanoid(),
      createdAt: new Date(),
      updatedAt: new Date(),
      ...item,
    };
    this.todos.push(todo);
    return todo;
  }

  async findById(id: string): Promise<Todo | null> {
    const todo = this.todos.find((t) => t.id === id);
    if (todo) {
      return todo;
    } else {
      return null;
    }
  }

  async findAll(): Promise<Todo[]> {
    return this.todos;
  }

  async update(id: string, item: TodoRequestDTO): Promise<Todo | null> {
    const index = this.todos.findIndex((t) => t.id === id);
    if (index === -1) {
      return null;
    } else {
      this.todos[index] = {
        ...this.todos[index],
        ...item,
        updatedAt: new Date(),
      };
      return this.todos[index];
    }
  }

  async delete(id: string): Promise<boolean> {
    const index = this.todos.findIndex((t) => t.id === id);
    if (index === -1) {
      return false;
    } else {
      this.todos.splice(index, 1);
      return true;
    }
  }

  async userTodos(userId: string): Promise<Todo[]> {
    const todos = this.todos.filter((t) => t.userId === userId);
    return todos;
  }
}
