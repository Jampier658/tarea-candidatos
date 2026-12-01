const express = require('express');
const path = require('path');
const votacionRoutes = require('./routes/votacionRoutes');

const app = express();

// Permite leer datos JSON enviados desde los formularios HTML
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Sirve index.html, procesos.html, trabajadores.html, sufragios.html, css y js desde /public
app.use(express.static(path.join(__dirname, '..', 'public')));

// Rutas de la API
app.use('/api/votacion', votacionRoutes);

// Manejo simple de errores
app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message || 'Error interno del servidor' });
});

module.exports = app;