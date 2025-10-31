/**
 * Statistics Card Component
 */
import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

const StatsCard = ({ title, value, change, icon: Icon, color = 'primary' }) => {
  const colorClasses = {
    primary: 'text-soc-primary border-soc-primary/30',
    success: 'text-soc-success border-soc-success/30',
    danger: 'text-soc-danger border-soc-danger/30',
    warning: 'text-soc-warning border-soc-warning/30',
  }

  const isPositive = change && change.startsWith('+')

  return (
    <div className={`soc-card p-6 rounded-lg border-2 ${colorClasses[color]}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-400 mb-2">{title}</p>
          <h3 className={`text-3xl font-bold ${colorClasses[color].split(' ')[0]}`}>
            {value}
          </h3>
          {change && (
            <div className={`flex items-center space-x-1 mt-2 text-sm ${isPositive ? 'text-soc-success' : 'text-soc-danger'}`}>
              {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              <span>{change}</span>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-lg bg-gradient-to-br from-${color}/20 to-${color}/5`}>
          <Icon className={`w-8 h-8 ${colorClasses[color].split(' ')[0]}`} />
        </div>
      </div>
    </div>
  )
}

export default StatsCard
