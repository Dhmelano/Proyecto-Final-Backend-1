import { CustomError } from '../utils/CustomError.js';

export default class BookingService {
    constructor(bookingRepository, serviceRepository) {
        this.bookingRepository = bookingRepository;
        this.serviceRepository = serviceRepository;
    }


    async getBookings(date) {
        if (date) {
            return await this.bookingRepository.availableByDate(date);
        }
        return await this.bookingRepository.getBookings();
    }


    async getBookingById(id) {
        const booking = await this.bookingRepository.getBookingById(id);
        if (!booking) {
            throw new CustomError(`Reserva con ID ${id} no encontrada`, 404);
        }
        return booking;
    }

    async createBooking(bookingData) {
        const { clientName, clientEmail, date, time, status = 'pending', services = [] } = bookingData;

        if (!clientName || !clientEmail || !date || !time) {
            throw new CustomError('Faltan campos obligatorios (clientName, clientEmail, date, time)', 400);
        }

        if (!Array.isArray(services)) {
            throw new CustomError('El campo services debe ser un arreglo', 400);
        }
        //prueba
        //await this.bookingRepository.availableByDate(date);
        //fin

        //provando la validacion de reserva

        const conflict = await this.bookingRepository.findConflict(date, time, services)
        if (conflict) {
            throw new CustomError('Ya existe una reserva para este servicio en la misma fecha y hora', 409)
        }


        //fin



        const newBooking = {
            clientName: String(clientName).trim(),
            clientEmail: String(clientEmail).trim(),
            date: String(date).trim(),
            time: String(time).trim(),
            status: String(status).trim(),
            services
        };

        return await this.bookingRepository.addBooking(newBooking);
    }

    async addServiceToBooking(bookingId, serviceId) {
        const service = await this.serviceRepository.getServiceById(serviceId);
        if (!service) {
            throw new CustomError(`Servicio con ID ${serviceId} no encontrado`, 404);
        }
        if (!service.available) {
            throw new CustomError(`El servicio "${service.name}" no está disponible`, 400);
        }

        const booking = await this.bookingRepository.getBookingById(bookingId);
        if (!booking) {
            throw new CustomError(`Reserva con ID ${bookingId} no encontrada`, 404);
        }

        //probando 
        

        const conflict = await this.bookingRepository.findConflict(booking.date, booking.time, [{ service: serviceId }]);
        if (conflict && String(conflict._id) !== String(bookingId)) {
            throw new CustomError('Ya existe una reserva para este servicio en la misma fecha y hora', 409);
        }



        //fin

        if (!Array.isArray(booking.services)) {
            booking.services = [];
        }


        const existingIndex = booking.services.findIndex(
            (item) => String(item.service?._id || item.service) === String(serviceId)
        );

        if (existingIndex !== -1) {
            booking.services[existingIndex].quantity += 1;
        } else {
            booking.services.push({ service: String(serviceId), quantity: 1 });
        }

        return await this.bookingRepository.updateBooking(bookingId, booking);
    }

    async updateServiceQuantity(bookingId, serviceId, quantity) {
        const booking = await this.bookingRepository.getBookingById(bookingId);
        if (!booking) {
            throw new CustomError(`Reserva con ID ${bookingId} no encontrada`, 404);
        }

        const existingIndex = booking.services.findIndex(
            (item) => String(item.service?._id || item.service) === String(serviceId)
        );
        if (existingIndex === -1) {
            throw new CustomError(`Servicio con ID ${serviceId} no encontrado en la reserva`, 404);
        }

        booking.services[existingIndex].quantity = quantity;
        return await this.bookingRepository.updateBooking(bookingId, booking);
    }

    async removeServiceFromBooking(bookingId, serviceId) {
        const booking = await this.bookingRepository.getBookingById(bookingId);
        if (!booking) {
            throw new CustomError(`Reserva con ID ${bookingId} no encontrada`, 404);
        }

        const initialLength = booking.services.length;
        booking.services = booking.services.filter(
            (item) => String(item.service?._id || item.service) !== String(serviceId)
        );

        if (booking.services.length === initialLength) {
            throw new CustomError(`Servicio con ID ${serviceId} no encontrado en la reserva`, 404);
        }

        return await this.bookingRepository.updateBooking(bookingId, booking);
    }
}
