export function ServiceDiagram({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 360 230" className="h-auto w-full" aria-hidden="true">
      <defs>
        <linearGradient id="svc-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E14329" />
          <stop offset="55%" stopColor="#F26E2B" />
          <stop offset="100%" stopColor="#F9A226" />
        </linearGradient>
      </defs>
      {id === "erp" && <Hub />}
      {id === "odoo" && <Layers />}
      {id === "custom" && <Branch />}
      {id === "web" && <Screens />}
      {id === "ai" && <Mesh />}
      {id === "security" && <Perimeter />}
      {id === "transform" && <Stages />}
      {id === "workflow" && <Boards />}
    </svg>
  )
}

function stroke() {
  return "url(#svc-grad)"
}

function Hub() {
  const points = [
    [70, 48],
    [180, 36],
    [290, 58],
    [300, 150],
    [70, 156],
  ]
  return (
    <g fill="none" stroke={stroke()} strokeWidth="1.4">
      {points.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <path d={`M180 118 L${x} ${y}`} />
          <rect x={x - 16} y={y - 12} width="32" height="24" rx="4" fill="#211B2A" />
        </g>
      ))}
      <rect x="148" y="96" width="64" height="44" rx="6" fill="#211B2A" stroke="#F9A226" />
    </g>
  )
}

function Layers() {
  return (
    <g fill="#211B2A" stroke={stroke()} strokeWidth="1.4">
      {[0, 1, 2, 3].map((item) => (
        <g key={item}>
          <rect x={70 + item * 14} y={40 + item * 38} width={220 - item * 10} height="28" rx="5" />
          <path d={`M${300 - item * 8} ${54 + item * 38} H340`} fill="none" />
          <circle cx="346" cy={54 + item * 38} r="4" fill="#F9A226" stroke="none" />
        </g>
      ))}
    </g>
  )
}

function Branch() {
  return (
    <g fill="none" stroke={stroke()} strokeWidth="1.4">
      <path d="M40 115 H140" />
      <path d="M140 115 C180 115 180 55 230 55 H300" />
      <path d="M140 115 H300" />
      <path d="M140 115 C180 115 180 180 230 180 H300" />
      <rect x="300" y="40" width="36" height="28" rx="4" fill="#211B2A" />
      <rect x="300" y="101" width="36" height="28" rx="4" fill="#211B2A" />
      <rect x="300" y="166" width="36" height="28" rx="4" fill="#211B2A" />
    </g>
  )
}

function Screens() {
  return (
    <g fill="none" stroke={stroke()} strokeWidth="1.4">
      <rect x="28" y="48" width="180" height="120" rx="8" fill="#211B2A" />
      <path d="M28 74 H208" />
      <rect x="230" y="36" width="92" height="160" rx="14" fill="#211B2A" />
      <path d="M208 108 H230" />
    </g>
  )
}

function Mesh() {
  const points = [
    [80, 70],
    [170, 46],
    [270, 78],
    [300, 150],
    [180, 180],
    [70, 150],
    [176, 112],
  ]
  return (
    <g fill="none" stroke={stroke()} strokeWidth="1.2">
      <path d="M80 70 L170 46 L270 78 L300 150 L180 180 L70 150 Z" />
      <path d="M80 70 L176 112 L270 78" />
      <path d="M70 150 L176 112 L300 150" />
      <path d="M170 46 L176 112 L180 180" />
      {points.map(([x, y], index) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={index === 6 ? 8 : 4} fill={index === 6 ? "#F9A226" : "#211B2A"} />
      ))}
    </g>
  )
}

function Perimeter() {
  return (
    <g fill="none" stroke={stroke()} strokeWidth="1.4">
      <rect x="70" y="36" width="220" height="160" rx="8" />
      <rect x="102" y="64" width="156" height="104" rx="6" />
      <circle cx="70" cy="36" r="4" fill="#F9A226" stroke="none" />
      <circle cx="290" cy="36" r="4" fill="#F9A226" stroke="none" />
      <circle cx="70" cy="196" r="4" fill="#F9A226" stroke="none" />
      <circle cx="290" cy="196" r="4" fill="#F9A226" stroke="none" />
      <path d="M160 96 H200 V128 H160 Z" fill="#211B2A" />
    </g>
  )
}

function Stages() {
  return (
    <g fill="#211B2A" stroke={stroke()} strokeWidth="1.4">
      <rect x="28" y="78" width="70" height="70" rx="6" />
      <rect x="145" y="58" width="70" height="110" rx="6" />
      <rect x="262" y="36" width="70" height="154" rx="6" />
      <path d="M98 113 H145 M215 113 H262" fill="none" />
    </g>
  )
}

function Boards() {
  return (
    <g fill="#211B2A" stroke={stroke()} strokeWidth="1.3">
      {[0, 1, 2].map((column) => (
        <g key={column}>
          <rect x={36 + column * 108} y="28" width="88" height="176" rx="8" fill="none" />
          {[0, 1, 2].map((row) => (
            <rect key={row} x={48 + column * 108} y={48 + row * 48} width="64" height="28" rx="4" />
          ))}
        </g>
      ))}
    </g>
  )
}
