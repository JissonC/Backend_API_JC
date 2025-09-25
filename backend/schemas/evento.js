import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  nombre: { type: String, required: true, trim: true },
  descripcion: { type: String, required: false, trim: true },
  cantidad: { type: Number, required: true },
  fecha: { type: Date, required: true },
  tipo: { type: String, enum: ['ingreso', 'egreso'], required: true },
  adjunto: { type: String, required: false, default: null },
}, { timestamps: true });


const Event = mongoose.model("Event", eventSchema, "eventos");

// Funciones CRUD
export const saveEvent = async (eventData) => {
  const newEvent = new Event(eventData);
  return await newEvent.save();
};

export const getAllEvents = async () => {
  return await Event.find();
};

export const getEventById = async (id) => {
  return await Event.findById(id);
};

export const updateEvent = async (id, eventData) => {
  return await Event.findByIdAndUpdate(id, eventData, { new: true });
};

export const deleteEvent = async (id) => {
  return await Event.findByIdAndDelete(id);
};

export default Event;
