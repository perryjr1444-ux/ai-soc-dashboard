/**
 * Enhanced Mantis Defense Metrics with Interactive Timeline
 */
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Shield, AlertTriangle, DollarSign, Zap, Target,
  ChevronDown, ChevronUp, Activity, Clock, TrendingUp
} from 'lucide-react'
import { useSocStore } from '../stores/socStore'

const MetricCard = ({ label, value, icon: Icon, color, subtitle }) => (
  <motion.div
    whileHover={{ scale: 1.05, y: -2 }}
    className="p-4 rounded-lg bg-card border border-border hover:border-accent transition-all"
  >
    <div className="flex items-center justify-between mb-2">
      <Icon className={`w-5 h-5 ${color}`} />
      {subtitle && (
        <span className="text-xs text-muted-foreground">{subtitle}</span>
      )}
    </div>
    <p className="text-2xl font-bold text-foreground mb-1">{value}</p>
    <p className="text-xs text-muted-foreground">{label}</p>
  </motion.div>
)

const AttackTimeline = ({ attacks = [] }) => {
  if (attacks.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <Activity className="w-8 h-8 mx-auto mb-2 opacity-50" />
        <p className="text-sm">No recent attacks</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {attacks.slice(-5).reverse().map((attack, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="flex items-start space-x-3 p-3 rounded-lg bg-card/50 border border-border hover:border-accent transition-all cursor-pointer"
        >
          <div className={`w-2 h-2 rounded-full mt-2 ${
            attack.blocked ? 'bg-success' : 'bg-danger'
          } animate-pulse`} />
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-medium text-foreground">
                {attack.type || 'Unknown'} Attack
              </span>
              <span className="text-xs text-muted-foreground">
                {attack.time || 'Just now'}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              {attack.blocked ? 'Blocked' : 'Detected'} •
              {attack.isLLM ? ' LLM-driven' : ' Human-driven'} •
              Confidence: {((attack.confidence || 0.5) * 100).toFixed(0)}%
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

const EnhancedMantisCard = ({ className = '' }) => {
  const { mantisMetrics } = useSocStore()
  const [isExpanded, setIsExpanded] = useState(false)
  const [selectedTab, setSelectedTab] = useState('overview')

  const successRate = (mantisMetrics.defenseSuccessRate * 100).toFixed(0)
  const dataSource = mantisMetrics.dataSource || 'simulated'

  // Calculate circumference for the circle
  const radius = 56
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - mantisMetrics.defenseSuccessRate)

  const metrics = [
    {
      label: 'Total Attacks',
      value: mantisMetrics.attacksDetected,
      icon: AlertTriangle,
      color: 'text-warning',
      subtitle: '+3 today'
    },
    {
      label: 'Blocked',
      value: mantisMetrics.attacksBlocked,
      icon: Shield,
      color: 'text-success',
      subtitle: `${successRate}% rate`
    },
    {
      label: 'LLM Attacks',
      value: mantisMetrics.llmAttacks,
      icon: Target,
      color: 'text-danger',
      subtitle: 'AI-driven'
    },
    {
      label: 'Cost Inflicted',
      value: `$${mantisMetrics.costToAttacker.toFixed(2)}`,
      icon: DollarSign,
      color: 'text-success',
      subtitle: `${mantisMetrics.apiCallsBurned} calls`
    },
  ]

  return (
    <motion.div
      layout
      className={`soc-card p-6 rounded-lg h-full ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <motion.div
            animate={{ rotate: mantisMetrics.tarpitActive ? 360 : 0 }}
            transition={{ duration: 2, repeat: mantisMetrics.tarpitActive ? Infinity : 0 }}
          >
            <Shield className="w-6 h-6 text-info" />
          </motion.div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Mantis Defense</h2>
            <p className="text-xs text-muted-foreground flex items-center space-x-1 mt-0.5">
              <Activity className="w-3 h-3" />
              <span>
                {dataSource === 'mantis_mcp_real' ? 'Live Data' : 'Demo Mode'}
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {mantisMetrics.tarpitActive && (
            <motion.span
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="px-3 py-1 bg-danger/20 text-danger text-xs font-semibold rounded-full border border-danger/30"
            >
              TARPIT ACTIVE
            </motion.span>
          )}

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 rounded-lg bg-accent hover:bg-accent/80 transition-colors"
          >
            {isExpanded ? (
              <ChevronUp className="w-5 h-5 text-accent-foreground" />
            ) : (
              <ChevronDown className="w-5 h-5 text-accent-foreground" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Success Rate Circle */}
      <div className="flex justify-center mb-6">
        <div className="relative w-40 h-40">
          <svg className="w-full h-full transform -rotate-90">
            {/* Background circle */}
            <circle
              cx="80"
              cy="80"
              r={radius}
              fill="none"
              stroke="hsl(223 47% 11%)"
              strokeWidth="10"
            />
            {/* Progress circle */}
            <motion.circle
              cx="80"
              cy="80"
              r={radius}
              fill="none"
              stroke="hsl(142 71% 45%)"
              strokeWidth="10"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </svg>

          {/* Center text */}
          <div className="absolute inset-0 flex items-center justify-center flex-col">
            <motion.span
              key={successRate}
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-4xl font-bold text-success"
            >
              {successRate}%
            </motion.span>
            <span className="text-xs text-muted-foreground mt-1">Defense Rate</span>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {metrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Expanded Section */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            {/* Tabs */}
            <div className="flex space-x-2 mb-4 border-b border-border pb-3">
              {['overview', 'timeline', 'stats'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSelectedTab(tab)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedTab === tab
                      ? 'bg-accent text-accent-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
              {selectedTab === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-3"
                >
                  <div className="p-4 rounded-lg bg-card border border-border">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Threat Level</span>
                      <span className={`text-sm font-bold ${
                        successRate > 70 ? 'text-success' :
                        successRate > 40 ? 'text-warning' :
                        'text-danger'
                      }`}>
                        {successRate > 70 ? 'LOW' : successRate > 40 ? 'MODERATE' : 'HIGH'}
                      </span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full ${
                          successRate > 70 ? 'bg-success' :
                          successRate > 40 ? 'bg-warning' :
                          'bg-danger'
                        }`}
                        initial={{ width: 0 }}
                        animate={{ width: `${100 - successRate}%` }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg bg-card border border-border">
                      <Clock className="w-4 h-4 text-info mb-2" />
                      <p className="text-lg font-bold text-foreground">24/7</p>
                      <p className="text-xs text-muted-foreground">Active Protection</p>
                    </div>
                    <div className="p-3 rounded-lg bg-card border border-border">
                      <TrendingUp className="w-4 h-4 text-success mb-2" />
                      <p className="text-lg font-bold text-foreground">{mantisMetrics.apiCallsBurned}</p>
                      <p className="text-xs text-muted-foreground">Resources Wasted</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {selectedTab === 'timeline' && (
                <motion.div
                  key="timeline"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <AttackTimeline attacks={mantisMetrics.recentAttacks || []} />
                </motion.div>
              )}

              {selectedTab === 'stats' && (
                <motion.div
                  key="stats"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-3"
                >
                  <div className="p-4 rounded-lg bg-card border border-border">
                    <p className="text-sm text-muted-foreground mb-3">Attack Distribution</p>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-foreground">LLM-driven</span>
                        <span className="font-bold text-danger">
                          {mantisMetrics.llmAttacks} ({((mantisMetrics.llmAttacks / mantisMetrics.attacksDetected) * 100 || 0).toFixed(0)}%)
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-foreground">Human-driven</span>
                        <span className="font-bold text-info">
                          {mantisMetrics.humanAttacks} ({((mantisMetrics.humanAttacks / mantisMetrics.attacksDetected) * 100 || 0).toFixed(0)}%)
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Data Source Badge */}
      <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <div className={`w-2 h-2 rounded-full ${
            dataSource === 'mantis_mcp_real' ? 'bg-success' : 'bg-warning'
          } animate-pulse`} />
          <span>
            {dataSource === 'mantis_mcp_real' ? 'Real-time MCP data' : 'Simulation mode'}
          </span>
        </div>
        <span className="text-xs text-muted-foreground">
          Updated {new Date().toLocaleTimeString()}
        </span>
      </div>
    </motion.div>
  )
}

export default EnhancedMantisCard
