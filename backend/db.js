import mongoose from "mongoose";

const MONGO_URL = "mongodb://127.0.0.1:27017/eventosdb"; 

export const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URL); 
    console.log("✅ Conectado a MongoDB");
  } catch (err) {
    console.error("❌ Error al conectar a MongoDB:", err);
    process.exit(1); 
  }
};
