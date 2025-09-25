import { Router } from "express";
import { Event } from "../models/Event.js";
import mongoose from "mongoose";

const router = Router();

// POST /api/eventos -> Crear
router.post("/", async (req, res) => {
  try {
    const nuevo = new Event(req.body);
    const saved = await nuevo.save();
    res.status(201).json({ code: "OK", message: "Evento creado", data: saved });
  } catch (err) {
    res.status(400).json({ code: "VAL", message: err.message });
  }
});

// GET /api/eventos -> Listar con paginación y filtros
router.get("/", async (req, res) => {
  try {
    const { page = 1, limit = 5, tipo, sortBy = "fecha" } = req.query;

    const filter = tipo ? { tipo } : {};
    const eventos = await Event.find(filter)
      .sort({ [sortBy]: 1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Event.countDocuments(filter);

    res.json({
      code: "OK",
      data: { eventos, total, page: Number(page), limit: Number(limit) }
    });
  } catch (err) {
    res.status(500).json({ code: "ER", message: "Error al obtener eventos" });
  }
});

// GET /api/eventos/:id -> Obtener por ID
router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ code: "VAL", message: "ID inválido" });
    }
    const evento = await Event.findById(req.params.id);
    if (!evento) return res.status(404).json({ code: "NF", message: "No encontrado" });
    res.json({ code: "OK", data: evento });
  } catch (err) {
    res.status(500).json({ code: "ER", message: "Error al buscar evento" });
  }
});

// PUT /api/eventos/:id -> Actualizar
router.put("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ code: "VAL", message: "ID inválido" });
    }
    const updated = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ code: "NF", message: "No encontrado" });
    res.json({ code: "OK", message: "Evento actualizado", data: updated });
  } catch (err) {
    res.status(500).json({ code: "ER", message: "Error al actualizar" });
  }
});

// DELETE /api/eventos/:id -> Eliminar (físico)
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ code: "VAL", message: "ID inválido" });
    }
    const deleted = await Event.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ code: "NF", message: "No encontrado" });
    res.json({ code: "OK", message: "Evento eliminado", data: deleted });
  } catch (err) {
    res.status(500).json({ code: "ER", message: "Error al eliminar" });
  }
});

export default router;
