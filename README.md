# ⚡ GPU Health Monitor

Real-time GPU monitoring dashboard that detects performance bottlenecks and optimization opportunities for ML workloads.

![GPU Health Monitor](https://img.shields.io/badge/Status-Active-success)
![Python](https://img.shields.io/badge/Python-3.13-blue)
![React](https://img.shields.io/badge/React-18-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115-green)

## 🚀 Features

- **Real-time GPU Metrics**: Live monitoring of GPU utilization, memory, temperature, and power draw
- **Performance Analytics**: Interactive charts showing historical performance data
- **Health Scoring**: Automated detection of performance issues with actionable recommendations
- **Mock Data Support**: Works without NVIDIA GPU for development and demos
- **Auto-detection**: Automatically uses real nvidia-smi if available, falls back to mock data

## 🛠️ Tech Stack

**Backend:**
- FastAPI - Modern Python web framework
- Server-Sent Events (SSE) - Real-time data streaming
- nvidia-smi integration - GPU metrics collection

**Frontend:**
- React 18 - UI framework
- Vite - Build tool
- Recharts - Data visualization
- Modern CSS - Responsive design

## 📦 Installation

### Prerequisites
- Python 3.9+
- Node.js 18+
- NVIDIA GPU (optional - works with mock data)

### Backend Setup
```bash
# Clone the repository
git clone https://github.com/sgg21004/GPU-Health-Monitor.git
cd GPU-Health-Monitor

# Create virtual environment
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start backend server
cd backend
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend Setup
```bash
# In a new terminal, navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

## 🎯 Usage

1. Start the backend server (runs on `http://localhost:8000`)
2. Start the frontend dev server (runs on `http://localhost:5173`)
3. Open your browser to `http://localhost:5173`

The dashboard will automatically connect and start displaying GPU metrics in real-time.

## 📊 Dashboard Features

### Metrics Display
- GPU Utilization percentage
- Memory usage (used/total)
- Temperature in Celsius
- Power draw in Watts

### Performance Insights
- Health scoring (Excellent/Good/Poor)
- Real-time recommendations
- Historical trend visualization

### Recommendations Engine
- Low utilization detection → Data loading bottleneck alerts
- High temperature warnings → Cooling system checks
- Memory optimization suggestions → Batch size recommendations

## 🔧 Configuration

The backend automatically detects available GPUs:
- With NVIDIA GPU: Uses real `nvidia-smi` data
- Without GPU: Falls back to realistic mock data for testing

## 🚀 Deployment

### Production Build
```bash
# Frontend
cd frontend
npm run build

# Serve with any static file server
npx serve dist
```

## 📝 API Endpoints

- `GET /` - API status check
- `GET /current` - Get current GPU stats (single request)
- `GET /stream` - Server-Sent Events stream for real-time updates

## 🤝 Contributing

Contributions welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this project for learning or production use.

## 👨‍💻 Author

**Sahil Gandhi**
- GitHub: [@sgg21004](https://github.com/sgg21004)
- Built as a systems engineering portfolio project

## 🎓 Learning Outcomes

This project demonstrates:
- Real-time data streaming with SSE
- GPU performance monitoring
- React state management
- FastAPI backend development
- System-level programming
- Production-ready tooling

---

**Note**: This tool is designed for ML engineers and researchers to optimize GPU utilization and reduce compute costs.