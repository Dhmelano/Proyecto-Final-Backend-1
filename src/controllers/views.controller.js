export default class ViewsController {
    constructor(serviceService, bookingService) {
        this.serviceService = serviceService;
        this.bookingService = bookingService;
    }
    /*
        async servicesAll(req, res) {
            try {
                const { category, available } = req.query;
                const services = await this.serviceService.getServices({ category, available });
                return res.render('services', { services });
            } catch (error) {
                return res.status(error.statusCode || 500).render('services', { error: error.message });
            }
        }
    */
    async servicesAll(req, res) {
        try {
            const { category, available } = req.query;
            const result = await this.serviceService.getServices({ category, available });
            return res.render('services', { services: result.payload });
        } catch (error) {
            return res.status(error.statusCode || 500).render('services', { error: error.message });
        }
    }

    async serviceDetail(req, res) {
        try {
            const service = await this.serviceService.getServiceById(req.params.id);
            return res.render('service-detail', { service });
        } catch (error) {
            return res.status(error.statusCode || 404).render('service-detail', { error: error.message });
        }
    }

    createService(req, res) {
        return res.render('create-service');
    }

    async bookingsAll(req, res) {
        try {
            const bookings = await this.bookingService.getBookings();
            return res.render('bookings', { bookings });
        } catch (error) {
            return res.status(error.statusCode || 500).render('bookings', { error: error.message });
        }
    }

    async servicesAvailable(req, res) {
        try {
            const { payload: services } = await this.serviceService.getServices({ available: true });
            return res.render('services', { services });
        } catch (error) {
            return res.status(error.statusCode || 500).render('services', { error: error.message });
        }
    }

}
