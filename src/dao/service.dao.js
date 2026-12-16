import path from 'path';
import { fileURLToPath } from 'url';
import { readFile, writeFile } from '../utils/Utils.js';
import ServiceRepository from '../repository/ServiceRepository.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_PATH = path.resolve(__dirname, '../data/service.json');

export default class ServiceDAO extends ServiceRepository {
    constructor(filePath = DEFAULT_PATH) {
        super();
        this.path = filePath;
    }

    async getServices() {
        return await readFile(this.path);
    }

    async getServiceById(id) {
        const services = await this.getServices();
        return services.find((s) => String(s.id) === String(id)) || null;
    }

    async addService(serviceData) {
        const services = await this.getServices();
        const maxId = services.reduce((max, s) => {
            const numId = Number(s.id);
            return !isNaN(numId) && numId > max ? numId : max;
        }, 0);

        const newService = { id: String(maxId + 1), ...serviceData };
        services.push(newService);
        await writeFile(this.path, services);
        return newService;
    }

    async updateService(id, updatedData) {
        const services = await this.getServices();
        const index = services.findIndex((s) => String(s.id) === String(id));
        if (index === -1) return null;

        services[index] = {
            ...services[index],
            ...updatedData,
            id: services[index].id,
        };

        await writeFile(this.path, services);
        return services[index];
    }

    async deleteService(id) {
        const services = await this.getServices();
        const index = services.findIndex((s) => String(s.id) === String(id));
        if (index === -1) return null;

        const [deleted] = services.splice(index, 1);
        await writeFile(this.path, services);
        return deleted;
    }
}


