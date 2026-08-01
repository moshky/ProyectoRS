const express = require('express');
const cors = require('cors');
const measurementRoutes = require('./routes/measurementRoutes');
const exportRoutes = require('./routes/exportRoutes');
const notFound = require('./middlewares/notFound');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Middlewares globales
app.use(cors());
app.use(express.json());

// Rutas de la API
app.use('/api/measurements', measurementRoutes);
app.use('/api/measurements/export', exportRoutes); // Ruta para el Excel

// Ruta de prueba
app.get('/api/test', (req, res) => {
  res.json({ mensaje: 'API Domótica funcionando correctamente' });
});

// Manejo centralizado de errores (deben ir después de las rutas)
app.use(notFound);
app.use(errorHandler);

module.exports = app;