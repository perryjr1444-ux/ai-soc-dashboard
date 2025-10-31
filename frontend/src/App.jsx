/**
 * Main AI-SOC Application
 */
import React, { useEffect } from 'react'
import { wsService } from './services/websocket'
import { useSocStore } from './stores/socStore'
import EnhancedDashboard from './components/EnhancedDashboard'
import './index.css'

function App() {
  const { setConnected, addThreat, updateAgent, updateMantisMetrics, addEvent } = useSocStore()

  useEffect(() => {
    // Connect to WebSocket
    wsService.connect()

    // Set up event listeners
    wsService.on('connection_status', ({ connected }) => {
      setConnected(connected)
      addEvent({
        id: Date.now(),
        type: connected ? 'connection' : 'disconnection',
        message: connected ? 'WebSocket connected' : 'WebSocket disconnected',
        timestamp: new Date().toISOString(),
        severity: connected ? 'info' : 'warning',
      })
    })

    wsService.on('threat', (threat) => {
      addThreat(threat)
      addEvent({
        id: Date.now(),
        type: 'threat',
        message: `${threat.type} detected from ${threat.source_country} (${threat.severity})`,
        timestamp: threat.timestamp,
        severity: threat.severity,
        data: threat,
      })
    })

    wsService.on('agent_update', (data) => {
      updateAgent(data.agent, {
        status: data.status,
        cpu: data.cpu,
        memory: data.memory,
        tasks: data.tasks_completed,
        responseTime: data.response_time,
      })
    })

    wsService.on('mantis', (metrics) => {
      updateMantisMetrics({
        attacksDetected: metrics.attacks_detected,
        attacksBlocked: metrics.attacks_blocked,
        llmAttacks: metrics.llm_attacks,
        humanAttacks: metrics.human_attacks,
        tarpitActive: metrics.tarpit_active,
        apiCallsBurned: metrics.api_calls_burned,
        costToAttacker: metrics.cost_to_attacker,
        defenseSuccessRate: metrics.defense_success_rate,
        dataSource: metrics.data_source || 'simulated',
        recentAttacks: metrics.recent_attacks || [],
      })
    })

    // Fetch initial stats
    fetch('/api/stats')
      .then(res => res.json())
      .then(data => useSocStore.getState().updateStats(data))
      .catch(err => console.error('Failed to fetch stats:', err))

    // Cleanup on unmount
    return () => {
      wsService.disconnect()
    }
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <EnhancedDashboard />
    </div>
  )
}

export default App
