// server.js
import express from "express";
import cors from "cors";
import { randomUUID } from "crypto";

const app = express();
const PORT = 3030;

// Middleware
app.use(cors());
app.use(express.json());

// ---- Datos en memoria ----
let eventos = [];

// ---- Rutas CRUD ----

// Crear evento
app.post("/api/eventos", (req, res) => {
  const { nombre, descripcion, cantidad, fecha, tipo, adjunto } = req.body;

  if (!nombre || !cantidad || !fecha || !tipo) {
    return res.status(400).json({ error: "Campos obligatorios faltantes" });
  }

  const nuevoEvento = {
    id: randomUUID(),
    nombre,
    descripcion: descripcion ?? "",
    cantidad,
    fecha: new Date(fecha), 
    tipo,
    adjunto: adjunto ?? "",
  };

  eventos.push(nuevoEvento);
  res.status(201).json(nuevoEvento);
});

// Listar todos
app.get("/api/eventos", (req, res) => { 
  res.json(eventos);
});

// Obtener por ID
app.get("/api/eventos/:id", (req, res) => {
  const evento = eventos.find((e) => e.id === req.params.id);
  if (!evento) return res.status(404).json({ error: "Evento no encontrado" });
  res.json(evento);
});

// Actualizar
app.put("/api/eventos/:id", (req, res) => {
  const index = eventos.findIndex((e) => e.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Evento no encontrado" });

  const { nombre, descripcion, cantidad, fecha, tipo, adjunto } = req.body;

  eventos[index] = {
    ...eventos[index],
    nombre: nombre ?? eventos[index].nombre,
    descripcion: descripcion ?? eventos[index].descripcion,
    cantidad: cantidad ?? eventos[index].cantidad,
    fecha: fecha ? new Date(fecha) : eventos[index].fecha,
    tipo: tipo ?? eventos[index].tipo,
    adjunto: adjunto ?? eventos[index].adjunto,
  };

  res.json(eventos[index]);
});

// Eliminar
app.delete("/api/eventos/:id", (req, res) => {
  const index = eventos.findIndex((e) => e.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Evento no encontrado" });

  const eliminado = eventos.splice(index, 1);
  res.json(eliminado[0]);
});

// ---- Iniciar servidor ----
app.listen(PORT, () => {
  console.log(`✅ Servidor escuchando en http://localhost:${PORT}`);
});
