import { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import './App.css'

function App() {
  const [stats, setStats] = useState(null)
  const [health, setHealth] = useState(null)
  const [gpuHistory, setGpuHistory] = useState([])
  const [tempHistory, setTempHistory] = useState([])
  const [connected, setConnected] = useState(false)

  useEffect(() => {
    const eventSource = new EventSource('http://localhost:8000/stream')
    
    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data)
      setStats(data.stats)
      setHealth(data.health)
      setConnected(true)
      
      const timestamp = new Date(data.timestamp).toLocaleTimeString()
      
      setGpuHistory(prev => {
        const newHistory = [...prev, { time: timestamp, value: data.stats.gpu_utilization }]
        return newHistory.slice(-60) // Keep last 60 points
      })
      
      setTempHistory(prev => {
        const newHistory = [...prev, { time: timestamp, value: data.stats.temperature }]
        return newHistory.slice(-60)
      })
    }
    
    eventSource.onerror = () => {
      setConnected(false)
    }
    
    return () => eventSource.close()
  }, [])

  if (!stats || !health) {
    return (
      <div className="container">
        <header>
          <h1>⚡ GPU Health Monitor</h1>
          <div className="status-badge poor">Connecting...</div>
        </header>
      </div>
    )
  }

  return (
    <div className="container">
      {stats.is_mock && <div className="mock-indicator">📊 Mock Data</div>}
      
      <header>
        <h1>⚡ GPU Health Monitor</h1>
        <div className={`status-badge ${health.score}`}>
          {health.message}
        </div>
      </header>

      <div className="metrics-grid">
        <MetricCard 
          label="GPU Utilization" 
          value={stats.gpu_utilization.toFixed(1)} 
          unit="%" 
        />
        <MetricCard 
          label="Memory Usage" 
          value={`${stats.memory_used.toFixed(1)} / ${stats.memory_total.toFixed(0)}`} 
          unit="GB" 
        />
        <MetricCard 
          label="Temperature" 
          value={stats.temperature.toFixed(1)} 
          unit="°C" 
        />
        <MetricCard 
          label="Power Draw" 
          value={stats.power_draw.toFixed(0)} 
          unit="W" 
        />
      </div>

      <div className="charts-grid">
        <ChartCard title="GPU Utilization Over Time" data={gpuHistory} color="#76b900" />
        <ChartCard title="Temperature Over Time" data={tempHistory} color="#00d4ff" />
      </div>

      <div className="recommendations">
        <h3>💡 Recommendations</h3>
        <div className="recommendations-list">
          {health.recommendations.length > 0 ? (
            health.recommendations.map((rec, idx) => (
              <div key={idx} className="recommendation-item">{rec}</div>
            ))
          ) : (
            <div style={{ color: '#10b981' }}>✅ GPU performing optimally</div>
          )}
        </div>
      </div>
    </div>
  )
}

function MetricCard({ label, value, unit }) {
  return (
    <div className="metric-card">
      <div className="metric-label">{label}</div>
      <div className="metric-value">
        {value}<span className="metric-unit">{unit}</span>
      </div>
    </div>
  )
}

function ChartCard({ title, data, color }) {
  return (
    <div className="chart-card">
      <div className="chart-title">{title}</div>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" />
          <XAxis dataKey="time" tick={false} stroke="#888" />
          <YAxis stroke="#888" />
          <Tooltip 
            contentStyle={{ 
              background: '#1a1a1a', 
              border: '1px solid #333',
              borderRadius: '8px'
            }}
          />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke={color} 
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default App