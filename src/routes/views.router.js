import { Router } from 'express';
import { ServiceMongoDao } from '../dao/serviceMongo.dao.js';
import { BookingMongoDao } from '../dao/bookingMongo.dao.js';
import ServiceService from '../services/service.service.js';
import BookingService from '../services/booking.service.js';
import ViewsController from '../controllers/views.controller.js';

const serviceMongoDao = new ServiceMongoDao();
const bookingMongoDao = new BookingMongoDao();

const serviceService = new ServiceService(serviceMongoDao);
const bookingService = new BookingService(bookingMongoDao, serviceMongoDao);

const viewsController = new ViewsController(serviceService, bookingService);

const router = Router();

router.get('/services', (req, res) => viewsController.servicesAll(req, res));
router.get('/availability', (req, res) => viewsController.servicesAvailable(req, res));
router.get('/services/:id', (req, res) => viewsController.serviceDetail(req, res));
router.get('/create-services', (req, res) => viewsController.createService(req, res));
router.get('/bookings', (req, res) => viewsController.bookingsAll(req, res));

export default router;


