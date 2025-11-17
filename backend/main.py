from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
import asyncio
import json
import random
import subprocess
from typing import Dict, Optional
from datetime import datetime

app = FastAPI()

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_gpu_stats() -> Optional[Dict]:
    """Try to get real GPU stats, fallback to mock data"""
    try:
        # Try to run nvidia-smi
        result = subprocess.run(
            ['nvidia-smi', '--query-gpu=utilization.gpu,utilization.memory,memory.used,memory.total,temperature.gpu,power.draw',
             '--format=csv,noheader,nounits'],
            capture_output=True,
            text=True,
            timeout=2
        )
        
        if result.returncode == 0:
            # Parse real GPU data
            data = result.stdout.strip().split(',')
            return {
                "gpu_utilization": float(data[0]),
                "memory_utilization": float(data[1]),
                "memory_used": float(data[2]),
                "memory_total": float(data[3]),
                "temperature": float(data[4]),
                "power_draw": float(data[5]),
                "is_mock": False
            }
    except:
        pass
    
    # Mock data - simulate realistic GPU behavior
    base_util = 65 + random.uniform(-15, 25)
    return {
        "gpu_utilization": max(0, min(100, base_util)),
        "memory_utilization": max(0, min(100, 70 + random.uniform(-10, 20))),
        "memory_used": 8.5 + random.uniform(-2, 3),
        "memory_total": 24.0,
        "temperature": 72 + random.uniform(-5, 8),
        "power_draw": 280 + random.uniform(-30, 50),
        "is_mock": True
    }

def calculate_health_score(stats: Dict) -> Dict:
    """Calculate health score and provide recommendations"""
    util = stats['gpu_utilization']
    temp = stats['temperature']
    
    # Health scoring
    if util > 80:
        score = "excellent"
        color = "green"
        message = "GPU running optimally"
    elif util > 50:
        score = "good"
        color = "yellow"
        message = "Moderate utilization - room for improvement"
    else:
        score = "poor"
        color = "red"
        message = "Low GPU utilization detected"
    
    # Recommendations
    recommendations = []
    if util < 50:
        recommendations.append("⚠️ Low GPU utilization - check data loading pipeline")
    if temp > 80:
        recommendations.append("🌡️ High temperature - check cooling")
    if stats['memory_utilization'] < 30:
        recommendations.append("💾 Low memory usage - consider increasing batch size")
    
    return {
        "score": score,
        "color": color,
        "message": message,
        "recommendations": recommendations
    }

async def event_stream():
    """Stream GPU stats to frontend"""
    while True:
        stats = get_gpu_stats()
        health = calculate_health_score(stats)
        
        data = {
            "timestamp": datetime.now().isoformat(),
            "stats": stats,
            "health": health
        }
        
        yield f"data: {json.dumps(data)}\n\n"
        await asyncio.sleep(1)  # Update every second

@app.get("/")
def read_root():
    return {"status": "GPU Health Monitor API Running"}

@app.get("/stream")
async def stream():
    return StreamingResponse(event_stream(), media_type="text/event-stream")

@app.get("/current")
def get_current_stats():
    """Get current stats without streaming"""
    stats = get_gpu_stats()
    health = calculate_health_score(stats)
    
    return {
        "timestamp": datetime.now().isoformat(),
        "stats": stats,
        "health": health
    }