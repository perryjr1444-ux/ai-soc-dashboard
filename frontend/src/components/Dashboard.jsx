/**
 * Main Dashboard Component - Orchestrates all AI-SOC components
 */
import React, { useState } from 'react'
import { useSocStore } from '../stores/socStore'
import { Activity, Shield, Cpu, AlertTriangle, Network, Eye } from 'lucide-react'
import ThreatMap from './ThreatMap'
import AgentDashboard from './AgentDashboard'
import MantisMetrics from './MantisMetrics'
import EventStream from './EventStream'
import MitreHeatmap from './MitreHeatmap'
import NetworkTopology3D from './NetworkTopology3D'
import StatsCard from './StatsCard'

const Dashboard = () => {
  const { connected, stats, threatCount } = useSocStore()
  const [activeView, setActiveView] = useState('overview')

  return (
    <div className="min-h-screen bg-soc-bg">
      {/* Header */}
      <header className="border-b border-soc-border bg-soc-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Shield className="w-8 h-8 text-soc-primary animate-pulse" />
              <h1 className="text-2xl font-display font-bold bg-gradient-to-r from-soc-primary to-soc-success bg-clip-text text-transparent">
                AI-SOC
              </h1>
              <span className="text-sm text-gray-400">
                Security Operations Center
              </span>
            </div>

            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${connected ? 'bg-soc-success' : 'bg-soc-danger'} ${connected ? 'pulse-indicator' : ''}`}></div>
                <span className="text-sm">
                  {connected ? 'Connected' : 'Disconnected'}
                </span>
              </div>

              <div className="text-sm text-gray-400">
                {new Date().toLocaleTimeString()}
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="mt-4 flex space-x-2">
            {[
              { id: 'overview', label: 'Overview', icon: Activity },
              { id: 'threats', label: 'Threats', icon: AlertTriangle },
              { id: 'agents', label: 'AI Agents', icon: Cpu },
              { id: 'network', label: 'Network', icon: Network },
              { id: 'mantis', label: 'Mantis', icon: Shield },
              { id: 'events', label: 'Events', icon: Eye },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveView(id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                  activeView === id
                    ? 'bg-soc-primary text-soc-bg font-semibold'
                    : 'bg-soc-card/50 text-gray-300 hover:bg-soc-card'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm">{label}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-6">
        {activeView === 'overview' && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard
                title="Active Threats"
                value={stats.activeThreats}
                change="+12%"
                icon={AlertTriangle}
                color="danger"
              />
              <StatsCard
                title="Blocked Attacks"
                value={stats.blockedAttacks}
                change="+8%"
                icon={Shield}
                color="success"
              />
              <StatsCard
                title="AI Agents Online"
                value={`${stats.aiAgentsOnline}/6`}
                icon={Cpu}
                color="primary"
              />
              <StatsCard
                title="System Health"
                value={`${stats.systemHealth}%`}
                icon={Activity}
                color="success"
              />
            </div>

            {/* Main Visualization Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <ThreatMap />
              </div>
              <div>
                <MantisMetrics />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <MitreHeatmap />
              <AgentDashboard />
            </div>
          </div>
        )}

        {activeView === 'threats' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <ThreatMap fullScreen />
            </div>
            <EventStream filter="threat" />
          </div>
        )}

        {activeView === 'agents' && (
          <div className="grid grid-cols-1 gap-6">
            <AgentDashboard expanded />
          </div>
        )}

        {activeView === 'network' && (
          <div className="h-[calc(100vh-200px)]">
            <NetworkTopology3D />
          </div>
        )}

        {activeView === 'mantis' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <MantisMetrics expanded />
            <EventStream filter="mantis" />
          </div>
        )}

        {activeView === 'events' && (
          <div className="grid grid-cols-1 gap-6">
            <EventStream expanded />
          </div>
        )}
      </main>
    </div>
  )
}

export default Dashboard
