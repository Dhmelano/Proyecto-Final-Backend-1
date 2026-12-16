import path from 'path';
import { fileURLToPath } from 'url';
import { readFile, writeFile } from '../utils/Utils.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_PATH = path.resolve(__dirname, '../data/bookings.json');

export default class BookingDAO {
    constructor(filePath = DEFAULT_PATH) {
        this.path = filePath;
    }

    async readAll() {
        return await readFile(this.path);
    }

    async writeAll(data) {
        await writeFile(this.path, data);
    }
}