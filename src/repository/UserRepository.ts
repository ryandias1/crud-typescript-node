import type { User } from "../model/User.js";

export interface UserRepository {
    createUser(user: User): Promise<User>;
    updateUser(id: number, user: User): Promise<User>;
    deleteUser(id: number): Promise<void>;
    getAllUsers(): Promise<User[]>
}