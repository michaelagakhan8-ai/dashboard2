export default function DonutChartCard() {
  const cx = 52, cy = 52, r = 36, strokeWidth = 12;
  const circumference = 2 * Math.PI * r;

  // Segments: 0-18 (gray 35%), 18-24 (cyan 40%), 24-36 (purple 25%)
  const segments = [
    { pct: 0.35, color: '#2a3560', label: '0-18' },
    { pct: 0.40, color: '#00c8ff', label: '18-24' },
    { pct: 0.25, color: '#9b6bff', label: '24-36' },
  ];

  let offset = 0;
  const arcs = segments.map((seg) => {
    const dash = seg.pct * circumference;
    const gap = circumference - dash;
    const startOffset = circumference - offset * circumference;
    offset += seg.pct;
    return { ...seg, dash, gap, startOffset };
  });

  return (
    <div
      className="rounded-2xl p-4 flex items-center gap-3 flex-shrink-0"
      style={{ background: '#0d1530', border: '1px solid #1a2540', minHeight: 104 }}
    >
      {/* Donut */}
      <div className="flex-shrink-0">
        <svg width="104" height="104" viewBox="0 0 104 104">
          <defs>
            <filter id="donutGlow">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="#131d3a" strokeWidth={strokeWidth + 2} />
          {arcs.map((arc, i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke={arc.color}
              strokeWidth={strokeWidth}
              strokeDasharray={`${arc.dash} ${arc.gap}`}
              strokeDashoffset={arc.startOffset}
              strokeLinecap="round"
              transform={`rotate(-90 ${cx} ${cy})`}
              filter={arc.color === '#00c8ff' ? 'url(#donutGlow)' : undefined}
            />
          ))}
          {/* Center hole decoration */}
          <circle cx={cx} cy={cy} r={18} fill="#0d1530" />
          <circle cx={cx} cy={cy} r={12} fill="#0a1225" />
        </svg>
      </div>

      {/* Legend */}
      <div className="flex flex-col gap-2 flex-1">
        {segments.map((seg, i) => (
          <div key={i} className="flex items-center gap-2">
            <div
              className="rounded-sm flex-shrink-0"
              style={{ width: 8, height: 8, background: seg.color }}
            />
            <span className="text-xs" style={{ color: '#8892aa' }}>{seg.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
