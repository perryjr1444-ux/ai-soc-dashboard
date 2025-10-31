```
 █████╗ ██╗      ███████╗ ██████╗  ██████╗
██╔══██╗██║      ██╔════╝██╔═══██╗██╔════╝
███████║██║█████╗███████╗██║   ██║██║
██╔══██║██║╚════╝╚════██║██║   ██║██║
██║  ██║██║      ███████║╚██████╔╝╚██████╗
╚═╝  ╚═╝╚═╝      ╚══════╝ ╚═════╝  ╚═════╝
```

# 🛡️ AI-Powered Security Operations Center

[![FastAPI](https://img.shields.io/badge/FastAPI-0.109-green.svg)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-18.2-blue.svg)](https://react.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-3D-purple.svg)](https://threejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> **Next-generation Security Operations Center powered by AI agents, real-time threat intelligence, and cutting-edge visualization technologies**

## 🌟 Features

### Real-Time Threat Intelligence
- **Geographic Threat Map** - D3.js powered visualization of attack origins
- **Live Threat Feed** - WebSocket-based real-time attack detection
- **Severity Classification** - Intelligent threat categorization

### AI Agent Monitoring
- **6 Autonomous Agents** - Code analyzer, threat hunter, incident responder, vulnerability scanner, Mantis defense, network monitor
- **Health Metrics** - CPU, memory, task completion, response time tracking
- **Visual Status Indicators** - Real-time agent activity visualization

### Mantis Defense Integration
- **LLM Attack Detection** - Defensive prompt injection against AI-driven attacks
- **Tarpit Activation** - Resource exhaustion of attacking LLMs
- **Success Rate Analytics** - 67%+ defense success rate tracking
- **Cost Metrics** - Attacker resource consumption monitoring

### 3D Network Topology
- **Interactive Three.js Visualization** - Fly-through 3D network graph
- **Real-Time Traffic Flow** - Animated attack path visualization
- **Node Inspection** - Detailed asset information

### MITRE ATT&CK Heatmap
- **Technique Tracking** - Visual heatmap of observed attack techniques
- **Tactic Categories** - Organized by MITRE framework phases
- **Historical Analysis** - Trend detection and pattern recognition

### Event Stream Monitoring
- **Real-Time Log Aggregation** - Live security event feed
- **Advanced Filtering** - Severity, type, and keyword search
- **Syntax Highlighting** - Color-coded log entries
- **Export Functionality** - Download logs for analysis

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Frontend (React)                    │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │  Dashboard   │  │ 3D Topology  │  │ ThreatMap    │ │
│  │  Components  │  │  (Three.js)  │  │  (D3.js)     │ │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘ │
│         │                  │                  │          │
│  ┌──────┴──────────────────┴──────────────────┴───────┐ │
│  │         WebSocket Client + Zustand Store           │ │
│  └──────────────────────┬──────────────────────────────┘ │
└─────────────────────────┼──────────────────────────────┘
                          │ WebSocket
┌─────────────────────────▼──────────────────────────────┐
│                  Backend (FastAPI)                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │  WebSocket   │  │   REST API   │  │ MCP Client   │ │
│  │   Handler    │  │  Endpoints   │  │ Integration  │ │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘ │
│         │                  │                  │          │
│  ┌──────┴──────────────────┴──────────────────┴───────┐ │
│  │      Threat Intel Engine + Event Aggregator        │ │
│  └─────────────────────┬───────────────────────────────┘ │
└────────────────────────┼─────────────────────────────────┘
                         │
        ┌────────────────┼────────────────┐
        │                │                │
   ┌────▼────┐    ┌──────▼──────┐  ┌────▼─────┐
   │ Mantis  │    │  LangGraph  │  │  Redis   │
   │   MCP   │    │    Agents   │  │  Cache   │
   └─────────┘    └─────────────┘  └──────────┘
```

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 20+ (for local development)
- Python 3.11+ (for local development)

### One-Command Deployment

```bash
# Clone the repository
git clone https://github.com/yourusername/ai-soc
cd ai-soc

# Start all services
docker-compose up -d
```

**Access the SOC Dashboard:** http://localhost:3000
**API Documentation:** http://localhost:8000/docs

### Local Development

#### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

Frontend will be available at http://localhost:3000

## 📊 Components

### Dashboard.jsx
Main orchestration component with tabbed navigation:
- Overview (all components)
- Threats (threat map + event stream)
- AI Agents (agent monitoring)
- Network (3D topology)
- Mantis (defense metrics)
- Events (log stream)

### ThreatMap.jsx
D3.js-powered geographic visualization:
- Real-time threat plotting
- Country-based attack origins
- Animated threat pulses
- Interactive tooltips

### NetworkTopology3D.jsx
Three.js 3D network visualization:
- Interactive node graph
- Orbit controls (drag, zoom, pan)
- Animated traffic flows
- Asset labeling

### AgentDashboard.jsx
AI agent monitoring:
- 6 autonomous agents
- CPU/memory metrics
- Task completion tracking
- Response time analysis

### MantisMetrics.jsx
Mantis defense analytics:
- Attack detection counts
- Defense success rate circle
- LLM vs human attacks
- Cost to attacker metrics
- Tarpit activation status

### MitreHeatmap.jsx
MITRE ATT&CK technique visualization:
- 8 tactics × 4 techniques grid
- Color-coded frequency heatmap
- Interactive technique details
- Historical trend analysis

### EventStream.jsx
Real-time log aggregation:
- Live event feed
- Severity filtering
- Keyword search
- Expandable details
- Export functionality

## 🎨 Design System

### Color Palette
- **Background**: `#0a0e27` (Deep navy)
- **Primary**: `#00ffff` (Electric cyan)
- **Success**: `#00ff41` (Neon green)
- **Warning**: `#fbbf24` (Amber)
- **Danger**: `#ff006e` (Hot pink)
- **Card**: `#1a1f3a` (Navy card)

### Typography
- **Display**: Orbitron (headings)
- **Mono**: JetBrains Mono (code/data)

### Animations
- **Pulse**: Active threat indicators
- **Glow**: Hover effects on cards
- **Smooth transitions**: 300ms ease-in-out

## 🔧 Configuration

### Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
# Backend
LOG_LEVEL=info
SECRET_KEY=your-secret-key-here

# MCP Integration
MANTIS_MCP_URL=http://localhost:8126
LANGGRAPH_MCP_URL=http://localhost:8124

# CORS
CORS_ORIGINS=http://localhost:3000
```

## 📡 API Endpoints

### REST API
- `GET /` - API info
- `GET /api/health` - Health check
- `GET /api/stats` - Current SOC statistics
- `GET /api/threats/recent` - Recent threat detections

### WebSocket
- `/ws` - Real-time event stream

**Message Types:**
- `threat_detected` - New threat detection
- `agent_status` - AI agent update
- `mantis_metrics` - Defense statistics
- `incident` - Security incident

## 🛠️ Technology Stack

### Backend
- **FastAPI** - High-performance async API framework
- **WebSocket** - Real-time bidirectional communication
- **SQLAlchemy** - ORM for data persistence
- **Uvicorn** - ASGI server

### Frontend
- **React 18** - UI framework
- **Zustand** - Lightweight state management (1kb)
- **D3.js v7** - Data visualization
- **Three.js** - 3D graphics
- **React Three Fiber** - Declarative 3D
- **Framer Motion** - Animations
- **TailwindCSS** - Utility-first styling
- **Lucide React** - Icon library
- **Vite** - Build tool

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration
- **Redis** - Caching layer

## 🚢 Deployment

### Docker Compose (Recommended)
```bash
docker-compose up -d
docker-compose logs -f  # View logs
docker-compose down     # Stop services
```

### Production Checklist
- [ ] Change `SECRET_KEY` in `.env`
- [ ] Configure CORS origins
- [ ] Set up reverse proxy (nginx/caddy)
- [ ] Enable HTTPS/TLS
- [ ] Configure rate limiting
- [ ] Set up log aggregation
- [ ] Enable monitoring/alerting
- [ ] Configure database backups
- [ ] Review security headers

## 📈 Performance

- **WebSocket Latency**: <100ms
- **UI Frame Rate**: 60fps
- **Initial Load**: <2s
- **Real-time Updates**: <500ms delay
- **Backend Throughput**: 1000+ req/s

## 🧪 Development

### Project Structure
```
ai-soc/
├── backend/
│   ├── app/
│   │   └── main.py           # FastAPI application
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── services/         # API & WebSocket clients
│   │   ├── stores/           # Zustand stores
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

### Adding New Components
1. Create component in `frontend/src/components/`
2. Import in `Dashboard.jsx`
3. Add to appropriate view
4. Update state management if needed

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Push and open a Pull Request

## 📄 License

MIT License - See LICENSE file

## 🙏 Acknowledgments

- **Mantis Framework** - Prompt injection defense (Pasquini et al., 2024)
- **MITRE ATT&CK** - Threat intelligence framework
- **LangGraph** - AI agent orchestration
- **Model Context Protocol** - Unified AI tool interface

---

**Built with ❤️ for the security community**

*Where AI meets Security Operations*
