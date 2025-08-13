const express = require('express');
const router = express.Router();
const SensorData = require('../models/SensorData');
const Alert = require('../models/Alert');

// POST sensor data
router.post('/data', async (req, res) => {
  try {
    const sensorData = new SensorData(req.body);
    await sensorData.save();
    
    res.status(201).json({ 
      success: true, 
      message: 'Sensor data saved successfully',
      data: sensorData 
    });
  } catch (error) {
    res.status(400).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// GET latest sensor data
router.get('/latest/:deviceId', async (req, res) => {
  try {
    const { deviceId } = req.params;
    const latestData = await SensorData.findOne({ deviceId })
      .sort({ timestamp: -1 });
    
    if (!latestData) {
      return res.status(404).json({ 
        success: false, 
        error: 'No data found for this device' 
      });
    }
    
    res.json({ success: true, data: latestData });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// GET historical data
router.get('/historical/:deviceId', async (req, res) => {
  try {
    const { deviceId } = req.params;
    const { startDate, endDate, limit = 100 } = req.query;
    
    let query = { deviceId };
    
    if (startDate || endDate) {
      query.timestamp = {};
      if (startDate) query.timestamp.$gte = new Date(startDate);
      if (endDate) query.timestamp.$lte = new Date(endDate);
    }
    
    const historicalData = await SensorData.find(query)
      .sort({ timestamp: -1 })
      .limit(parseInt(limit));
    
    res.json({ 
      success: true, 
      count: historicalData.length,
      data: historicalData 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// GET aggregated data
router.get('/stats/:deviceId', async (req, res) => {
  try {
    const { deviceId } = req.params;
    const { period = '24h' } = req.query;
    
    let timeFilter = {};
    const now = new Date();
    
    switch (period) {
      case '1h':
        timeFilter = { $gte: new Date(now.getTime() - 60 * 60 * 1000) };
        break;
      case '24h':
        timeFilter = { $gte: new Date(now.getTime() - 24 * 60 * 60 * 1000) };
        break;
      case '7d':
        timeFilter = { $gte: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000) };
        break;
      case '30d':
        timeFilter = { $gte: new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000) };
        break;
    }
    
    const stats = await SensorData.aggregate([
      { 
        $match: { 
          deviceId, 
          timestamp: timeFilter 
        } 
      },
      {
        $group: {
          _id: null,
          avgPh: { $avg: '$ph' },
          minPh: { $min: '$ph' },
          maxPh: { $max: '$ph' },
          avgTurbidity: { $avg: '$turbidity' },
          minTurbidity: { $min: '$turbidity' },
          maxTurbidity: { $max: '$turbidity' },
          avgTemperature: { $avg: '$temperature' },
          minTemperature: { $min: '$temperature' },
          maxTemperature: { $max: '$temperature' },
          count: { $sum: 1 }
        }
      }
    ]);
    
    res.json({ 
      success: true, 
      data: stats[0] || {} 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

module.exports = router;
