export default class BookingRepository {
    constructor(dao) {
        this.dao = dao;
    }

    //probando el tema de validar reservas
    
    async findConflict(date, time) {
        throw new Error('Not Implemented')
    }
    
    //fin

    async findAll() {
        return await this.dao.readAll();
    }

    async findById(id) {
        const bookings = await this.dao.readAll();
        return bookings.find((b) => String(b.id) === String(id)) || null;
    }

    async create(bookingData) {
        const bookings = await this.dao.readAll();
        const newId = bookings.length === 0 ? 1 : Math.max(...bookings.map(b => Number(b.id))) + 1;

        const newBooking = { id: String(newId), ...bookingData };
        bookings.push(newBooking);
        await this.dao.writeAll(bookings);
        return newBooking;
    }

    async update(id, updatedBooking) {
        const bookings = await this.dao.readAll();
        const index = bookings.findIndex((b) => String(b.id) === String(id));
        if (index === -1) return null;

        bookings[index] = updatedBooking;
        await this.dao.writeAll(bookings);
        return bookings[index];
    }

    //probando agregaciones
    async availableByDate (date){
        throw new Error ('Not implemented.')
    }
    //fin


}