import {Router, type Request, type Response} from "express"
import { UserService } from "../service/UserService.js"
import { userController } from "../index.js"

const userRouter = Router()
userRouter.post("/", (req: Request, res: Response) => userController.create(req,res))
userRouter.patch("/:id", (req: Request, res: Response) => userController.update(req,res))
userRouter.delete("/:id", (req: Request, res: Response) => userController.delete(req,res))
userRouter.get("/", (req: Request, res: Response) => userController.list(req,res))
export {userRouter}