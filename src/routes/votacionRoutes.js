const express = require("express");
const router = express.Router();

// Ajusta esta ruta si tu controlador tiene otro nombre o ubicación
const votacionController = require("../controllers/votacionController");

// Rutas base del sistema de votación (ejemplo)
router.get("/", (req, res) => {
  res.json({ ok: true, mensaje: "Ruta de votación operativa" });
});

// Descomenta o ajusta según las funciones que tengas exportadas en votacionController.js:
// router.get("/candidatos", votacionController.obtenerCandidatos);
// router.post("/votar", votacionController.registrarVoto);
// router.get("/resultados", votacionController.obtenerResultados);

module.exports = router;