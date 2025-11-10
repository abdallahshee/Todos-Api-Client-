import type { JWTPayload } from "hono/utils/jwt/types";
import type { DTO, IRepository } from "../models/common.js";
import {
  Role,
  type LoginDTO,
  type RegisterResponse,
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
    if (index !== -1) {
      return null;
    } else {
      const user: User = {
        id: uuidv4(),
        createdAt: new Date(),
        updatedAt: new Date(),
        ...item,
      };
      this.users.push(user);
      return user;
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

  async register(item: UserRegisterDTO): Promise<RegisterResponse | null> {
    const index = this.users.findIndex(
      (i) => i.email === item.email || i.phone === item.phone
    );
    if (index !== -1) {
      return null;
    } else {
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
      const payload: JWTPayload = {
        role: Role.client,
        userImage: item.userImage,
        firstname: item.firstname,
        lastname: item.lastname,
        email: item.email,
        phone: item.phone,
        exp: Math.floor(Date.now() / 1000) + 60 * 60 * 3, // 3 hour
      };
      const token = await sign(payload, "1234");
      return {
        user: {
          ...user,
        },
        token: token,
      };
    }
  }


  async login(form: LoginDTO): Promise<RegisterResponse | null> {
    const index = this.users.findIndex(
      (t) => t.email === form.email || t.phone === form.phone
    );
    if (index === -1) {
      return null;
    } else {
      const valid = await bcrypt.compare(
        form.password,
        this.users[index].password
      );
      if (!valid) {
        return null;
      } else {
        const payload: JWTPayload = {
          //  const payload: JWTPayload = {
          role: Role.client,
          userImage: this.users[index].userImage,
          firstname: this.users[index].firstname,
          lastname: this.users[index].lastname,
          email: this.users[index].email,
          phone: this.users[index].phone,
          exp: Math.floor(Date.now() / 1000) + 60 * 60 * 3, // 3 hour
        };
        const token = await sign(payload, "1234");

        return {
            user:this.users[index],
            token:token
        }
      }
    }
  }
}
