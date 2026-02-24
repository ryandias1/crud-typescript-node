import type { User } from "../../model/User.js";
import type { UserRepository } from "../UserRepository.js";
import { prisma } from "../../lib/prisma.js";

export { prisma };

export class PrismaRepository implements UserRepository{
    async createUser(user: User): Promise<User> {
        const {name, email} = user;
        const newUser = await prisma.user.create({
            data: {
                email,
                name,
            }
        })
        return newUser
    }
    async updateUser(id: number, user: User): Promise<User> {
        const {name, email} = user;
        const updatedUser = await prisma.user.update({
            where: {id},
            data: {
                email,
                name,
            }
        })
        return updatedUser
    }
    async deleteUser(id: number): Promise<void> {
        await prisma.user.delete({
            where: {id}
        })
    }
    async getAllUsers(): Promise<User[]> {
        const users = await prisma.user.findMany()
        return users
    }

}