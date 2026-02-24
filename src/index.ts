import { UserController } from "./controller/UserController.js";
import { PrismaRepository } from "./repository/implementations/prismaRepository.js";
import { UserService } from "./service/UserService.js";

const userRepository = new PrismaRepository()
const userService = new UserService(userRepository)
const userController = new UserController(userService)

export { userController }