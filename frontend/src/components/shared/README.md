# Shared Security UI Components

**Modern, reusable React components for security dashboards**

Combines the best from AI-SOC, Red Team Operations, Unified Security Platform, and Mantis Defense.

## Design System

- **Tailwind CSS 3.4+** - Utility-first styling
- **Unified Theme** - Cyberpunk + Military C2 aesthetics
- **Dark Mode** - Default dark with optional light mode
- **Responsive** - Mobile-first design
- **Accessible** - WCAG 2.1 AA compliant

## Available Components

### Layout Components
- `Card` - Base card container with variants
- `DashboardGrid` - Responsive dashboard layout
- `Sidebar` - Navigation sidebar
- `TopBar` - Header with status indicators

### Visualization Components
- `MitreHeatmap` - Interactive MITRE ATT&CK heatmap with drill-down
- `NetworkTopology3D` - Three.js 3D network visualization
- `ThreatMap` - Geographic threat visualization with D3.js
- `AttackTimeline` - Real-time attack event timeline
- `ExecutionFlow` - Attack chain execution visualizer

### Metrics Components
- `StatsCard` - Metric display with trend indicators
- `MantisMetrics` - Defense system metrics dashboard
- `AgentStatus` - AI agent monitoring cards
- `HealthIndicator` - System health visualization
- `ProgressCircle` - Circular progress indicator

### Data Display Components
- `EventStream` - Real-time log viewer with filtering
- `DataTable` - Sortable, filterable table
- `Terminal` - Xterm.js terminal emulator
- `CodeBlock` - Syntax-highlighted code display

### Interactive Components
- `AttackChainBuilder` - Drag & drop workflow builder
- `MitreSelector` - MITRE technique picker
- `SearchBar` - Fuzzy search with hotkeys
- `FilterPanel` - Advanced filtering UI

### Utility Components
- `StatusBadge` - Status indicators (online, critical, etc.)
- `Tooltip` - Hover tooltips
- `Modal` - Dialog windows
- `Alert` - Notification banners
- `Spinner` - Loading indicators

## Usage

```jsx
import {  MitreHeatmap, StatsCard, NetworkTopology3D } from '@/components/shared'
import { designTokens } from '@/styles/design-tokens'

function Dashboard() {
  return (
    <div className="grid grid-cols-3 gap-4">
      <StatsCard
        title="Active Threats"
        value={42}
        change="+12%"
        icon={AlertTriangle}
        color="danger"
      />
      <MitreHeatmap
        data={threatData}
        onTechniqueClick={handleDrillDown}
        interactive
      />
      <NetworkTopology3D
        nodes={networkNodes}
        edges={networkEdges}
        real-time
      />
    </div>
  )
}
```

## Design Tokens

Import design tokens for consistent styling:

```javascript
import { designTokens } from '@/styles/design-tokens'

const MyComponent = () => (
  <div style={{
    backgroundColor: designTokens.colors.background.cyber,
    color: designTokens.colors.text.primary,
    fontFamily: designTokens.typography.fonts.mono,
  }}>
    Cyber content
  </div>
)
```

## Tailwind Classes

Use unified Tailwind classes across all projects:

```jsx
// Cyber theme
<div className="bg-cyber-bg text-cyber-text border border-cyber-border">

// Tactical theme
<div className="bg-tactical-bg text-tactical-text border border-tactical-border">

// Status colors
<span className="text-status-online">ONLINE</span>
<span className="text-status-critical">CRITICAL</span>

// Severity colors (MITRE)
<div className="bg-severity-critical">Critical</div>
<div className="bg-severity-high">High</div>

// Glow effects
<div className="shadow-glow-cyan">Cyber glow</div>
<div className="shadow-glow-pink">Alert glow</div>

// Animations
<div className="animate-pulse-slow">Slow pulse</div>
<div className="animate-glow">Glow animation</div>
<div className="animate-scan">Scanner effect</div>
```

## Component Props

### MitreHeatmap

```typescript
interface MitreHeatmapProps {
  data?: ThreatData[]              // Threat data with MITRE techniques
  onTechniqueClick?: (id: string) => void  // Drill-down handler
  interactive?: boolean             // Enable interactions
  showLegend?: boolean             // Display legend
  colorScheme?: 'cyber' | 'tactical'  // Color theme
}
```

### StatsCard

```typescript
interface StatsCardProps {
  title: string                    // Card title
  value: string | number           // Main value
  change?: string                  // Change indicator (+12%)
  icon: LucideIcon                 // Icon component
  color?: 'primary' | 'success' | 'danger' | 'warning'
  trend?: 'up' | 'down' | 'neutral'
}
```

### NetworkTopology3D

```typescript
interface NetworkTopology3DProps {
  nodes: NetworkNode[]             // Graph nodes
  edges: NetworkEdge[]             // Graph edges
  onNodeClick?: (node) => void     // Node click handler
  autoRotate?: boolean             // Enable auto-rotation
  realTime?: boolean               // Real-time updates
}
```

## Styling Guidelines

### Colors

Use semantic color names from design tokens:

- **Primary Actions**: `text-primary` / `bg-primary`
- **Success States**: `text-success` / `bg-success`
- **Warnings**: `text-warning` / `bg-warning`
- **Errors**: `text-danger` / `bg-danger`
- **Status Indicators**: `text-status-{online|critical|warning}`

### Typography

- **Headings**: `font-display text-2xl`
- **Body**: `font-sans text-base`
- **Code/Data**: `font-mono text-sm`

### Spacing

Use consistent spacing scale:

- `space-x-2` / `gap-2` - Small (8px)
- `space-x-4` / `gap-4` - Medium (16px)
- `space-x-6` / `gap-6` - Large (24px)

### Shadows & Effects

- **Cards**: `shadow-cyber` or `shadow-tactical`
- **Glows**: `shadow-glow-{cyan|green|pink|amber}`
- **Hover**: `hover:shadow-cyber hover:border-primary`

## Best Practices

1. **Always use design tokens** for colors, fonts, spacing
2. **Prefer Tailwind classes** over inline styles
3. **Make components responsive** with breakpoint utilities
4. **Add proper TypeScript types** for all props
5. **Include accessibility attributes** (ARIA labels, roles)
6. **Test with keyboard navigation** (Tab, Enter, Esc)
7. **Optimize for performance** (memoization, lazy loading)
8. **Document complex components** with JSDoc comments

## Examples

See `/examples` directory for:
- Complete dashboard layouts
- MITRE ATT&CK drill-down flows
- Real-time data integration
- WebSocket event handling
- 3D visualization configurations

## Integration

### AI-SOC
Uses all components natively

### Red Team App
Replace Bootstrap components with shared library

### Unified Platform
Use for new frontend dashboard

### Mantis Defense
Use for new web UI

## Contributing

When adding new components:

1. Follow existing patterns
2. Use TypeScript
3. Add PropTypes/interfaces
4. Include JSDoc comments
5. Add to this README
6. Create example usage
7. Test responsive behavior
8. Verify accessibility

## License

Part of the Security Research Platform
For authorized security research and defensive operations only
