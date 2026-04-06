import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import pool from "./config/db.js"
import { router } from "./routes/authRoute.js"
import { errorHandler } from "./middleware/errotHandler.js"
import { route } from "./routes/examRoute.js"
import { subRoute } from "./routes/submissionRoute.js"

dotenv.config()
const app = express()
const port = process.env.PORT || 5000;

// Middlewares
app.use(express.json())
app.use(cors());

//Routes
app.use("/api/auth", router)
app.use("/api/task", route)
app.use("/api/submission", subRoute)

//Error handler middleware
app.use(errorHandler)

app.get("/", async(req, res) => {
    const result = await pool.query("SELECT current_database()");
    res.send(`The database name is ${result.rows[0].current_database}`);
})

app.listen(port, () => {
    console.log(`The database is running on port: ${port}`)
})