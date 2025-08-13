import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

const ChartComponent = ({ data, type, title }) => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    if (data && data.length > 0) {
      const ctx = chartRef.current.getContext('2d');
      
      const labels = data.map(item => new Date(item.timestamp).toLocaleTimeString());
      let datasets = [];

      switch (type) {
        case 'ph':
          datasets = [{
            label: 'pH Level',
            data: data.map(item => item.ph),
            borderColor: '#2196F3',
            backgroundColor: 'rgba(33, 150, 243, 0.1)',
            tension: 0.4
          }];
          break;
        case 'turbidity':
          datasets = [{
            label: 'Turbidity (NTU)',
            data: data.map(item => item.turbidity),
            borderColor: '#FF9800',
            backgroundColor: 'rgba(255, 152, 0, 0.1)',
            tension: 0.4
          }];
          break;
        case 'temperature':
          datasets = [{
            label: 'Temperature (°C)',
            data: data.map(item => item.temperature),
            borderColor: '#4CAF50',
            backgroundColor: 'rgba(76, 175, 80, 0.1)',
            tension: 0.4
          }];
          break;
        case 'all':
          datasets = [
            {
              label: 'pH',
              data: data.map(item => item.ph),
              borderColor: '#2196F3',
              backgroundColor: 'rgba(33, 150, 243, 0.1)',
              tension: 0.4
            },
            {
              label: 'Turbidity',
              data: data.map(item => item.turbidity),
              borderColor: '#FF9800',
              backgroundColor: 'rgba(255, 152, 0, 0.1)',
              tension: 0.4
            },
            {
              label: 'Temperature',
              data: data.map(item => item.temperature),
              borderColor: '#4CAF50',
              backgroundColor: 'rgba(76, 175, 80, 0.1)',
              tension: 0.4
            }
          ];
          break;
      }

      chartInstance.current = new Chart(ctx, {
        type: 'line',
        data: {
          labels: labels,
          datasets: datasets
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            title: {
              display: true,
              text: title
            }
          },
          scales: {
            y: {
              beginAtZero: true
            }
          }
        }
      });
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [data, type, title]);

  return (
    <div className="chart-container">
      <canvas ref={chartRef} width="400" height="200"></canvas>
    </div>
  );
};

export default ChartComponent;
