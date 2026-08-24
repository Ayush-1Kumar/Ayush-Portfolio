export function SceneFallback() {
  return (
    <div className="relative h-full min-h-[320px] w-full overflow-hidden rounded-3xl border border-line bg-elevated/70">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(78,162,255,0.14),transparent_42%)]" />
      <svg viewBox="0 0 360 320" className="h-full w-full" role="img" aria-label="Conceptual systems map: API, Cloud, Database, Services">
        <defs>
          <linearGradient id="line" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4ea2ff" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#7c8cff" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <line x1="180" y1="70" x2="86" y2="168" stroke="url(#line)" strokeWidth="1.2" />
        <line x1="180" y1="70" x2="274" y2="168" stroke="url(#line)" strokeWidth="1.2" />
        <line x1="86" y1="168" x2="180" y2="246" stroke="url(#line)" strokeWidth="1.2" />
        <line x1="274" y1="168" x2="180" y2="246" stroke="url(#line)" strokeWidth="1.2" />
        <line x1="86" y1="168" x2="274" y2="168" stroke="url(#line)" strokeWidth="1" opacity="0.45" />
        {[
          { x: 180, y: 70, label: "API" },
          { x: 86, y: 168, label: "CLOUD" },
          { x: 274, y: 168, label: "DATABASE" },
          { x: 180, y: 246, label: "SERVICES" },
        ].map((node) => (
          <g key={node.label}>
            <circle cx={node.x} cy={node.y} r="11" fill="#0c0f16" stroke="#4ea2ff" strokeWidth="1.4" />
            <circle cx={node.x} cy={node.y} r="3" fill="#4ea2ff" />
            <text x={node.x} y={node.y + 28} textAnchor="middle" fill="#8b93a7" fontSize="10" fontFamily="ui-monospace, monospace">
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
