import mongoose from "mongoose";
import BookingRepository from "../repository/booking.repository.js";
import { BookingModels } from "./models/booking.models.js";
import { CustomError } from "../utils/CustomError.js";

export class BookingMongoDao extends BookingRepository {

    validateId(id) {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            //throw this.handleError("El ID de la reserva no es válido", 400);
            throw new CustomError("El id de la reserva no es valido", 400)
        }
    }

    async getBookings() {
        // return await BookingModels.find().lean();
        return await BookingModels.find().populate("services.service").lean();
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


    //probando la validacion de reserva
    /*
    async findConflict(date, time, serviceId) {
        console.log("BUSCANDO CONFLICTO:", date, time)
        return BookingModels.findOne({
            date: date,
            time: time,
            'service.service': serviceId
        }).lean();
    }
    //fin
    */

    async findConflict(date, time, services) {
        if (!services || services.length === 0) return null;
        const ids = services.map(s => s.service);
        return await BookingModels.findOne({
            date: date,
            time: time,
            'services.service': { $in: ids },
            //active: true
        }).lean();
    }


    async availableByDate(date) {
        return await BookingModels.aggregate([
            { $match: { date: date, status: "pending" } },
            {$unwind: "$services"},
            { $group: { _id: "$services.service", totalBookings: { $sum: 1 } } },
            {$lookup: {from: "services",localField: "_id",foreignField: "_id",as: "service"}},
            {$project: {_id: 1,totalBookings: 1,serviceName: { $arrayElemAt: ["$service.name", 0] }}}
        ]);
    }


}