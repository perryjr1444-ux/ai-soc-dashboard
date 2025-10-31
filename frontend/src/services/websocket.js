/**
 * WebSocket service for real-time SOC data
 */
import { io } from 'socket.io-client'

class WebSocketService {
  constructor() {
    this.socket = null
    this.listeners = new Map()
    this.reconnectAttempts = 0
    this.maxReconnectAttempts = 5
  }

  connect() {
    // Use Socket.IO client for WebSocket connection
    this.socket = io('ws://localhost:8000', {
      transports: ['websocket'],
      path: '/ws',
    })

    this.socket.on('connect', () => {
      console.log('✅ WebSocket connected')
      this.reconnectAttempts = 0
      this.emit('connection_status', { connected: true })
    })

    this.socket.on('disconnect', () => {
      console.log('❌ WebSocket disconnected')
      this.emit('connection_status', { connected: false })
      this.attemptReconnect()
    })

    this.socket.on('message', (data) => {
      const message = JSON.parse(data)
      this.handleMessage(message)
    })

    // Fallback to native WebSocket if Socket.IO fails
    if (!this.socket.connected) {
      this.connectNative()
    }
  }

  connectNative() {
    this.ws = new WebSocket('ws://localhost:8000/ws')

    this.ws.onopen = () => {
      console.log('✅ Native WebSocket connected')
      this.reconnectAttempts = 0
      this.emit('connection_status', { connected: true })
    }

    this.ws.onclose = () => {
      console.log('❌ Native WebSocket disconnected')
      this.emit('connection_status', { connected: false })
      this.attemptReconnect()
    }

    this.ws.onmessage = (event) => {
      const message = JSON.parse(event.data)
      this.handleMessage(message)
    }

    this.ws.onerror = (error) => {
      console.error('WebSocket error:', error)
    }
  }

  handleMessage(message) {
    const { type, data } = message

    switch (type) {
      case 'threat_detected':
        this.emit('threat', data)
        break
      case 'agent_status':
        this.emit('agent_update', data)
        break
      case 'mantis_metrics':
        this.emit('mantis', data)
        break
      case 'incident':
        this.emit('incident', data)
        break
      default:
        console.log('Unknown message type:', type)
    }
  }

  attemptReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++
      const delay = Math.min(1000 * Math.pow(2, this.reconnectAttempts), 10000)
      console.log(`Reconnecting in ${delay}ms (attempt ${this.reconnectAttempts})`)
      setTimeout(() => this.connect(), delay)
    } else {
      console.error('Max reconnection attempts reached')
      this.emit('connection_failed', {})
    }
  }

  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, [])
    }
    this.listeners.get(event).push(callback)
  }

  off(event, callback) {
    if (this.listeners.has(event)) {
      const callbacks = this.listeners.get(event)
      const index = callbacks.indexOf(callback)
      if (index > -1) {
        callbacks.splice(index, 1)
      }
    }
  }

  emit(event, data) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).forEach(callback => callback(data))
    }
  }

  send(message) {
    if (this.socket && this.socket.connected) {
      this.socket.emit('message', JSON.stringify(message))
    } else if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(message))
    } else {
      console.warn('WebSocket not connected, message not sent:', message)
    }
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect()
    }
    if (this.ws) {
      this.ws.close()
    }
  }
}

export const wsService = new WebSocketService()
export default wsService
