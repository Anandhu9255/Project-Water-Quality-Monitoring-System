const Alert = require('../models/Alert');

const THRESHOLDS = {
  ph: { min: 6.5, max: 8.5 },
  turbidity: { max: 5 },
  temperature: { min: 0, max: 50 },
  dissolvedOxygen: { min: 4 },
  tds: { max: 500 }
};

const checkAlerts = async (sensorData) => {
  const alerts = [];
  
  // Check pH
  if (sensorData.ph < THRESHOLDS.ph.min || sensorData.ph > THRESHOLDS.ph.max) {
    alerts.push({
      deviceId: sensorData.deviceId,
      type: 'ph',
      severity: sensorData.ph < 6 || sensorData.ph > 9 ? 'critical' : 'high',
      message: `pH level ${sensorData.ph} is outside safe range (${THRESHOLDS.ph.min}-${THRESHOLDS.ph.max})`,
      value: sensorData.ph,
      threshold: sensorData.ph < THRESHOLDS.ph.min ? THRESHOLDS.ph.min : THRESHOLDS.ph.max
    });
  }
  
  // Check turbidity
  if (sensorData.turbidity > THRESHOLDS.turbidity.max) {
    alerts.push({
      deviceId: sensorData.deviceId,
      type: 'turbidity',
      severity: sensorData.turbidity > 10 ? 'critical' : 'high',
      message: `Turbidity ${sensorData.turbidity} NTU exceeds safe limit (${THRESHOLDS.turbidity.max} NTU)`,
      value: sensorData.turbidity,
      threshold: THRESHOLDS.turbidity.max
    });
  }
  
  // Check temperature
  if (sensorData.temperature < THRESHOLDS.temperature.min || 
      sensorData.temperature > THRESHOLDS.temperature.max) {
    alerts.push({
      deviceId: sensorData.deviceId,
      type: 'temperature',
      severity: sensorData.temperature < -5 || sensorData.temperature > 60 ? 'critical' : 'medium',
      message: `Temperature ${sensorData.temperature}°C is outside safe range (${THRESHOLDS.temperature.min}-${THRESHOLDS.temperature.max}°C)`,
      value: sensorData.temperature,
      threshold: sensorData.temperature < THRESHOLDS.temperature.min ? 
        THRESHOLDS.temperature.min : THRESHOLDS.temperature.max
    });
  }
  
  // Save alerts to database
  for (const alertData of alerts) {
    const alert = new Alert(alertData);
    await alert.save();
  }
  
  return alerts;
};

module.exports = { checkAlerts, THRESHOLDS };
