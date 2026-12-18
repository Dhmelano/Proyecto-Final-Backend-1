export default class ServiceController {
    constructor(serviceService) {
        this.serviceService = serviceService;
    }


    async getAll(req, res) {
        try {
            const { category, available, page = 1, limit = 10, sortBy = 'price', order = 'asc' } = req.query;
            const filters = {
                category,
                available,
                page,
                limit,
                sortBy,
                order
            };
            const result = await this.serviceService.getServices(filters);
            return res.status(200).json({ status: 'success', ...result });
        } catch (error) {
            return res.status(error.statusCode || 500).json({ status: 'error', message: error.message });
        }
    }
    /*
        async servicesAll(req, res) {
            try {
                const { category, available } = req.query;
                const { payload: services } = await this.serviceService.getServices({ category, available });
                return res.render('services', { services });
            } catch (error) {
                return res.status(error.statusCode || 500).render('services', { error: error.message });
            }
        }
    */

    async getById(req, res) {
        try {
            const service = await this.serviceService.getServiceById(req.params.id);
            return res.status(200).json({ status: 'success', payload: service });
        } catch (error) {
            return res.status(error.statusCode || 500).json({ status: 'error', message: error.message });
        }
    }

    async createService(req, res) {
        try {
            console.log('BODY RECIBIDO:', req.body);
            const service = await this.serviceService.addService(req.body);
            req.app.get('io')?.emit('servicesUpdated', service);
            return res.status(201).json({ status: 'success', payload: service });
        } catch (error) {
            return res.status(error.statusCode || 500).json({ status: 'error', message: error.message });
        }
    }

    async putUpDate(req, res) {
        try {
            const service = await this.serviceService.updateService(req.params.id, req.body);
            req.app.get('io')?.emit('servicesUpdated', service);
            return res.status(200).json({ status: 'success', payload: service });
        } catch (error) {
            return res.status(error.statusCode || 500).json({ status: 'error', message: error.message });
        }
    }

    async deletService(req, res) {
        try {
            const deleted = await this.serviceService.deleteService(req.params.id);
            req.app.get('io')?.emit('servicesUpdated', { _id: req.params.id, deleted: true });

            return res.status(200).json({ status: 'success', payload: deleted });
        } catch (error) {
            return res.status(error.statusCode || 500).json({ status: 'error', message: error.message });
        }
    }
}