const express = require('express');
const router = express.Router();
const Alert = require('../models/Alert');

// GET active alerts
router.get('/active/:deviceId', async (req, res) => {
  try {
    const { deviceId } = req.params;
    const activeAlerts = await Alert.find({ 
      deviceId, 
      resolved: false 
    }).sort({ timestamp: -1 });
    
    res.json({ 
      success: true, 
      count: activeAlerts.length,
      data: activeAlerts 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// GET all alerts
router.get('/:deviceId', async (req, res) => {
  try {
    const { deviceId } = req.params;
    const { limit = 50 } = req.query;
    
    const alerts = await Alert.find({ deviceId })
      .sort({ timestamp: -1 })
      .limit(parseInt(limit));
    
    res.json({ 
      success: true, 
      count: alerts.length,
      data: alerts 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// POST resolve alert
router.patch('/:alertId/resolve', async (req, res) => {
  try {
    const { alertId } = req.params;
    
    const alert = await Alert.findByIdAndUpdate(
      alertId,
      { 
        resolved: true, 
        resolvedAt: new Date() 
      },
      { new: true }
    );
    
    if (!alert) {
      return res.status(404).json({ 
        success: false, 
        error: 'Alert not found' 
      });
    }
    
    res.json({ 
      success: true, 
      message: 'Alert resolved successfully',
      data: alert 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

module.exports = router;
