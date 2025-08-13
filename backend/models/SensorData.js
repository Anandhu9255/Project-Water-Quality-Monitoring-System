const mongoose = require('mongoose');

const sensorDataSchema = new mongoose.Schema({
  deviceId: {
    type: String,
    required: true,
    index: true
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  },
  ph: {
    type: Number,
    required: true,
    min: 0,
    max: 14
  },
  turbidity: {
    type: Number,
    required: true,
    min: 0
  },
  temperature: {
    type: Number,
    required: true
  },
  dissolvedOxygen: {
    type: Number,
    min: 0
  },
  tds: {
    type: Number,
    min: 0
  },
  location: {
    latitude: Number,
    longitude: Number,
    name: String
  },
  batteryLevel: {
    type: Number,
    min: 0,
    max: 100
  }
});

// Index for efficient querying
sensorDataSchema.index({ deviceId: 1, timestamp: -1 });

const SensorData = mongoose.model('SensorData', sensorDataSchema);

module.exports = SensorData;
