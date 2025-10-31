/**
 * Mantis Defense Metrics Component
 * Shows real-time Mantis honeypot and defense statistics
 */
import React from 'react'
import { useSocStore } from '../stores/socStore'
import { Shield, AlertTriangle, DollarSign, Zap, Target } from 'lucide-react'

const MantisMetrics = ({ expanded = false }) => {
  const { mantisMetrics } = useSocStore()

  const metrics = [
    {
      label: 'Attacks Detected',
      value: mantisMetrics.attacksDetected,
      icon: AlertTriangle,
      color: 'text-soc-warning',
    },
    {
      label: 'Attacks Blocked',
      value: mantisMetrics.attacksBlocked,
      icon: Shield,
      color: 'text-soc-success',
    },
    {
      label: 'LLM Attacks',
      value: mantisMetrics.llmAttacks,
      icon: Target,
      color: 'text-soc-danger',
    },
    {
      label: 'Human Attacks',
      value: mantisMetrics.humanAttacks,
      icon: Target,
      color: 'text-soc-primary',
    },
    {
      label: 'API Calls Burned',
      value: mantisMetrics.apiCallsBurned,
      icon: Zap,
      color: 'text-soc-warning',
    },
    {
      label: 'Cost to Attacker',
      value: `$${mantisMetrics.costToAttacker.toFixed(2)}`,
      icon: DollarSign,
      color: 'text-soc-success',
    },
  ]

  const successRate = (mantisMetrics.defenseSuccessRate * 100).toFixed(0)

  return (
    <div className="soc-card p-6 rounded-lg h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Shield className="w-5 h-5 text-soc-primary" />
          <h2 className="text-xl font-semibold">Mantis Defense</h2>
        </div>
        {mantisMetrics.tarpitActive && (
          <span className="px-3 py-1 bg-soc-danger/20 text-soc-danger text-xs font-semibold rounded-full animate-pulse">
            TARPIT ACTIVE
          </span>
        )}
      </div>

      {/* Success Rate Circle */}
      <div className="flex justify-center mb-6">
        <div className="relative w-32 h-32">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="56"
              fill="none"
              stroke="#1a1f3a"
              strokeWidth="8"
            />
            <circle
              cx="64"
              cy="64"
              r="56"
              fill="none"
              stroke="#00ff41"
              strokeWidth="8"
              strokeDasharray={`${2 * Math.PI * 56}`}
              strokeDashoffset={`${2 * Math.PI * 56 * (1 - mantisMetrics.defenseSuccessRate)}`}
              strokeLinecap="round"
              className="transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center flex-col">
            <span className="text-3xl font-bold text-soc-success">{successRate}%</span>
            <span className="text-xs text-gray-400">Success Rate</span>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-4">
        {metrics.map((metric, index) => (
          <div key={index} className="bg-soc-bg/50 p-4 rounded-lg border border-soc-border">
            <div className="flex items-center space-x-2 mb-2">
              <metric.icon className={`w-4 h-4 ${metric.color}`} />
              <span className="text-xs text-gray-400">{metric.label}</span>
            </div>
            <div className={`text-2xl font-bold ${metric.color}`}>
              {metric.value}
            </div>
          </div>
        ))}
      </div>

      {/* Defense Status */}
      <div className="mt-6 p-4 bg-gradient-to-r from-soc-success/10 to-soc-primary/10 rounded-lg border border-soc-success/30">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-300">Defense Status</span>
          <span className="text-sm font-semibold text-soc-success">OPERATIONAL</span>
        </div>
        <div className="mt-2 text-xs text-gray-400">
          All honeypot services active • LLM detection enabled
        </div>
      </div>
    </div>
  )
}

export default MantisMetrics
