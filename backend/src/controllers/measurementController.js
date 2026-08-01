const measurementService = require('../services/measurementService');

class MeasurementController {
  async getLatest(req, res, next) {
    try {
      const latest = await measurementService.getLatest();
      if (latest) {
        res.json({
          temperature: latest.temperature,
          humidity: latest.humidity,
          created_at: latest.created_at
        });
      } else {
        res.json({ temperature: 0, humidity: 0, created_at: null });
      }
    } catch (error) {
      error.publicMessage = 'Error al obtener la última medición';
      next(error);
    }
  }

  async getAll(req, res, next) {
    try {
      const limit = parseInt(req.query.limit) || 100;
      const measurements = await measurementService.getAll(limit);
      res.json(measurements);
    } catch (error) {
      error.publicMessage = 'Error al obtener el historial';
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const measurement = await measurementService.create(req.body);
      res.status(201).json(measurement);
    } catch (error) {
      error.publicMessage = 'Error al registrar la medición';
      next(error);
    }
  }
}

module.exports = new MeasurementController();