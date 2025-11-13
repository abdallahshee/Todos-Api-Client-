import type { JWTPayload } from "hono/utils/jwt/types";
import type {  IRepository } from "../models/common.js";
import {
  Role,
  type LoginDTO,
  type User,
  type UserRegisterDTO,
  type UserRequestDTO,
} from "../models/userModel.js";
import { sign } from "hono/jwt";
import bcrypt from "bcryptjs";
// import { nanoid } from "nanoid";
import { v4 as uuidv4 } from "uuid";

export class UserController implements IRepository<User> {
  private users: User[] = [];

  async create(item: UserRequestDTO): Promise<User | null> {
    const index = this.users.findIndex(
      (i) => i.email === item.email || i.phone === item.phone
    );
    const savedUser=this.users[index]
    if (index === 1 && savedUser.password) {
      const hashedPassword=await bcrypt.hash(savedUser.password,10)
      const user: User = {
        id: uuidv4(),
        createdAt: new Date(),
        updatedAt: new Date(),
        ...item,
        password:hashedPassword
      };
      this.users.push(user);
      return user;
    }else{
      return null
    }
    
  }

  async findById(id: string): Promise<User | null> {
    const user = this.users.find((t) => t.id == id);
    if (user) {
      return user;
    } else {
      return null;
    }
  }

  async findAll(): Promise<User[]> {
    return this.users;
  }

  async update(id: string, item: UserRequestDTO): Promise<User | null> {
    const index = this.users.findIndex((t) => t.id == id);
    if (index === -1) {
      return null;
    } else {
      this.users[index] = {
        ...this.users[index],
        ...item,
        createdAt: new Date(),
      };
      return this.users[index];
    }
  }

  async delete(id: string): Promise<boolean> {
    const index = this.users.findIndex((item) => item.id === id);
    if (index === -1) {
      return false;
    } else {
      this.users.splice(index, 1);
      return true;
    }
  }

  async register(item: UserRegisterDTO): Promise<User | null> {
    const index = this.users.findIndex(
      (i) => i.email === item.email || i.phone === item.phone
    );
    if(index===1 && item.password){
      const hashedPassword = await bcrypt.hash(item.password, 10);
      const user: User = {
        id: uuidv4(),
        createdAt: new Date(),
        updatedAt: new Date(),
        ...item,
        role: Role.client,
        password: hashedPassword,
      };
      this.users.push(user);
      return user;
    }else{
      return null
    }

  }

  async login(item: LoginDTO): Promise<string| null> {
    const index = this.users.findIndex(
      (t) => t.email === item.email || t.phone === item.phone
    );
  
    const savedUser=this.users[index]
    if(index===1 && savedUser.password){
      const valid=await bcrypt.compare(item.password,savedUser.password)
      if(valid){
      const payload: JWTPayload = {
        role: Role.client,
        userImage: savedUser.userImage,
        firstname: savedUser.firstname,
        lastname: savedUser.lastname,
        email: savedUser.email,
        phone: savedUser.phone,
        exp: Math.floor(Date.now() / 1000) + 60 * 60 * 3, // 3 hour
      };
      const token=await sign(payload,"1234")
      return token
      }else{
        return null
      }
    }else{
      return null
    }
}}
