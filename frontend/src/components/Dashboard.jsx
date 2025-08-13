import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SensorCard from './SensorCard';
import ChartComponent from './ChartComponent';
import AlertPanel from './AlertPanel';
import './Dashboard.css';

const API_BASE_URL = 'http://localhost:5000/api';

const Dashboard = () => {
  const [sensorData, setSensorData] = useState(null);
  const [historicalData, setHistoricalData] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deviceId] = useState('device-001');

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, [deviceId]);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      const [latest, historical, alertsData] = await Promise.all([
        axios.get(`${API_BASE_URL}/sensors/latest/${deviceId}`),
        axios.get(`${API_BASE_URL}/sensors/historical/${deviceId}?limit=50`),
        axios.get(`${API_BASE_URL}/alerts/active/${deviceId}`)
      ]);

      setSensorData(latest.data.data);
      setHistoricalData(historical.data.data.reverse());
      setAlerts(alertsData.data.data);
      
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getQualityStatus = (ph, turbidity, temperature) => {
    if (ph < 6.5 || ph > 8.5) return { status: 'warning', color: '#FF9800' };
    if (turbidity > 5) return { status: 'warning', color: '#FF9800' };
    if (temperature < 0 || temperature > 50) return { status: 'warning', color: '#FF9800' };
    return { status: 'good', color: '#4CAF50' };
  };

  if (loading) {
    return (
      <div className="dashboard loading">
        <div className="spinner"></div>
        <p>Loading water quality data...</p>
      </div>
    );
  }

  const qualityStatus = sensorData ? 
    getQualityStatus(sensorData.ph, sensorData.turbidity, sensorData.temperature) : 
    { status: 'unknown', color: '#9E9E9E' };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Water Quality Monitoring Dashboard</h1>
        <p>Device ID: {deviceId}</p>
      </header>

      <div className="dashboard-content">
        <div className="main-panel">
          <div className="status-banner" style={{ backgroundColor: qualityStatus.color }}>
            <h2>Overall Water Quality: {qualityStatus.status.toUpperCase()}</h2>
          </div>

          <div className="sensor-grid">
            {sensorData && (
              <>
                <SensorCard
                  title="pH Level"
                  value={sensorData.ph}
                  unit=""
                  status={sensorData.ph < 6.5 || sensorData.ph > 8.5 ? 'warning' : 'good'}
                  min={6.5}
                  max={8.5}
                />
                <SensorCard
                  title="Turbidity"
                  value={sensorData.turbidity}
                  unit="NTU"
                  status={sensorData.turbidity > 5 ? 'warning' : 'good'}
                  min={0}
                  max={5}
                />
                <SensorCard
                  title="Temperature"
                  value={sensorData.temperature}
                  unit="°C"
                  status={sensorData.temperature < 0 || sensorData.temperature > 50 ? 'warning' : 'good'}
                  min={0}
                  max={50}
                />
              </>
            )}
          </div>

          <div className="charts-section">
            <h3>Historical Data</h3>
            {historicalData.length > 0 && (
              <>
                <ChartComponent 
                  data={historicalData} 
                  type="all" 
                  title="Sensor Trends (Last 24 Hours)" 
                />
              </>
            )}
          </div>
        </div>

        <div className="alerts-section">
          <AlertPanel alerts={alerts} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
