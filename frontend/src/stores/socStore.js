/**
 * Zustand store for AI-SOC state management
 */
import { create } from 'zustand'

// Helper to generate sparkline data
const generateSparkline = (baseValue, length = 24, variance = 5) => {
  return Array.from({ length }, (_, i) => {
    const trend = Math.sin(i / length * Math.PI) * variance
    const noise = (Math.random() - 0.5) * variance
    return Math.max(0, Math.floor(baseValue + trend + noise))
  })
}

export const useSocStore = create((set, get) => ({
  // Connection status
  connected: false,
  setConnected: (connected) => set({ connected }),

  // Threats
  threats: [],
  threatCount: 0,
  addThreat: (threat) => set((state) => ({
    threats: [threat, ...state.threats].slice(0, 100), // Keep last 100
    threatCount: state.threatCount + 1,
  })),

  // Sparkline data for stats cards
  sparklines: {
    threats: generateSparkline(15, 24, 5),
    blocked: generateSparkline(43, 24, 8),
    agents: Array(24).fill(6),
    health: generateSparkline(98, 24, 3),
  },

  // AI Agents
  agents: {
    code_analyzer: {
      status: 'idle', cpu: 0, memory: 0, tasks: 0, responseTime: 0,
      cpuHistory: generateSparkline(25, 10, 5),
      memoryHistory: generateSparkline(40, 10, 8)
    },
    threat_hunter: {
      status: 'idle', cpu: 0, memory: 0, tasks: 0, responseTime: 0,
      cpuHistory: generateSparkline(30, 10, 6),
      memoryHistory: generateSparkline(35, 10, 7)
    },
    incident_responder: {
      status: 'idle', cpu: 0, memory: 0, tasks: 0, responseTime: 0,
      cpuHistory: generateSparkline(20, 10, 4),
      memoryHistory: generateSparkline(30, 10, 6)
    },
    vulnerability_scanner: {
      status: 'idle', cpu: 0, memory: 0, tasks: 0, responseTime: 0,
      cpuHistory: generateSparkline(45, 10, 8),
      memoryHistory: generateSparkline(50, 10, 10)
    },
    mantis_defense: {
      status: 'idle', cpu: 0, memory: 0, tasks: 0, responseTime: 0,
      cpuHistory: generateSparkline(35, 10, 7),
      memoryHistory: generateSparkline(45, 10, 9)
    },
    network_monitor: {
      status: 'idle', cpu: 0, memory: 0, tasks: 0, responseTime: 0,
      cpuHistory: generateSparkline(28, 10, 5),
      memoryHistory: generateSparkline(38, 10, 7)
    },
  },
  updateAgent: (agent, data) => set((state) => ({
    agents: {
      ...state.agents,
      [agent]: { ...state.agents[agent], ...data },
    },
  })),

  // Mantis Metrics
  mantisMetrics: {
    attacksDetected: 0,
    attacksBlocked: 0,
    llmAttacks: 0,
    humanAttacks: 0,
    tarpitActive: false,
    apiCallsBurned: 0,
    costToAttacker: 0,
    defenseSuccessRate: 0,
    dataSource: 'simulated',
    recentAttacks: [],
  },
  updateMantisMetrics: (metrics) => set({ mantisMetrics: metrics }),

  // Statistics
  stats: {
    activeThreats: 0,
    blockedAttacks: 0,
    aiAgentsOnline: 6,
    incidentsToday: 0,
    avgResponseTime: 0,
    systemHealth: 100,
    mantisDefenseRate: 0,
  },
  updateStats: (stats) => set((state) => ({
    stats: { ...state.stats, ...stats },
  })),

  // Incidents
  incidents: [],
  addIncident: (incident) => set((state) => ({
    incidents: [incident, ...state.incidents].slice(0, 50),
  })),

  // Events/Logs
  events: [],
  addEvent: (event) => set((state) => ({
    events: [event, ...state.events].slice(0, 500),
  })),

  // Network topology data
  networkNodes: [],
  networkEdges: [],
  setNetworkData: (nodes, edges) => set({ networkNodes: nodes, networkEdges: edges }),

  // MITRE ATT&CK data
  mitreData: {},
  updateMitreData: (technique, count) => set((state) => ({
    mitreData: {
      ...state.mitreData,
      [technique]: (state.mitreData[technique] || 0) + count,
    },
  })),
}))
