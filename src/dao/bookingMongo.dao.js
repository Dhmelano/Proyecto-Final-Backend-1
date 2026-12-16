import mongoose from "mongoose";
import BookingRepository from "../repository/booking.repository.js";
import { BookingModels } from "./models/booking.models.js";

export class BookingMongoDao extends BookingRepository {
    
    validateId(id) {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw this.handleError("El ID de la reserva no es válido", 400);
        }
    }

    async getBookings() {
        return await BookingModels.find().lean();
    }

    async getBookingById(id) {
        this.validateId(id);
        return await BookingModels.findById(id).populate("services.service").lean();
    }

    async addBooking(bookingData) {
        return await BookingModels.create(bookingData);
    }

    async updateBooking(id, updateData) {
        this.validateId(id);
        return await BookingModels.findByIdAndUpdate(id, updateData, { new: true })
        .populate("services.service")
        .lean();
    }

}