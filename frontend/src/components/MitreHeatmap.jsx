/**
 * MITRE ATT&CK Heatmap Component
 * Interactive visualization of attack techniques
 */
import React, { useState, useEffect } from 'react'
import { useSocStore } from '../stores/socStore'
import { Grid, AlertCircle } from 'lucide-react'

const MitreHeatmap = () => {
  const { threats } = useSocStore()
  const [techniqueCount, setTechniqueCount] = useState({})

  // MITRE ATT&CK tactics (simplified)
  const tactics = [
    { id: 'TA0001', name: 'Initial Access' },
    { id: 'TA0002', name: 'Execution' },
    { id: 'TA0003', name: 'Persistence' },
    { id: 'TA0004', name: 'Privilege Escalation' },
    { id: 'TA0005', name: 'Defense Evasion' },
    { id: 'TA0006', name: 'Credential Access' },
    { id: 'TA0007', name: 'Discovery' },
    { id: 'TA0008', name: 'Lateral Movement' },
  ]

  useEffect(() => {
    // Count technique occurrences
    const counts = {}
    threats.forEach(threat => {
      if (threat.mitre_technique) {
        counts[threat.mitre_technique] = (counts[threat.mitre_technique] || 0) + 1
      }
    })
    setTechniqueCount(counts)
  }, [threats])

  // Generate mock techniques for each tactic (4 per tactic)
  const getTechniquesForTactic = (tacticId) => {
    const tacticNum = parseInt(tacticId.replace('TA', ''))
    return Array.from({ length: 4 }, (_, i) => {
      const techNum = tacticNum * 100 + (i + 1) * 10
      const techId = `T${techNum}`
      const count = techniqueCount[techId] || 0
      return { id: techId, count }
    })
  }

  const getHeatColor = (count) => {
    if (count === 0) return 'bg-soc-bg/50'
    if (count <= 2) return 'bg-soc-success/30'
    if (count <= 5) return 'bg-soc-warning/50'
    return 'bg-soc-danger/70'
  }

  return (
    <div className="soc-card p-6 rounded-lg">
      <div className="flex items-center space-x-2 mb-6">
        <Grid className="w-5 h-5 text-soc-primary" />
        <h2 className="text-xl font-semibold">MITRE ATT&CK Heatmap</h2>
      </div>

      <div className="overflow-x-auto">
        <div className="grid grid-cols-8 gap-2 min-w-max">
          {tactics.map(tactic => (
            <div key={tactic.id} className="space-y-2">
              <div className="text-xs font-semibold text-center p-2 bg-soc-bg/50 rounded-lg border border-soc-border">
                {tactic.name}
              </div>
              {getTechniquesForTactic(tactic.id).map(technique => (
                <div
                  key={technique.id}
                  className={`p-3 rounded-lg ${getHeatColor(technique.count)} border border-soc-border hover:border-soc-primary transition-all cursor-pointer group relative`}
                  title={`${technique.id}: ${technique.count} detections`}
                >
                  <div className="text-xs font-mono text-center">{technique.id}</div>
                  <div className="text-xs text-center font-bold mt-1">{technique.count}</div>

                  {/* Tooltip */}
                  <div className="absolute hidden group-hover:block bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-soc-card border border-soc-primary rounded-lg shadow-lg z-10 whitespace-nowrap">
                    <div className="text-xs">
                      <div className="font-bold">{technique.id}</div>
                      <div className="text-gray-400">{technique.count} detections</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 flex items-center justify-between text-xs">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded bg-soc-bg/50 border border-soc-border"></div>
            <span className="text-gray-400">None</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded bg-soc-success/30"></div>
            <span className="text-gray-400">1-2</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded bg-soc-warning/50"></div>
            <span className="text-gray-400">3-5</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded bg-soc-danger/70"></div>
            <span className="text-gray-400">6+</span>
          </div>
        </div>
        <span className="text-gray-400">{Object.keys(techniqueCount).length} unique techniques</span>
      </div>
    </div>
  )
}

export default MitreHeatmap
