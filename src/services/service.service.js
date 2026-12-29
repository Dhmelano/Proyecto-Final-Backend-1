import { CustomError } from '../utils/CustomError.js';

import * as z from 'zod';


export default class ServiceService {
    constructor(serviceRepository) {
        this.serviceRepository = serviceRepository;
    }


    async getServices(filters = {}) {
        try {
            return await this.serviceRepository.getServices(filters);
        } catch (error) {
            console.error('Error getting services:', error);
            if (error.code === 'ENOENT') {
                return [];
            }
            throw new CustomError(error.message || 'Error al obtener los servicios', error.statusCode || 500);
        }
    }

    async getServiceById(id) {
        if (!id || String(id).trim() === '') {
            throw new CustomError('El ID del servicio es requerido', 400);
        }

        const service = await this.serviceRepository.getServiceById(id);
        if (!service) {
            throw new CustomError(`Servicio con ID ${id} no encontrado`, 404);
        }
        return service;
    }

    async addService(serviceData) {
        const { name, description, duration, price, category, available } = serviceData || {};

        if (!name || !description || duration === undefined || price === undefined || !category) { // available === undefined  o available === true
            throw new CustomError(
                'Todos los campos son obligatorios (name, description, duration, price, category, available)',
                400
            );
        }

        if (isNaN(Number(duration)) || isNaN(Number(price))) {
            throw new CustomError('Duración y precio deben ser valores numéricos', 400);
        }

        const formattedService = {
            name: String(name).trim(),
            description: String(description).trim(),
            duration: Number(duration),
            price: Number(price),
            category: String(category).trim(),
            available: available === undefined ? true : (available === true || available === 'true'),

        };

        return await this.serviceRepository.addService(formattedService);
    }


    async updateService(id, updatedData) {
        if (!id || String(id).trim() === '') {
            throw new CustomError('El ID del servicio es requerido', 400);
        }

        if (updatedData?.id !== undefined && String(updatedData.id) !== String(id)) {
            throw new CustomError('No está permitido modificar el ID de un servicio', 400);
        }

        const updated = await this.serviceRepository.updateService(id, updatedData);
        if (!updated) {
            throw new CustomError(`Servicio con ID ${id} no encontrado`, 404);
        }
        return updated;
    }

    async deleteService(id) {
        if (!id || String(id).trim() === '') {
            throw new CustomError('El ID del servicio es requerido', 400);
        }

        const deleted = await this.serviceRepository.deleteService(id);
        if (!deleted) {
            throw new CustomError(`Servicio con ID ${id} no encontrado`, 404);
        }
        return deleted;
    }
}

