/**
 * Geographic Threat Map Component
 * Real-time visualization of threat origins
 */
import React, { useEffect, useRef, useState } from 'react'
import { useSocStore } from '../stores/socStore'
import * as d3 from 'd3'
import { MapPin, AlertTriangle } from 'lucide-react'

const ThreatMap = ({ fullScreen = false }) => {
  const svgRef = useRef()
  const { threats } = useSocStore()
  const [recentThreats, setRecentThreats] = useState([])

  // Country coordinates (major threat origins)
  const countryCoords = {
    US: { lat: 37.0902, lon: -95.7129 },
    CN: { lat: 35.8617, lon: 104.1954 },
    RU: { lat: 61.5240, lon: 105.3188 },
    IR: { lat: 32.4279, lon: 53.6880 },
    KP: { lat: 40.3399, lon: 127.5101 },
    BR: { lat: -14.2350, lon: -51.9253 },
    IN: { lat: 20.5937, lon: 78.9629 },
    DE: { lat: 51.1657, lon: 10.4515 },
    UK: { lat: 55.3781, lon: -3.4360 },
    FR: { lat: 46.2276, lon: 2.2137 },
  }

  useEffect(() => {
    setRecentThreats(threats.slice(0, 10))
  }, [threats])

  useEffect(() => {
    if (!svgRef.current || recentThreats.length === 0) return

    const width = svgRef.current.clientWidth
    const height = fullScreen ? 600 : 400

    // Clear previous content
    d3.select(svgRef.current).selectAll('*').remove()

    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height)

    // Create projection
    const projection = d3.geoMercator()
      .scale(width / 6)
      .center([0, 20])
      .translate([width / 2, height / 2])

    // Draw world map outline
    svg.append('rect')
      .attr('width', width)
      .attr('height', height)
      .attr('fill', '#0a0e27')

    // Draw grid
    for (let i = 0; i < width; i += 50) {
      svg.append('line')
        .attr('x1', i).attr('y1', 0)
        .attr('x2', i).attr('y2', height)
        .attr('stroke', 'rgba(0, 255, 255, 0.05)')
        .attr('stroke-width', 1)
    }
    for (let i = 0; i < height; i += 50) {
      svg.append('line')
        .attr('x1', 0).attr('y1', i)
        .attr('x2', width).attr('y2', i)
        .attr('stroke', 'rgba(0, 255, 255, 0.05)')
        .attr('stroke-width', 1)
    }

    // Plot threats
    recentThreats.forEach((threat, index) => {
      const coords = countryCoords[threat.source_country]
      if (!coords) return

      const [x, y] = projection([coords.lon, coords.lat])

      // Animated circle pulse
      const circle = svg.append('circle')
        .attr('cx', x)
        .attr('cy', y)
        .attr('r', 0)
        .attr('fill', threat.severity === 'critical' ? '#ff006e' : threat.severity === 'high' ? '#fbbf24' : '#00ff41')
        .attr('opacity', 0.8)

      circle.transition()
        .duration(1000)
        .attr('r', 8)
        .transition()
        .duration(2000)
        .attr('r', 12)
        .attr('opacity', 0)
        .remove()

      // Threat marker
      svg.append('circle')
        .attr('cx', x)
        .attr('cy', y)
        .attr('r', 5)
        .attr('fill', threat.severity === 'critical' ? '#ff006e' : '#00ff41')
        .attr('stroke', '#fff')
        .attr('stroke-width', 2)
        .style('cursor', 'pointer')
        .on('mouseover', function() {
          d3.select(this)
            .transition()
            .attr('r', 8)
        })
        .on('mouseout', function() {
          d3.select(this)
            .transition()
            .attr('r', 5)
        })
    })

  }, [recentThreats, fullScreen])

  return (
    <div className="soc-card p-6 rounded-lg">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <MapPin className="w-5 h-5 text-soc-primary" />
          <h2 className="text-xl font-semibold">Global Threat Map</h2>
        </div>
        <span className="text-sm text-gray-400">
          {recentThreats.length} recent threats
        </span>
      </div>

      <div className="bg-soc-bg/50 rounded-lg p-4">
        <svg ref={svgRef} className="w-full"></svg>
      </div>

      {/* Threat Legend */}
      <div className="mt-4 flex items-center justify-between text-sm">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-soc-danger"></div>
            <span className="text-gray-400">Critical</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-soc-warning"></div>
            <span className="text-gray-400">High</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-soc-success"></div>
            <span className="text-gray-400">Medium/Low</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ThreatMap
