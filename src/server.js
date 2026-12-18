import { config } from './config/env.config.js';

import app from './app.js';
import { connectDB } from "./config/database.config.js";
import {Server} from 'socket.io';

const port = config.PORT;

const startServer = async () => {
    await connectDB();
    const httpServer = app.listen(port, () => {
        console.log(`Server started on port ${port}, Bienvenidos a ${config.APP_NAME}`);
    });
  
    const io = new Server (httpServer);
    app.set('io', io);

    io.on("connection", (socket)=>{
        console.log(`user connected: ${socket.id}`)
        socket.on("disconnect",()=>{
            console.log(`user disconnected: ${socket.id}`)
        })
        socket.on ('servicesUpdated', (service)=>{
           
            io.emit('servicesUpdated',service);
        })
    })
};

startServer();


