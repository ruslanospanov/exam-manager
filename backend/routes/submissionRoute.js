import express from "express"
import { submitCode, getUserResults } from "../controllers/submissionController.js"
import { validateToken } from "../middleware/validateTokenHandler.js"

export const subRoute = express.Router()

subRoute.use(validateToken)
subRoute.post("/submit", submitCode)
subRoute.get("/results/:userId", getUserResults)