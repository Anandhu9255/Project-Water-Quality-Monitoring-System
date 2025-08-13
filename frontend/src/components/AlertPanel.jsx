import React from 'react';
import './AlertPanel.css';

const AlertPanel = ({ alerts }) => {
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'low':
        return '#4CAF50';
      case 'medium':
        return '#FF9800';
      case 'high':
        return '#F44336';
      case 'critical':
        return '#9C27B0';
      default:
        return '#9E9E9E';
    }
  };

  return (
    <div className="alert-panel">
      <h3>Active Alerts</h3>
      {alerts.length === 0 ? (
        <p className="no-alerts">No active alerts</p>
      ) : (
        <div className="alerts-list">
          {alerts.map((alert) => (
            <div key={alert._id} className="alert-item" style={{ borderLeftColor: getSeverityColor(alert.severity) }}>
              <div className="alert-header">
                <span className="alert-type">{alert.type.toUpperCase()}</span>
                <span className="alert-severity" style={{ color: getSeverityColor(alert.severity) }}>
                  {alert.severity.toUpperCase()}
                </span>
              </div>
              <p className="alert-message">{alert.message}</p>
              <p className="alert-time">
                {new Date(alert.timestamp).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AlertPanel;
