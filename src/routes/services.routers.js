
import { Router } from 'express';
import { ServiceMongoDao } from '../dao/serviceMongo.dao.js';
import ServiceService from '../services/service.service.js';
import ServiceController from '../controllers/service.controller.js';
import {validate,ServiceSchema,UpdateServiceSchema,ServiceByIdSchema,ServiceQuerySchema} from '../middlewares/validate.middlewares.js';


const serviceMongoDAO = new ServiceMongoDao();
const serviceService = new ServiceService(serviceMongoDAO);
const serviceController = new ServiceController(serviceService);

const router = Router();

router.get('/', validate(ServiceQuerySchema, 'query'), (req, res) => serviceController.getAll(req, res));

router.get('/:id', (req, res) => serviceController.getById(req, res));

router.post('/', validate(ServiceSchema, 'body'), (req, res) => serviceController.createService(req, res));

router.put('/:id', validate(ServiceByIdSchema, 'params'), validate(UpdateServiceSchema, 'body'),(req, res) => serviceController.putUpDate(req, res));

router.delete('/:id', validate(ServiceByIdSchema, 'params'), (req, res) => serviceController.deletService(req, res));

export default router;

