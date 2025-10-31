/**
 * 3D Network Topology Visualization
 * Interactive Three.js network graph
 */
import React, { useRef, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Text, Sphere, Line } from '@react-three/drei'
import * as THREE from 'three'
import { Network } from 'lucide-react'

// Network node component
function NetworkNode({ position, label, type, active }) {
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current && active) {
      meshRef.current.rotation.y += 0.01
    }
  })

  const getColor = () => {
    if (hovered) return '#00ffff'
    if (active) return '#ff006e'
    if (type === 'server') return '#00ff41'
    if (type === 'firewall') return '#fbbf24'
    return '#ffffff'
  }

  return (
    <group position={position}>
      <Sphere
        ref={meshRef}
        args={[0.5, 32, 32]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial
          color={getColor()}
          emissive={getColor()}
          emissiveIntensity={active ? 0.5 : 0.2}
          roughness={0.5}
          metalness={0.8}
        />
      </Sphere>
      <Text
        position={[0, 1, 0]}
        fontSize={0.3}
        color={getColor()}
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>
    </group>
  )
}

// Network connection line
function NetworkConnection({ start, end, active }) {
  const points = [new THREE.Vector3(...start), new THREE.Vector3(...end)]

  return (
    <Line
      points={points}
      color={active ? '#ff006e' : '#00ffff'}
      lineWidth={active ? 2 : 1}
      opacity={active ? 0.8 : 0.3}
      transparent
    />
  )
}

// Main scene component
function NetworkScene() {
  const [activeNode, setActiveNode] = useState(0)

  // Mock network topology data
  const nodes = [
    { id: 1, label: 'Firewall', position: [0, 0, 0], type: 'firewall' },
    { id: 2, label: 'DMZ', position: [3, 0, 0], type: 'server' },
    { id: 3, label: 'Web-1', position: [6, 2, 0], type: 'server' },
    { id: 4, label: 'Web-2', position: [6, -2, 0], type: 'server' },
    { id: 5, label: 'DB-1', position: [9, 0, 0], type: 'database' },
    { id: 6, label: 'API', position: [3, 3, 3], type: 'server' },
    { id: 7, label: 'Cache', position: [3, -3, -3], type: 'cache' },
    { id: 8, label: 'Monitor', position: [0, 3, 3], type: 'monitor' },
  ]

  const connections = [
    { start: [0, 0, 0], end: [3, 0, 0] },
    { start: [3, 0, 0], end: [6, 2, 0] },
    { start: [3, 0, 0], end: [6, -2, 0] },
    { start: [6, 2, 0], end: [9, 0, 0] },
    { start: [6, -2, 0], end: [9, 0, 0] },
    { start: [3, 0, 0], end: [3, 3, 3] },
    { start: [3, 0, 0], end: [3, -3, -3] },
    { start: [0, 0, 0], end: [0, 3, 3] },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveNode((prev) => (prev + 1) % nodes.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00ffff" />

      {/* Network connections */}
      {connections.map((conn, i) => (
        <NetworkConnection
          key={i}
          start={conn.start}
          end={conn.end}
          active={i === activeNode}
        />
      ))}

      {/* Network nodes */}
      {nodes.map((node) => (
        <NetworkNode
          key={node.id}
          position={node.position}
          label={node.label}
          type={node.type}
          active={node.id === activeNode + 1}
        />
      ))}

      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.5}
        minDistance={5}
        maxDistance={30}
      />
    </>
  )
}

const NetworkTopology3D = () => {
  return (
    <div className="soc-card p-6 rounded-lg h-full">
      <div className="flex items-center space-x-2 mb-4">
        <Network className="w-5 h-5 text-soc-primary" />
        <h2 className="text-xl font-semibold">Network Topology</h2>
        <span className="text-xs text-gray-400">(3D Interactive)</span>
      </div>

      <div className="bg-soc-bg/50 rounded-lg h-[calc(100%-4rem)]">
        <Canvas camera={{ position: [15, 10, 15], fov: 50 }}>
          <NetworkScene />
        </Canvas>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-gray-400">
        <span>Drag to rotate • Scroll to zoom</span>
        <span className="flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-soc-danger animate-pulse"></div>
          <span>Active traffic flow</span>
        </span>
      </div>
    </div>
  )
}

export default NetworkTopology3D
