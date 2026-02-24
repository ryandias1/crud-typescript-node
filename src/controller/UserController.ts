import type { Request, Response } from "express";
import type { UserService } from "../service/UserService.js";

export class UserController {
    constructor(private readonly userService: UserService) {}

    async create(req: Request, res: Response) {
        const {name, email} = req.body
        const userCreated = await this.userService.createNewUser(name, email)
        return res.status(201).json(userCreated)
    }

    async update(req: Request, res: Response) {
        const {name, email} = req.body
        const id = Number(req.params.id)
        if (!id) throw new Error("Id não encontrado")
        const userUpdated = await this.userService.updateUser(id, name, email)
        return res.status(200).json(userUpdated)
    }

    async delete(req: Request, res: Response) {
        const id = Number(req.params.id)
        if (!id) throw new Error("Id não encontrado")
        await this.userService.deleteUser(id)
        return res.status(204).send()
    }

    async list(req: Request, res: Response) {
        const users = await this.userService.listUsers()
        return res.status(200).json(users)
    }
}