import { execSync } from "child_process"
import fs from "fs"
import path from "path"


export const executeCode = async (pythonCode, input) => {
    try {
        const tempDir = '/tmp';
        const fileName = `solution_${Date.now()}.py`;
        const filePath = path.join(tempDir, fileName)

        fs.writeFileSync(filePath, pythonCode)

        const output = execSync(`python ${filePath}`, {
            input: input,
            timeout: 5000,
            encoding: 'utf-8',
            maxBuffer: 10 * 1024 * 1024
        });

        fs.unlinkSync(filePath);

        return output;

    } catch(error) {
        throw {        
            message: error.message,
            stderr: error.stderr ? error.stderr.toString() : 'Unknown error'
        };
    }
};