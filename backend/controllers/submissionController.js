import { executeCode } from "../utils/codeExecutor.js"
import asyncHandler from "express-async-handler"
import pool from "../config/db.js";

export const submitCode = asyncHandler(async (req, res) =>{
    try {
        const { problemId, code } = req.body;
        const userId = req.user.id;
        
        const testCases = await pool.query(
            'SELECT * FROM test_cases WHERE problem_id = $1',
            [problemId]
        );

        let passedTests = 0;
        let totalTests = testCases.rows.length;
        let results = []

        for (let testCase of testCases.rows) {
            try {
                const output = await executeCode(code, testCase.input);
                const passed = output.trim() === testCase.expected_output.trim();

                if (passed) passedTests++;

                results.push({
                    testId: testCase.id,
                    passed,
                    expected: testCase.expected_output,
                    actual: output 
                });
            } catch(execError) {
                results.push({
                    testId: testCase.id,
                    passed: false,
                    error: execError.message
                });
            }
        }

        const score = totalTests > 0 ? Math.round((passedTests / totalTests) * 100) : 0;
        const status = passedTests === totalTests ? 'passed' : 'failed';

        const submission = await pool.query(
            `INSERT INTO submissions (user_id, problem_id, submitted_code, status, score)
             VALUES ($1, $2, $3, $4, $5)
             RETURNING *`,
            [userId, problemId, code, status, score]
        );

        res.json({
            message: 'Code evaluated',
            submission: submission.rows[0],
            results,
            score,
            status
        });

    } catch(error) {
        console.error('Error submitting code:', error);
        res.status(500).json({ message: 'Error evaluating code' });
    }
});

export const getUserResults = asyncHandler(async (req, res) => {
    try {
        const { userId } = req.params;

        const submissions = await pool.query(
            `SELECT s.*, p.title, p.difficulty
             FROM submissions s
             JOIN problems p ON s.problem_id = p.id
             WHERE s.user_id = $1
             ORDER BY s.submitted_at DESC`,
            [userId]
        );

        res.json({
            results: submissions.rows 
        })
    } catch(error) {
        console.error('Error fetching results:', error);
        res.status(500).json({ message: 'Error fetching results' });
    }
})