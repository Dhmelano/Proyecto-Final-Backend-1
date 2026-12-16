import fs from 'fs/promises';
import path from 'path';

export const readFile = async (filePath, encoding = 'utf-8') => {
    try {
        const data = await fs.readFile(filePath, encoding);
        return JSON.parse(data);
    } catch (error) {
        if (error.code === 'ENOENT') {
            await writeFile(filePath, [], encoding);
            return [];
        }
        throw error;
    }
};

export const writeFile = async (filePath, data, encoding = 'utf-8') => {
    try {
        await fs.mkdir(path.dirname(filePath), { recursive: true });
        await fs.writeFile(filePath, JSON.stringify(data, null, 2), encoding);
    } catch (error) {
        console.error(`Error al escribir en ${filePath}:`, error);
        throw error;
    }
};