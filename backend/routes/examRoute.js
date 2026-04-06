import express from "express"
import { getRandomProblems, getProblemDetails } from "../controllers/examController.js"
import { validateToken } from "../middleware/validateTokenHandler.js"

export const route = express.Router()

route.use(validateToken)
route.get("/problems", getRandomProblems)
route.get("/problem/:id", getProblemDetails)