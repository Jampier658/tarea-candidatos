const express = require('express');
const router = express.Router();
const votacionController = require('../controllers/votacionController');

router.post('/trabajadores', votacionController.crearTrabajador);
router.get('/candidatos', votacionController.obtenerCandidatos);
router.get('/sufragios', votacionController.obtenerSufragios);
router.post('/sufragios', votacionController.registrarSufragio);

module.exports = router;