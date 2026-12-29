import mongoose from "mongoose";


const bookingSchema = new mongoose.Schema({
    clientName: { type: String, required: true, trim: true },
    clientEmail: { type: String, required: true, trim: true, lowercase: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    status: { type: String, enum: ["pending", "confirmed", "cancelled"], default: "pending" },
    services: [
        {
            service: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Service", required: true
            },
            quantity: {
                type: Number,
                required: true,
                min: 1,
                default: 1
            }
        }
    ]
}, {
    timestamps: true
});

//prueba
bookingSchema.index(
    { date: 1, time: 1, "service.service": 1 },
    {
        unique: true,
        partialFilterExpression: {
            status: { $in: ['pending', 'confirmed'] },
            'services.0': { $exists: true }
        }
    }
)
//fin

export const BookingModels = mongoose.model("bookings", bookingSchema);

