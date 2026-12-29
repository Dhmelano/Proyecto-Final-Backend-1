export default class BookingController {
    constructor(bookingService) {
        this.bookingService = bookingService;
    }

    async getAll(req, res) {
        try {
            const bookings = await this.bookingService.getBookings(req.query.date);
            return res.status(200).json({ status: 'success', payload: bookings });
        } catch (error) {
            return res.status(error.statusCode || 500).json({ status: 'error', message: error.message });
        }
    }


    async getById(req, res) {
        try {
            const booking = await this.bookingService.getBookingById(req.params.id);
            return res.status(200).json({ status: 'success', payload: booking });
        } catch (error) {
            return res.status(error.statusCode || 500).json({ status: 'error', message: error.message });
        }
    }

    async createBooking(req, res) {
        try {
            const booking = await this.bookingService.createBooking(req.body);
            return res.status(201).json({ status: 'success', payload: booking });
        } catch (error) {
            return res.status(error.statusCode || 500).json({ status: 'error', message: error.message });
        }
    }

    async postServiceToBooking(req, res) {
        try {
            const { bid, sid } = req.params;
            const updated = await this.bookingService.addServiceToBooking(bid, sid);
            return res.status(200).json({ status: 'success', payload: updated });
        } catch (error) {
            return res.status(error.statusCode || 500).json({ status: 'error', message: error.message });
        }
    }

    async putServiceQuantity(req, res) {
        try {
            const { bid, sid } = req.params;
            const updated = await this.bookingService.updateServiceQuantity(bid, sid, req.body.quantity);
            return res.status(200).json({ status: 'success', payload: updated });
        } catch (error) {
            return res.status(error.statusCode || 500).json({ status: 'error', message: error.message });
        }
    }

    async deleteServiceFromBooking(req, res) {
        try {
            const { bid, sid } = req.params;
            const updated = await this.bookingService.removeServiceFromBooking(bid, sid);
            return res.status(200).json({ status: 'success', payload: updated });
        } catch (error) {
            return res.status(error.statusCode || 500).json({ status: 'error', message: error.message });
        }
    }
}


