-- Users table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Problems table
CREATE TABLE problems (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    difficulty VARCHAR(20) CHECK(difficulty IN ('easy', 'medium', 'hard')),
    input_format TEXT,
    output_format TEXT,
    sample_input TEXT,
    sample_output TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Test cases table
CREATE TABLE test_cases (
    id SERIAL PRIMARY KEY,
    problem_id INTEGER NOT NULL REFERENCES problems(id) ON DELETE CASCADE,
    input TEXT NOT NULL,
    expected_output TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Submissions table
CREATE TABLE submissions (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    problem_id INTEGER NOT NULL REFERENCES problems(id) ON DELETE CASCADE,
    submitted_code TEXT NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',
    output TEXT,
    score INTEGER DEFAULT 0,
    execution_time FLOAT,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample problems
INSERT INTO problems (title, description, difficulty, input_format, output_format, sample_input, sample_output)
VALUES
    ('Sum of Two Numbers', 'Write a program that takes two numbers and returns their sum', 'easy', 'Two integers separated by space', 'Single integer', '5 3', '8'),
    ('Fibonacci Series', 'Generate Fibonacci series up to n terms', 'medium', 'Single integer n', 'Space-separated Fibonacci numbers', '5', '0 1 1 2 3'),
    ('Prime Number Check', 'Check if a number is prime', 'hard', 'Single integer', 'Yes or No', '7', 'Yes');

-- Insert test cases for problem 1 (Sum)
INSERT INTO test_cases (problem_id, input, expected_output) VALUES (1, '5 3', '8');
INSERT INTO test_cases (problem_id, input, expected_output) VALUES (1, '10 20', '30');
INSERT INTO test_cases (problem_id, input, expected_output) VALUES (1, '-5 5', '0');

-- Insert test cases for problem 2 (Fibonacci)
INSERT INTO test_cases (problem_id, input, expected_output) VALUES (2, '5', '0 1 1 2 3');
INSERT INTO test_cases (problem_id, input, expected_output) VALUES (2, '3', '0 1 1');

-- Insert test cases for problem 3 (Prime)
INSERT INTO test_cases (problem_id, input, expected_output) VALUES (3, '7', 'Yes');
INSERT INTO test_cases (problem_id, input, expected_output) VALUES (3, '4', 'No');
INSERT INTO test_cases (problem_id, input, expected_output) VALUES (3, '1', 'No');
