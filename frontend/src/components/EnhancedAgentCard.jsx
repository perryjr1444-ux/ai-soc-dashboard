/**
 * Enhanced Agent Card with Performance Graphs and Status History
 */
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Activity, Cpu, MemoryStick, CheckCircle, AlertCircle,
  Clock, TrendingUp, ChevronDown, ChevronUp, Zap
} from 'lucide-react'

const MiniChart = ({ data, label, color }) => {
  if (!data || data.length === 0) return null

  const max = Math.max(...data, 1)
  const points = data.map((value, i) => {
    const x = (i / (data.length - 1)) * 80
    const y = 30 - (value / max) * 25
    return `${x},${y}`
  }).join(' ')

  return (
    <div className="flex-1">
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      <svg className="w-full h-8" viewBox="0 0 80 30">
        <polyline
          points={points}
          fill="none"
          stroke={color}
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
        <polyline
          points={`0,30 ${points} 80,30`}
          fill={color}
          opacity="0.1"
        />
      </svg>
      <p className="text-xs font-bold text-foreground mt-1">
        {data[data.length - 1]}%
      </p>
    </div>
  )
}

const AgentStatusBadge = ({ status }) => {
  const statusConfig = {
    active: {
      icon: CheckCircle,
      color: 'text-success',
      bg: 'bg-success/20',
      border: 'border-success/30',
      label: 'Active'
    },
    idle: {
      icon: Clock,
      color: 'text-info',
      bg: 'bg-info/20',
      border: 'border-info/30',
      label: 'Idle'
    },
    busy: {
      icon: Activity,
      color: 'text-warning',
      bg: 'bg-warning/20',
      border: 'border-warning/30',
      label: 'Busy'
    },
    error: {
      icon: AlertCircle,
      color: 'text-danger',
      bg: 'bg-danger/20',
      border: 'border-danger/30',
      label: 'Error'
    }
  }

  const config = statusConfig[status] || statusConfig.idle
  const Icon = config.icon

  return (
    <div className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-full ${config.bg} border ${config.border}`}>
      <Icon className={`w-3.5 h-3.5 ${config.color}`} />
      <span className={`text-xs font-medium ${config.color}`}>{config.label}</span>
    </div>
  )
}

const EnhancedAgentCard = ({ agent, name }) => {
  const [isExpanded, setIsExpanded] = useState(false)

  // Generate some historical data for demo
  const cpuHistory = agent.cpuHistory || Array.from({ length: 10 }, () =>
    Math.floor(Math.random() * 30) + agent.cpu
  )
  const memoryHistory = agent.memoryHistory || Array.from({ length: 10 }, () =>
    Math.floor(Math.random() * 20) + agent.memory
  )

  const getAgentIcon = (name) => {
    const icons = {
      code_analyzer: '🔍',
      threat_hunter: '🎯',
      incident_responder: '🚨',
      vuln_scanner: '🔎',
      mantis_defense: '🛡️',
      network_monitor: '🌐'
    }
    return icons[name] || '🤖'
  }

  const getAgentColor = (name) => {
    const colors = {
      code_analyzer: 'hsl(199 89% 48%)',
      threat_hunter: 'hsl(142 71% 45%)',
      incident_responder: 'hsl(0 63% 51%)',
      vuln_scanner: 'hsl(38 92% 50%)',
      mantis_defense: 'hsl(199 89% 48%)',
      network_monitor: 'hsl(142 71% 45%)'
    }
    return colors[name] || 'hsl(199 89% 48%)'
  }

  return (
    <motion.div
      layout
      whileHover={{ scale: 1.02, y: -4 }}
      className="soc-card p-5 rounded-lg border border-border hover:border-accent transition-all cursor-pointer"
      onClick={() => setIsExpanded(!isExpanded)}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <motion.div
            className="text-3xl"
            animate={{
              scale: agent.status === 'active' ? [1, 1.1, 1] : 1
            }}
            transition={{
              repeat: agent.status === 'active' ? Infinity : 0,
              duration: 2
            }}
          >
            {getAgentIcon(name)}
          </motion.div>
          <div>
            <h3 className="text-base font-semibold text-foreground">
              {name.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              {agent.tasks} tasks completed
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end space-y-2">
          <AgentStatusBadge status={agent.status} />
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          </motion.div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="p-2.5 rounded-lg bg-card border border-border">
          <div className="flex items-center space-x-1.5 mb-1">
            <Cpu className="w-3.5 h-3.5 text-info" />
            <span className="text-xs text-muted-foreground">CPU</span>
          </div>
          <p className="text-lg font-bold text-foreground">{agent.cpu}%</p>
        </div>
        <div className="p-2.5 rounded-lg bg-card border border-border">
          <div className="flex items-center space-x-1.5 mb-1">
            <MemoryStick className="w-3.5 h-3.5 text-warning" />
            <span className="text-xs text-muted-foreground">RAM</span>
          </div>
          <p className="text-lg font-bold text-foreground">{agent.memory}%</p>
        </div>
        <div className="p-2.5 rounded-lg bg-card border border-border">
          <div className="flex items-center space-x-1.5 mb-1">
            <Zap className="w-3.5 h-3.5 text-success" />
            <span className="text-xs text-muted-foreground">Resp</span>
          </div>
          <p className="text-lg font-bold text-foreground">{agent.responseTime}ms</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="text-muted-foreground">Efficiency</span>
          <span className="font-bold text-foreground">
            {Math.floor((100 - (agent.cpu + agent.memory) / 2))}%
          </span>
        </div>
        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-success to-info"
            initial={{ width: 0 }}
            animate={{ width: `${100 - (agent.cpu + agent.memory) / 2}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Expanded Details */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pt-4 border-t border-border space-y-4">
              {/* Performance Graphs */}
              <div className="flex space-x-3">
                <MiniChart
                  data={cpuHistory}
                  label="CPU History"
                  color={getAgentColor(name)}
                />
                <MiniChart
                  data={memoryHistory}
                  label="Memory History"
                  color="hsl(38 92% 50%)"
                />
              </div>

              {/* Detailed Stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-card border border-border">
                  <p className="text-xs text-muted-foreground mb-1">Uptime</p>
                  <p className="text-sm font-bold text-foreground">24h 32m</p>
                </div>
                <div className="p-3 rounded-lg bg-card border border-border">
                  <p className="text-xs text-muted-foreground mb-1">Last Active</p>
                  <p className="text-sm font-bold text-foreground">2m ago</p>
                </div>
              </div>

              {/* Recent Tasks */}
              <div>
                <p className="text-xs text-muted-foreground mb-2">Recent Tasks</p>
                <div className="space-y-2">
                  {['Scan completed', 'Threat analyzed', 'Report generated'].map((task, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center space-x-2 text-xs"
                    >
                      <CheckCircle className="w-3 h-3 text-success flex-shrink-0" />
                      <span className="text-foreground">{task}</span>
                      <span className="text-muted-foreground ml-auto">{i + 1}m ago</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default EnhancedAgentCard
