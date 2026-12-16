import ServiceRepository from "../repository/service.repository.js";
import mongoose from "mongoose";
import { ServiceModels } from "./models/service.models.js";

export class ServiceMongoDao extends ServiceRepository {
    validateId(id) {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw this.handleError('El ID recibido no es válido', 400);
        }
    }


    async getServices(filters = {}) {
        const filterDb = {};
        if (filters.category && filters.category !== '') {
            filterDb.category = filters.category;
        }
        if (filters.available !== undefined && filters.available !== '') {
            filterDb.available = filters.available === 'true' || filters.available === true;
        }

        const skip = (filters.page - 1) * filters.limit

        const sortByPrice = {
            price: filters.asc ? 1 : -1
        }
        console.log(sortByPrice)

        console.log('DEBUG MONGO:', { filters, filterDb, skip, limit: filters.limit });

        return await ServiceModels.find(filterDb).skip(skip).limit(filters.limit).sort(sortByPrice).lean();
    }

    async getServiceById(id) {
        this.validateId(id);
        return await ServiceModels.findById(id).lean();
    }

    async deleteService(id) {
        this.validateId(id);
        return await ServiceModels.findByIdAndDelete(id);
    }

    async updateService(id, service) {
        this.validateId(id);
        return await ServiceModels.findByIdAndUpdate(id, service, {
            new: true,
            runValidators: true,
        });
    }

    async addService(data) {
        return await ServiceModels.create(data);
    }
}
