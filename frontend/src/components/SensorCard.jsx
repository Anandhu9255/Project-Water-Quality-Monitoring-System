import React from 'react';
import './SensorCard.css';

const SensorCard = ({ title, value, unit, status, min, max }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'good':
        return '#4CAF50';
      case 'warning':
        return '#FF9800';
      case 'danger':
        return '#F44336';
      default:
        return '#9E9E9E';
    }
  };

  return (
    <div className="sensor-card" style={{ borderColor: getStatusColor() }}>
      <h3>{title}</h3>
      <p className="sensor-value">{value} {unit}</p>
      <p className="sensor-range">Safe Range: {min}-{max}</p>
    </div>
  );
};

export default SensorCard;
