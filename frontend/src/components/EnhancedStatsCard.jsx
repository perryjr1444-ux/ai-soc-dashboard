/**
 * Enhanced Statistics Card Component with Sparklines and Interactions
 */
import React, { useState } from 'react'
import { TrendingUp, TrendingDown, ChevronRight, Activity } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const Sparkline = ({ data, color = '#3b82f6' }) => {
  if (!data || data.length === 0) return null

  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1

  const points = data.map((value, i) => {
    const x = (i / (data.length - 1)) * 100
    const y = 100 - ((value - min) / range) * 100
    return `${x},${y}`
  }).join(' ')

  return (
    <svg className="w-full h-12 mt-3" viewBox="0 0 100 100" preserveAspectRatio="none">
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
        opacity="0.6"
      />
      <polyline
        points={`0,100 ${points} 100,100`}
        fill={color}
        opacity="0.1"
      />
    </svg>
  )
}

const EnhancedStatsCard = ({
  title,
  value,
  change,
  icon: Icon,
  color = 'primary',
  sparklineData = [],
  subtitle,
  onClick,
  badge,
  trend = 'neutral'
}) => {
  const [isHovered, setIsHovered] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  const colorConfig = {
    primary: {
      text: 'text-info',
      border: 'border-info/30',
      bg: 'bg-info/10',
      glow: 'shadow-glow-blue',
      sparkline: 'hsl(199 89% 48%)'
    },
    success: {
      text: 'text-success',
      border: 'border-success/30',
      bg: 'bg-success/10',
      glow: 'shadow-glow-green',
      sparkline: 'hsl(142 71% 45%)'
    },
    danger: {
      text: 'text-danger',
      border: 'border-danger/30',
      bg: 'bg-danger/10',
      glow: 'shadow-glow-amber',
      sparkline: 'hsl(0 63% 51%)'
    },
    warning: {
      text: 'text-warning',
      border: 'border-warning/30',
      bg: 'bg-warning/10',
      glow: 'shadow-glow-amber',
      sparkline: 'hsl(38 92% 50%)'
    },
  }

  const config = colorConfig[color]
  const isPositive = change && (change.startsWith('+') || trend === 'up')
  const hasInteraction = onClick || sparklineData.length > 0

  const handleClick = () => {
    if (onClick) {
      onClick()
    } else if (sparklineData.length > 0) {
      setIsExpanded(!isExpanded)
    }
  }

  return (
    <motion.div
      whileHover={hasInteraction ? { y: -4, scale: 1.02 } : {}}
      whileTap={hasInteraction ? { scale: 0.98 } : {}}
      onClick={handleClick}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`
        soc-card p-6 rounded-lg border-2 ${config.border}
        ${hasInteraction ? 'cursor-pointer' : ''}
        ${isHovered && hasInteraction ? config.glow : ''}
        transition-all duration-300
        relative overflow-hidden
      `}
    >
      {/* Badge */}
      {badge && (
        <div className="absolute top-3 right-3">
          <span className={`px-2 py-1 ${config.bg} ${config.text} text-xs font-semibold rounded-full`}>
            {badge}
          </span>
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <p className="text-sm text-muted-foreground font-medium">{title}</p>
            {hasInteraction && (
              <motion.div
                animate={{ x: isHovered ? 3 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </motion.div>
            )}
          </div>

          <div className="flex items-baseline space-x-2">
            <h3 className={`text-4xl font-bold ${config.text} tabular-nums`}>
              {value}
            </h3>
            {subtitle && (
              <span className="text-sm text-muted-foreground">{subtitle}</span>
            )}
          </div>

          {/* Change Indicator */}
          {change && (
            <div className={`flex items-center space-x-1 mt-3 text-sm font-medium ${
              isPositive ? 'text-success' : 'text-danger'
            }`}>
              {isPositive ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              <span>{change}</span>
              <span className="text-xs text-muted-foreground ml-1">vs last hour</span>
            </div>
          )}
        </div>

        {/* Icon */}
        <motion.div
          className={`p-3 rounded-xl ${config.bg} relative`}
          animate={{
            scale: isHovered ? 1.1 : 1,
            rotate: isHovered ? 5 : 0
          }}
          transition={{ duration: 0.2 }}
        >
          <Icon className={`w-8 h-8 ${config.text}`} />
          {trend === 'up' && (
            <motion.div
              className="absolute -top-1 -right-1 w-2 h-2 bg-success rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          )}
        </motion.div>
      </div>

      {/* Sparkline */}
      {sparklineData.length > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{
            opacity: isExpanded ? 1 : 0.6,
            height: isExpanded ? 80 : 48
          }}
          transition={{ duration: 0.3 }}
          className="relative"
        >
          <div className="absolute top-0 right-0 text-xs text-muted-foreground flex items-center space-x-1">
            <Activity className="w-3 h-3" />
            <span>24h trend</span>
          </div>
          <Sparkline data={sparklineData} color={config.sparkline} />
        </motion.div>
      )}

      {/* Expanded Details */}
      <AnimatePresence>
        {isExpanded && sparklineData.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-4 pt-4 border-t border-border"
          >
            <div className="grid grid-cols-3 gap-3 text-xs">
              <div>
                <p className="text-muted-foreground mb-1">Peak</p>
                <p className={`font-bold ${config.text}`}>
                  {Math.max(...sparklineData)}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Average</p>
                <p className="font-bold text-foreground">
                  {(sparklineData.reduce((a, b) => a + b, 0) / sparklineData.length).toFixed(1)}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Low</p>
                <p className="font-bold text-muted-foreground">
                  {Math.min(...sparklineData)}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hover Effect Overlay */}
      {hasInteraction && (
        <motion.div
          className={`absolute inset-0 ${config.bg} pointer-events-none`}
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 0.05 : 0 }}
          transition={{ duration: 0.2 }}
        />
      )}
    </motion.div>
  )
}

export default EnhancedStatsCard
