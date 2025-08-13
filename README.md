# Water Quality Monitoring System

A comprehensive IoT-based water quality monitoring system that tracks multiple water parameters in real-time, provides data visualization, and generates alerts when parameters exceed safe thresholds.

## 🌊 Project Overview

This system consists of a **Node.js/Express backend** and a **React frontend** that work together to monitor water quality parameters from IoT sensors. The system provides real-time data visualization, historical data analysis, and automated alert generation.

## 🏗️ Architecture

```
Water-Quality-Monitoring-System/
├── backend/                 # Node.js/Express API
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API endpoints
│   ├── utils/              # Utility functions
│   └── server.js           # Main server file
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # React components
│   │   └── App.jsx         # Main application
│   └── package.json        # Frontend dependencies
└── README.md              # This file
```

## 🚀 Features

### ✅ Backend Features
- **RESTful API** with Express.js
- **MongoDB integration** with Mongoose
- **Real-time sensor data ingestion**
- **Historical data storage and retrieval**
- **Automated alert system** with configurable thresholds
- **CORS enabled** for cross-origin requests
- **Health check endpoint**

### ✅ Frontend Features
- **Real-time dashboard** with React
- **Interactive charts** using Chart.js
- **Responsive design** with CSS Grid/Flexbox
- **Sensor status cards** with color-coded indicators
- **Alert panel** for active notifications
- **Historical data visualization**
- **Auto-refresh** every 30 seconds

## 📊 Monitored Parameters

| Parameter | Unit | Safe Range | Alert Thresholds |
|-----------|------|------------|------------------|
| pH | - | 6.5 - 8.5 | < 6.5 or > 8.5 |
| Turbidity | NTU | 0 - 5 | > 5 NTU |
| Temperature | °C | 0 - 50 | < 0 or > 50 |
| Dissolved Oxygen | mg/L | > 4 | < 4 mg/L |
| TDS | ppm | 0 - 500 | > 500 ppm |

## 🛠️ Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-origin resource sharing
- **Dotenv** - Environment variables

### Frontend
- **React** - UI framework
- **Axios** - HTTP client
- **Chart.js** - Data visualization
- **React Chart.js 2** - React wrapper for Chart.js
- **Vite** - Build tool

## 🚦 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Update `.env` file with your MongoDB URI:
```
MONGODB_URI=mongodb://localhost:27017/water-quality
PORT=5000
```

5. Start the server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser at `http://localhost:5173`

## 📡 API Endpoints

### Sensor Data
- `GET /api/sensors/latest/:deviceId` - Get latest sensor data
- `POST /api/sensors/data` - Submit new sensor data
- `GET /api/sensors/historical/:deviceId` - Get historical data
- `GET /api/sensors/stats/:deviceId` - Get aggregated statistics

### Alerts
- `GET /api/alerts/active/:deviceId` - Get active alerts
- `GET /api/alerts/:deviceId` - Get all alerts
- `PATCH /api/alerts/:alertId/resolve` - Resolve an alert

### Health Check
- `GET /api/health` - API health status

## 📱 Usage

### Data Ingestion
Send POST requests to `/api/sensors/data` with the following format:
```json
{
  "deviceId": "device-001",
  "ph": 7.2,
  "turbidity": 2.5,
  "temperature": 25.3,
  "dissolvedOxygen": 8.5,
  "tds": 150,
  "location": {
    "latitude": 40.7128,
    "longitude": -74.0060,
    "name": "Central Park Lake"
  }
}
```

### Dashboard Features
- **Real-time updates** every 30 seconds
- **Interactive charts** with zoom and pan
- **Color-coded status indicators**
- **Historical data analysis**
- **Alert notifications**

## 🔧 Configuration

### Alert Thresholds
Modify the thresholds in `backend/utils/alertSystem.js`:
```javascript
const THRESHOLDS = {
  ph: { min: 6.5, max: 8.5 },
  turbidity: { max: 5 },
  temperature: { min: 0, max: 50 },
  dissolvedOxygen: { min: 4 },
  tds: { max: 500 }
};
```

### Refresh Interval
Change the dashboard refresh rate in `frontend/src/components/Dashboard.jsx`:
```javascript
const interval = setInterval(fetchData, 30000); // 30 seconds
```

## 🧪 Development

### Backend Development
```bash
cd backend
npm run dev  # Starts with nodemon
```

### Frontend Development
```bash
cd frontend
npm run dev  # Starts Vite dev server
```

## 🐳 Docker Support (Future Enhancement)
```dockerfile
# Dockerfile for backend
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

## 📈 Performance Optimization

- **Database indexing** on deviceId and timestamp
- **Pagination** for historical data
- **Caching** strategies for frequently accessed data
- **Lazy loading** for charts and components

## 🔒 Security Considerations

- **Input validation** on all endpoints
- **Rate limiting** to prevent abuse
- **HTTPS** in production
- **Authentication** for device registration (future enhancement)

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Failed**
   - Ensure MongoDB is running
   - Check connection string in `.env`

2. **CORS Errors**
   - Verify backend is running on port 5000
   - Check CORS configuration in server.js

3. **No Data Displayed**
   - Ensure sensor data is being sent to `/api/sensors/data`
   - Check deviceId matches between frontend and backend

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [React](https://reactjs.org/) and [Express.js](https://expressjs.com/)
- Charts powered by [Chart.js](https://www.chartjs.org/)
- Database powered by [MongoDB](https://www.mongodb.com/)

## 📞 Support

For support, email support@watermonitoring.com or join our Slack channel.
