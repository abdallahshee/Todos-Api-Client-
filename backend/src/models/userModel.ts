import type { DbItem, DTO } from "./common.js";

export interface User extends DbItem {
  id: string;
  userImage: string;
  firstname: string;
  lastname: string;
  email: string;
  phone: string;
  password?: string;
  role: Role;
  createdAt: Date;
  updatedAt: Date;
}

export enum Role {
  admin = "Admin",
  client = "Client",
}
// export interface RegisterResponse extends DbItem {
//   user: {
//     id: string;
//     userImage: string;
//     firstname: string;
//     lastname: string;
//     email: string;
//     phone: string;
//     role: Role;
//     createdAt: Date;
//     updatedAt:Date
//   };
//   token: string;
// }

export interface UserRequestDTO
  extends DTO,
    Omit<User, "id" | "createdAt" | "updatedAt"> {}

export interface UserRegisterDTO
  extends DTO,
    Omit<User, "id" | "createdAt" | "updatedAt" | "role"> {}




// export interface UserPayloadResponse
//   extends DbItem,
//     Omit<User, "password"> {
//         token:string
//     }

// userImage:string
// firstname:string
// lastname:string
// email:string
// phone:string
// role:Role
export interface LoginDTO{
    phone?:string
    email?:string
    password:string
}