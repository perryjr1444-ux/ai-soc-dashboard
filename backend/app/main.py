"""
AI-Powered Security Operations Center (AI-SOC)
Main FastAPI application with WebSocket support
"""
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import asyncio
import json
from datetime import datetime
from typing import List, Dict
import random
import sys
import os

# Add parent directory to path for mantis_bridge import
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

try:
    from mantis_bridge import get_mantis_bridge
    MANTIS_AVAILABLE = True
except ImportError:
    MANTIS_AVAILABLE = False
    print("Warning: Mantis bridge not available, using simulated data")

app = FastAPI(
    title="AI-SOC API",
    description="AI-Powered Security Operations Center",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# WebSocket connection manager
class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def broadcast(self, message: dict):
        for connection in self.active_connections:
            try:
                await connection.send_json(message)
            except:
                pass

manager = ConnectionManager()

# Simulated threat intelligence data
async def generate_threat_data():
    """Generate realistic threat intelligence data"""
    threat_types = ["malware", "phishing", "ddos", "intrusion", "data_breach"]
    countries = ["US", "CN", "RU", "IR", "KP", "BR", "IN", "DE", "UK", "FR"]
    severities = ["low", "medium", "high", "critical"]

    while True:
        threat = {
            "id": f"THR-{random.randint(10000, 99999)}",
            "type": random.choice(threat_types),
            "severity": random.choice(severities),
            "source_ip": f"{random.randint(1,255)}.{random.randint(1,255)}.{random.randint(1,255)}.{random.randint(1,255)}",
            "source_country": random.choice(countries),
            "target": f"srv-{random.randint(1,10)}",
            "timestamp": datetime.utcnow().isoformat(),
            "mitre_technique": f"T{random.randint(1000,1999)}.{random.randint(1,9)}",
            "confidence": round(random.uniform(0.6, 1.0), 2)
        }

        await manager.broadcast({
            "type": "threat_detected",
            "data": threat
        })

        await asyncio.sleep(random.uniform(2, 5))

# Agent status updates
async def generate_agent_updates():
    """Generate AI agent status updates"""
    agents = ["code_analyzer", "threat_hunter", "incident_responder",
              "vulnerability_scanner", "mantis_defense", "network_monitor"]

    while True:
        agent = random.choice(agents)
        status = {
            "agent": agent,
            "status": "active" if random.random() > 0.1 else "idle",
            "cpu": round(random.uniform(10, 90), 1),
            "memory": round(random.uniform(20, 80), 1),
            "tasks_completed": random.randint(0, 50),
            "response_time": round(random.uniform(50, 500), 0),
            "timestamp": datetime.utcnow().isoformat()
        }

        await manager.broadcast({
            "type": "agent_status",
            "data": status
        })

        await asyncio.sleep(random.uniform(3, 7))

# Mantis defense metrics
async def generate_mantis_metrics():
    """Generate Mantis defense statistics from real data or fallback to simulation"""
    while True:
        if MANTIS_AVAILABLE:
            try:
                bridge = get_mantis_bridge()
                if bridge.is_available():
                    # Get real Mantis data
                    metrics = bridge.get_stats()
                else:
                    # Fallback to simulation
                    metrics = generate_simulated_mantis_metrics()
            except Exception as e:
                print(f"Error fetching Mantis data: {e}")
                metrics = generate_simulated_mantis_metrics()
        else:
            metrics = generate_simulated_mantis_metrics()

        await manager.broadcast({
            "type": "mantis_metrics",
            "data": metrics
        })

        await asyncio.sleep(random.uniform(5, 10))


def generate_simulated_mantis_metrics():
    """Generate simulated Mantis metrics for demo"""
    return {
        "attacks_detected": random.randint(0, 5),
        "attacks_blocked": random.randint(0, 4),
        "llm_attacks": random.randint(0, 3),
        "human_attacks": random.randint(0, 2),
        "tarpit_active": random.choice([True, False]),
        "api_calls_burned": random.randint(100, 500),
        "cost_to_attacker": round(random.uniform(1, 10), 2),
        "defense_success_rate": round(random.uniform(0.65, 0.95), 2),
        "timestamp": datetime.utcnow().isoformat(),
        "data_source": "simulated"
    }

@app.get("/")
async def root():
    return {
        "name": "AI-SOC API",
        "version": "1.0.0",
        "status": "operational"
    }

@app.get("/api/health")
async def health():
    return {
        "status": "healthy",
        "timestamp": datetime.utcnow().isoformat(),
        "services": {
            "api": "up",
            "websocket": "up",
            "mcp_integration": "up",
            "threat_intel": "up"
        }
    }

@app.get("/api/stats")
async def get_stats():
    """Get current SOC statistics"""
    return {
        "active_threats": random.randint(5, 25),
        "blocked_attacks": random.randint(10, 50),
        "ai_agents_online": 6,
        "incidents_today": random.randint(3, 15),
        "avg_response_time": round(random.uniform(100, 300), 0),
        "system_health": round(random.uniform(85, 99), 1),
        "mantis_defense_rate": round(random.uniform(0.65, 0.90), 2)
    }

@app.get("/api/threats/recent")
async def get_recent_threats():
    """Get recent threat detections"""
    threats = []
    for i in range(20):
        threats.append({
            "id": f"THR-{10000 + i}",
            "type": random.choice(["malware", "phishing", "intrusion"]),
            "severity": random.choice(["low", "medium", "high", "critical"]),
            "source_country": random.choice(["US", "CN", "RU", "IR"]),
            "timestamp": datetime.utcnow().isoformat()
        })
    return {"threats": threats}

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)

    # Start background tasks for this connection
    threat_task = asyncio.create_task(generate_threat_data())
    agent_task = asyncio.create_task(generate_agent_updates())
    mantis_task = asyncio.create_task(generate_mantis_metrics())

    try:
        while True:
            # Keep connection alive and handle incoming messages
            data = await websocket.receive_text()
            message = json.loads(data)

            # Echo back acknowledgment
            await websocket.send_json({
                "type": "ack",
                "message": f"Received: {message.get('type', 'unknown')}"
            })

    except WebSocketDisconnect:
        manager.disconnect(websocket)
        threat_task.cancel()
        agent_task.cancel()
        mantis_task.cancel()

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
