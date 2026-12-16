import mongoose from "mongoose";
import { config } from "./env.config.js";


export const connectDB = async ()=>{
    try {
        await mongoose.connect(config.MONGO_DB_URI);
        console.log("mongoDB conectado exitosamente");
    } catch(error){
        console.log("error al conectar con la base de datos ", error.message);
        process.exit(1)
    }
}

