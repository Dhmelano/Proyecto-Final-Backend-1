import { Router } from 'express';
import { BookingMongoDao } from '../dao/bookingMongo.dao.js';
import { ServiceMongoDao } from '../dao/serviceMongo.dao.js';
import BookingService from '../services/booking.service.js';
import BookingController from '../controllers/booking.controller.js';
import {validate,CreateBookingSchema,BookingServiceParamsSchema,UpdateBookingServiceSchema,ServiceByIdSchema} from '../middlewares/validate.middlewares.js';


const bookingMongoDao = new BookingMongoDao();
const serviceMongoDao = new ServiceMongoDao();

const bookingService = new BookingService(bookingMongoDao, serviceMongoDao);
const bookingController = new BookingController(bookingService);

const router = Router();

router.get('/', (req, res) => bookingController.getAll(req, res));

//router.get('/:id', (req, res) => bookingController.getById(req, res));
router.get('/:id', validate(ServiceByIdSchema, 'params'), (req, res) => bookingController.getById(req, res));

router.post('/', validate(CreateBookingSchema, 'body'), (req, res) => bookingController.createBooking(req, res));

router.post('/:bid/services/:sid',validate(BookingServiceParamsSchema, 'params'),(req, res) => bookingController.postServiceToBooking(req, res));

router.put('/:bid/services/:sid', validate(BookingServiceParamsSchema, 'params'), validate(UpdateBookingServiceSchema, 'body'), (req, res) => bookingController.putServiceQuantity(req, res));

router.delete('/:bid/services/:sid', validate(BookingServiceParamsSchema, 'params'), (req, res) => bookingController.deleteServiceFromBooking(req, res));

export default router;

