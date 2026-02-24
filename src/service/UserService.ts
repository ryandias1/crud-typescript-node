import { error } from "node:console";
import type { UserRepository } from "../repository/UserRepository.js";
import type { User } from "../model/User.js";

export class UserService {
    constructor(private readonly userRepository: UserRepository) {}

    async createNewUser(name: string, email: string) {
        if (!name || !email) throw new Error("Campos vazios, favor prencher todos")
        const user: User = {
            name, email
        }
        const addUser = await this.userRepository.createUser(user);
        return addUser;
    }

    async updateUser(id: number, name: string, email: string) {
        if (!id) throw new Error("O id veio vazio")
        const user: User = {
            name, email
        }
        const updateUser = await this.userRepository.updateUser(id, user)
        if (!updateUser) throw new Error("Usuario não encontrado")
        return updateUser
    }

    async deleteUser(id: number) {
        if (!id) throw new Error("O id veio vazio")
        await this.userRepository.deleteUser(id)
    }

    async listUsers() {
        return await this.userRepository.getAllUsers()
    }
}