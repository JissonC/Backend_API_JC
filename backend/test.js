import express from "express";
import cors from "cors";
import Evento from "./schemas/evento.js"; 
import { connectDB } from "./db.js";

const app = express();
const PORT = 3030;

app.use(cors());
app.use(express.json());

// Crear evento
app.post("/api/eventos", async (req, res) => {
  try {
    const { nombre, descripcion, cantidad, fecha, tipo, adjunto } = req.body;

    if (!nombre || !cantidad || !fecha || !tipo) {
      return res.status(400).json({ error: "Campos obligatorios faltantes" });
    }

    const nuevoEvento = new Evento({
      nombre,
      descripcion,
      cantidad,
      fecha,
      tipo,
      adjunto,
    });

    const saved = await nuevoEvento.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: "Error al guardar el evento", details: err.message });
  }
});

// Listar con paginación y filtros
app.get("/api/eventos", async (req, res) => {
  try {
    const { page = 1, limit = 5, tipo, sortBy = "fecha" } = req.query;

    const filter = tipo ? { tipo } : {};
    const eventos = await Evento.find(filter)
      .sort({ [sortBy]: 1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Evento.countDocuments(filter);

    res.json({
      eventos,
      total,
      page: Number(page),
      limit: Number(limit),
    });
  } catch (err) {
    res.status(500).json({ error: "Error al listar eventos", details: err.message });
  }
});

// Obtener por ID
app.get("/api/eventos/:id", async (req, res) => {
  try {
    const evento = await Evento.findById(req.params.id);
    if (!evento) return res.status(404).json({ error: "Evento no encontrado" });
    res.json(evento);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener evento", details: err.message });
  }
});

// Actualizar
app.put("/api/eventos/:id", async (req, res) => {
  try {
    const actualizado = await Evento.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!actualizado) return res.status(404).json({ error: "Evento no encontrado" });
    res.json(actualizado);
  } catch (err) {
    res.status(500).json({ error: "Error al actualizar evento", details: err.message });
  }
});

// Eliminar
app.delete("/api/eventos/:id", async (req, res) => {
  try {
    const eliminado = await Evento.findByIdAndDelete(req.params.id);
    if (!eliminado) return res.status(404).json({ error: "Evento no encontrado" });
    res.json(eliminado);
  } catch (err) {
    res.status(500).json({ error: "Error al eliminar evento", details: err.message });
  }
});

app.use(cors());
app.use(express.json());

connectDB().then(() => {
  app.listen(PORT, () => console.log(`✅ Servidor escuchando en http://localhost:${PORT}`));
});