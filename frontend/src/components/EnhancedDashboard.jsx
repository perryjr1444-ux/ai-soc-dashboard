/**
 * Enhanced Dashboard Component with Interactive Cards
 */
import React, { useState } from 'react'
import { useSocStore } from '../stores/socStore'
import {
  Activity, Shield, Cpu, AlertTriangle, Network, Eye,
  Heart, Users, Zap, TrendingUp
} from 'lucide-react'
import ThreatMap from './ThreatMap'
import EventStream from './EventStream'
import MitreHeatmap from './MitreHeatmap'
import NetworkTopology3D from './NetworkTopology3D'
import EnhancedStatsCard from './EnhancedStatsCard'
import EnhancedMantisCard from './EnhancedMantisCard'
import EnhancedAgentCard from './EnhancedAgentCard'

const EnhancedDashboard = () => {
  const {
    connected,
    stats,
    threatCount,
    agents,
    sparklines
  } = useSocStore()
  const [activeView, setActiveView] = useState('overview')

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Shield className="w-8 h-8 text-info animate-pulse" />
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-info to-success bg-clip-text text-transparent">
                  AI-SOC
                </h1>
                <p className="text-xs text-muted-foreground">
                  Security Operations Center
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${
                  connected ? 'bg-success' : 'bg-danger'
                } ${connected ? 'animate-pulse' : ''}`}></div>
                <span className="text-sm text-foreground">
                  {connected ? 'Live' : 'Offline'}
                </span>
              </div>

              <div className="text-sm text-muted-foreground font-mono">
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
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all font-medium text-sm ${
                  activeView === id
                    ? 'bg-info text-primary-foreground shadow-glow-blue'
                    : 'bg-card/50 text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-6">
        {activeView === 'overview' && (
          <div className="space-y-6">
            {/* Enhanced Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <EnhancedStatsCard
                title="Active Threats"
                value={stats.activeThreats}
                change="+12%"
                icon={AlertTriangle}
                color="danger"
                sparklineData={sparklines.threats}
                badge="Live"
                trend="up"
              />
              <EnhancedStatsCard
                title="Blocked Attacks"
                value={stats.blockedAttacks}
                change="+8%"
                icon={Shield}
                color="success"
                sparklineData={sparklines.blocked}
                subtitle="today"
              />
              <EnhancedStatsCard
                title="AI Agents"
                value={`${stats.aiAgentsOnline}/6`}
                icon={Users}
                color="primary"
                sparklineData={sparklines.agents}
                badge="All Online"
              />
              <EnhancedStatsCard
                title="System Health"
                value={`${stats.systemHealth}%`}
                change="+2%"
                icon={Heart}
                color="success"
                sparklineData={sparklines.health}
              />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column - 2/3 width */}
              <div className="lg:col-span-2 space-y-6">
                {/* Threat Map */}
                <div className="soc-card p-6 rounded-lg">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold text-foreground flex items-center space-x-2">
                      <Activity className="w-5 h-5 text-info" />
                      <span>Global Threat Map</span>
                    </h2>
                    <span className="text-xs text-muted-foreground">
                      {threatCount} threats detected
                    </span>
                  </div>
                  <ThreatMap />
                </div>

                {/* MITRE Heatmap */}
                <div className="soc-card p-6 rounded-lg">
                  <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center space-x-2">
                    <Zap className="w-5 h-5 text-warning" />
                    <span>MITRE ATT&CK Heatmap</span>
                  </h2>
                  <MitreHeatmap />
                </div>
              </div>

              {/* Right Column - 1/3 width */}
              <div className="space-y-6">
                {/* Mantis Metrics */}
                <EnhancedMantisCard />

                {/* Quick Actions */}
                <div className="soc-card p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
                  <div className="space-y-2">
                    {[
                      { label: 'Run Scan', icon: Activity },
                      { label: 'View Incidents', icon: AlertTriangle },
                      { label: 'Generate Report', icon: TrendingUp },
                    ].map(({ label, icon: Icon }) => (
                      <button
                        key={label}
                        className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg bg-accent hover:bg-accent/80 text-accent-foreground transition-all"
                      >
                        <Icon className="w-4 h-4" />
                        <span className="text-sm font-medium">{label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeView === 'threats' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="soc-card p-6 rounded-lg">
              <h2 className="text-xl font-semibold text-foreground mb-4">Threat Map</h2>
              <ThreatMap fullScreen />
            </div>
            <div className="soc-card p-6 rounded-lg">
              <h2 className="text-xl font-semibold text-foreground mb-4">Event Stream</h2>
              <EventStream />
            </div>
          </div>
        )}

        {activeView === 'agents' && (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-foreground mb-2">AI Agents</h2>
              <p className="text-muted-foreground">
                Monitor and manage autonomous security agents
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(agents).map(([name, agent]) => (
                <EnhancedAgentCard key={name} agent={agent} name={name} />
              ))}
            </div>
          </div>
        )}

        {activeView === 'network' && (
          <div className="soc-card p-6 rounded-lg h-[calc(100vh-200px)]">
            <h2 className="text-xl font-semibold text-foreground mb-4">3D Network Topology</h2>
            <NetworkTopology3D />
          </div>
        )}

        {activeView === 'mantis' && (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-foreground mb-2">Mantis Defense System</h2>
              <p className="text-muted-foreground">
                Advanced LLM attack detection and mitigation
              </p>
            </div>
            <EnhancedMantisCard />
          </div>
        )}

        {activeView === 'events' && (
          <div className="soc-card p-6 rounded-lg">
            <h2 className="text-xl font-semibold text-foreground mb-4">Security Events</h2>
            <EventStream />
          </div>
        )}
      </main>
    </div>
  )
}

export default EnhancedDashboard
