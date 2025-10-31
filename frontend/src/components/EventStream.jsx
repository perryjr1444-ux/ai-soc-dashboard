/**
 * Real-Time Event Stream Component
 * Live security event log with filtering
 */
import React, { useState, useEffect, useRef } from 'react'
import { useSocStore } from '../stores/socStore'
import { Eye, Search, Filter, Download } from 'lucide-react'

const EventStream = ({ expanded = false, filter = null }) => {
  const { events } = useSocStore()
  const [searchTerm, setSearchTerm] = useState('')
  const [severityFilter, setSeverityFilter] = useState('all')
  const streamRef = useRef()

  const filteredEvents = events.filter(event => {
    if (filter && event.type !== filter) return false
    if (severityFilter !== 'all' && event.severity !== severityFilter) return false
    if (searchTerm && !event.message.toLowerCase().includes(searchTerm.toLowerCase())) return false
    return true
  })

  useEffect(() => {
    // Auto-scroll to bottom on new events
    if (streamRef.current) {
      streamRef.current.scrollTop = streamRef.current.scrollHeight
    }
  }, [events])

  const severityColors = {
    critical: 'severity-critical',
    high: 'severity-high',
    medium: 'severity-medium',
    low: 'severity-low',
    info: 'severity-info',
  }

  return (
    <div className="soc-card p-6 rounded-lg h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Eye className="w-5 h-5 text-soc-primary" />
          <h2 className="text-xl font-semibold">Event Stream</h2>
          <span className="text-sm text-gray-400">({filteredEvents.length})</span>
        </div>
        <button className="p-2 rounded-lg bg-soc-bg/50 hover:bg-soc-bg transition-all">
          <Download className="w-4 h-4 text-gray-400" />
        </button>
      </div>

      {/* Filters */}
      <div className="flex space-x-2 mb-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search events..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-soc-bg/50 border border-soc-border rounded-lg text-sm focus:outline-none focus:border-soc-primary transition-all"
          />
        </div>
        <select
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value)}
          className="px-4 py-2 bg-soc-bg/50 border border-soc-border rounded-lg text-sm focus:outline-none focus:border-soc-primary transition-all"
        >
          <option value="all">All Severities</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
          <option value="info">Info</option>
        </select>
      </div>

      {/* Event List */}
      <div
        ref={streamRef}
        className={`flex-1 bg-soc-bg/50 rounded-lg p-4 overflow-y-auto space-y-2 font-mono text-sm ${expanded ? 'h-96' : 'h-64'}`}
        style={{ scrollbarWidth: 'thin' }}
      >
        {filteredEvents.length === 0 ? (
          <div className="flex items-center justify-center h-full text-gray-500">
            No events to display
          </div>
        ) : (
          filteredEvents.map((event) => (
            <div
              key={event.id}
              className={`p-3 rounded border-l-4 ${severityColors[event.severity]} bg-soc-card/30 hover:bg-soc-card/50 transition-all cursor-pointer`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className={`text-xs font-semibold uppercase px-2 py-0.5 rounded ${severityColors[event.severity]}`}>
                      {event.severity}
                    </span>
                    <span className="text-xs text-gray-500">
                      {new Date(event.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="text-sm">{event.message}</p>
                  {event.data && (
                    <details className="mt-2">
                      <summary className="text-xs text-gray-400 cursor-pointer hover:text-soc-primary">
                        View Details
                      </summary>
                      <pre className="mt-2 text-xs bg-soc-bg p-2 rounded overflow-x-auto">
                        {JSON.stringify(event.data, null, 2)}
                      </pre>
                    </details>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default EventStream
