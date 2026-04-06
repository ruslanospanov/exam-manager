import pool from "../config/db.js";
import asyncHandler from "express-async-handler"

export const getRandomProblems = asyncHandler(async (req, res) => {
    
    const problems = await pool.query(`
        (SELECT * FROM problems WHERE difficulty = 'easy' ORDER BY RANDOM() LIMIT 1)
        UNION ALL
        (SELECT * FROM problems WHERE difficulty = 'medium' ORDER BY RANDOM() LIMIT 1)
        UNION ALL
        (SELECT * FROM problems WHERE difficulty = 'hard' ORDER BY RANDOM() LIMIT 1)
    `);

    res.json({
        message: 'Problems retrieved',
        problems: problems.rows
    })
    
})
        

export const getProblemDetails = asyncHandler(async (req, res) => {
    
    const  { id } = req.params

    const problem = await pool.query(
        'SELECT * FROM problems WHERE id = $1',
        [id]
    );
    
    if (problem.rows.length === 0) {
        return res.status(404).json({ message: 'Problem not found'})
    }

    const testCases = await pool.query(
        'SELECT input, expected_output FROM test_cases WHERE problem_id = $1',
        [id]
    );

    res.json({
        problem: problem.rows[0],
        testCases: testCases.rows 
    });
}) 
