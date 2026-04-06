import asyncHandler from "express-async-handler"
import pool from "../config/db.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"


export const registerUser = asyncHandler(async (req, res) => {
    const { username, email, password } = req.body
    if(!username || !email || !password) {
        res.status(400)
        throw new Error("All fields are mandatory")
    }

    const userAvailable = await pool.query(
        'SELECT * FROM users WHERE username = $1 OR email = $2',
        [username, email]
    );

    if (userAvailable.rows.length > 0) {
        res.status(400)
        throw new Error("User already registered")
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    console.log("Hashed password: ", hashedPassword)
    
    const newUser = await pool.query(
        'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id, username, email',
        [username, email, hashedPassword]
    );
    
    res.status(201).json({
        message: 'User registered successfully',
        user: newUser.rows[0]
    });
})
    
    
export const loginUser = asyncHandler(async (req, res) => {
    const { username, password} = req.body
    if (!username || !password) {
        res.status(400)
        throw new Error("You haven't registered")
    }

    const user = await pool.query(
        'SELECT * FROM users WHERE username = $1',
        [username]
    );

    if (user.rows.length > 0 && (await bcrypt.compare(password, user.rows[0].password))) {
        const accessToken = jwt.sign({
            user: {
                id: user.rows[0].id, 
                username: user.rows[0].username,
                email: user.rows[0].email
            }
        }, process.env.JWT_SECRET,
        { expiresIn: "15m"}
        )
        res.status(200).json({ accessToken })
    } else {
        res.status(401)
        throw new Error("Email or password is not valid")
    }
})


export const currentUser = asyncHandler(async (req, res) => {
    res.json(req.user)
    console.log(req.user)
})