import * as z from 'zod';

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

const categories = ["Barberia","Spa y Masajes","Estética","Manicuría"]

const ServiceSchema = z.object({
    name: z.string().trim().min(1),
    description: z.string().trim().min(1),
    duration: z.number().positive(),
    price: z.number().min(0),
    category: z.enum(categories),
    available: z.boolean().optional()
});

export const ServiceByIdSchema = z.object({
    id: z.string().regex(objectIdRegex, 'ID inválido')
});

export const UpdateServiceSchema = ServiceSchema.partial()
    .strict()
    .refine((data) => Object.keys(data).length > 0, {
        message: 'Error al actualizar'
    });


export const ServiceQuerySchema = z.object({
    category: z.enum(categories, { message: 'Categoría de filtro inválida' }).optional(),
    available: z.enum(['true', 'false']).transform((val) => val === 'true').optional(),
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
    sortBy: z.enum(['price', 'duration']).default('price'),
    order: z.enum(['asc', 'desc']).default('asc')
});


export const CreateBookingSchema = z.object({
    clientName: z.string().trim().min(1, 'El nombre es obligatorio'),
    clientEmail: z.string().trim().email('El correo electrónico no es válido'),
    date: z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/, 'La fecha debe tener formato YYYY-MM-DD'),
    time: z.string().trim().regex(/^\d{2}:\d{2}$/, 'La hora debe tener formato HH:mm'),
    services: z.array(
        z.object({
            service: z.string().regex(objectIdRegex, 'ID de servicio inválido'),
            quantity: z.number().int().min(1).default(1)
        })
    ).optional().default([])
});
export const BookingServiceParamsSchema = z.object({
    bid: z.string().regex(objectIdRegex, 'El ID de la reserva no es válido'),
    sid: z.string().regex(objectIdRegex, 'El ID del servicio no es válido')
});

export const UpdateBookingServiceSchema = z.object({
    quantity: z.number().int().min(1, 'La cantidad debe ser al menos 1')
});

export const validate = (schema, source = 'body') => (req, res, next) => {
    const result = schema.safeParse(req[source]);

    if (!result.success) {
        const message = result.error.issues
            .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
            .join(', ');
        return res.status(400).json({ status: 'error', message });
    }

    if (source === 'query') {
        Object.assign(req.query, result.data);
    } else {
        req[source] = result.data;
    }

    next();
};


export { ServiceSchema };
export default ServiceSchema;
