import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  nombre: { type: String, required: true, trim: true, maxlength: 20 },
  descripcion: { type: String, maxlength: 100 },
  cantidad: { type: Number, required: true, min: 0.01 },
  fecha: { type: Date, required: true },
  tipo: { type: String, enum: ["ingreso", "egreso"], required: true },
  adjunto: { type: String, default: null }
}, {
  timestamps: true
});

export const Event = mongoose.model("Event", eventSchema);
