import ServiceRepository from "../repository/service.repository.js";
import mongoose from "mongoose";
import { ServiceModels } from "./models/service.models.js";
import { BookingModels } from "./models/booking.models.js";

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

        const skip = ((Number(filters.page) || 1) - 1) * (Number(filters.limit) || 10);

        const sortByPrice = {
            [filters.sortBy || 'price']: filters.order === 'desc' ? -1 : 1
        };
        /*
                return {
                    payload: await ServiceModels.find(filterDb).skip(skip).limit(Number(filters.limit) || 10).sort(sortByPrice).lean(),
                    total: await ServiceModels.countDocuments(filterDb),
                    page: Number(filters.page) || 1,
                    limit: Number(filters.limit) || 10,
                    totalPages: Math.ceil((await ServiceModels.countDocuments(filterDb)) / (Number(filters.limit) || 10)) || 1
                };
        */
        return {
            payload: await ServiceModels.find(filterDb).skip(skip).limit(Number(filters.limit) || 10).sort(sortByPrice).lean(),
            total: await ServiceModels.countDocuments(filterDb),
            page: Number(filters.page) || 1,
            limit: Number(filters.limit) || 10,
            totalPages: Math.ceil((await ServiceModels.countDocuments(filterDb)) / (Number(filters.limit) || 10)) || 1,
            hasPrevPage: (Number(filters.page) || 1) > 1,
            hasNextPage: (Number(filters.page) || 1) < (Math.ceil((await ServiceModels.countDocuments(filterDb)) / (Number(filters.limit) || 10)) || 1)
        };
    }

    async getServiceById(id) {
        this.validateId(id);
        return await ServiceModels.findById(id).lean();
    }
/*
    async deleteService(id) {
        this.validateId(id);
        return await ServiceModels.findByIdAndDelete(id);
    }
*/
    async deleteService(id) {
        this.validateId(id);
        const deleted = await ServiceModels.findByIdAndDelete(id);
        if (deleted) {
            await BookingModels.updateMany( {}, { $pull: { services: { service: { $in: [id, new mongoose.Types.ObjectId(id), null] } } } } )
        }
        return deleted;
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
