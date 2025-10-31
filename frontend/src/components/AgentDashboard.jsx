/**
 * AI Agent Monitoring Dashboard
 * Shows status of all autonomous security agents
 */
import React from 'react'
import { useSocStore } from '../stores/socStore'
import { Cpu, Activity, Clock, CheckCircle, XCircle } from 'lucide-react'

const AgentDashboard = ({ expanded = false }) => {
  const { agents } = useSocStore()

  const agentNames = {
    code_analyzer: 'Code Analyzer',
    threat_hunter: 'Threat Hunter',
    incident_responder: 'Incident Responder',
    vulnerability_scanner: 'Vulnerability Scanner',
    mantis_defense: 'Mantis Defense',
    network_monitor: 'Network Monitor',
  }

  const agentIcons = {
    code_analyzer: '🔍',
    threat_hunter: '🎯',
    incident_responder: '🚨',
    vulnerability_scanner: '🔎',
    mantis_defense: '🛡️',
    network_monitor: '🌐',
  }

  return (
    <div className="soc-card p-6 rounded-lg">
      <div className="flex items-center space-x-2 mb-6">
        <Cpu className="w-5 h-5 text-soc-primary" />
        <h2 className="text-xl font-semibold">AI Agents</h2>
        <span className="text-sm text-gray-400">
          ({Object.values(agents).filter(a => a.status === 'active').length}/6 active)
        </span>
      </div>

      <div className={`grid grid-cols-1 ${expanded ? 'md:grid-cols-2 lg:grid-cols-3' : ''} gap-4`}>
        {Object.entries(agents).map(([key, agent]) => (
          <div key={key} className="bg-soc-bg/50 p-4 rounded-lg border border-soc-border hover:border-soc-primary transition-all">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">{agentIcons[key]}</span>
                <div>
                  <h3 className="font-semibold text-sm">{agentNames[key]}</h3>
                  <div className="flex items-center space-x-2 mt-1">
                    {agent.status === 'active' ? (
                      <CheckCircle className="w-4 h-4 text-soc-success" />
                    ) : (
                      <XCircle className="w-4 h-4 text-gray-500" />
                    )}
                    <span className={`text-xs ${agent.status === 'active' ? 'text-soc-success' : 'text-gray-500'}`}>
                      {agent.status}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Metrics */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">CPU</span>
                <span className="text-soc-primary">{agent.cpu?.toFixed(1)}%</span>
              </div>
              <div className="w-full bg-soc-bg rounded-full h-1.5">
                <div
                  className="bg-gradient-to-r from-soc-primary to-soc-success h-1.5 rounded-full transition-all duration-500"
                  style={{ width: `${agent.cpu}%` }}
                ></div>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Memory</span>
                <span className="text-soc-success">{agent.memory?.toFixed(1)}%</span>
              </div>
              <div className="w-full bg-soc-bg rounded-full h-1.5">
                <div
                  className="bg-gradient-to-r from-soc-success to-soc-warning h-1.5 rounded-full transition-all duration-500"
                  style={{ width: `${agent.memory}%` }}
                ></div>
              </div>

              <div className="flex items-center justify-between mt-3 pt-3 border-t border-soc-border">
                <div className="flex items-center space-x-1 text-xs text-gray-400">
                  <Activity className="w-3 h-3" />
                  <span>{agent.tasks} tasks</span>
                </div>
                <div className="flex items-center space-x-1 text-xs text-gray-400">
                  <Clock className="w-3 h-3" />
                  <span>{agent.responseTime}ms</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AgentDashboard
