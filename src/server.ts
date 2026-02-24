import express from "express";
import "dotenv/config"
import { json } from "stream/consumers";
import { userRouter } from "./routes/UserRoutes.js";

const app = express();
const port = process.env.PORT

app.use(express.json())
app.use("/users", userRouter)
app.listen(port, () => console.log(`Servidor rodando na porta ${port}`))