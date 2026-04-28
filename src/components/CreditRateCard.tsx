export default function CreditRateCard() {
  // Gauge: semi-circle, 803 score
  const cx = 80, cy = 72, r = 52;
  const startAngle = -200;
  const endAngle = 20;
  const totalAngle = endAngle - startAngle; // 220 deg

  // 803 out of ~850 max -> ~94%
  const scorePct = (803 - 300) / (850 - 300); // normalized
  const fillAngle = startAngle + totalAngle * scorePct;

  const toRad = (deg: number) => (deg * Math.PI) / 180;

  const arcPath = (start: number, end: number, radius: number) => {
    const s = { x: cx + radius * Math.cos(toRad(start)), y: cy + radius * Math.sin(toRad(start)) };
    const e = { x: cx + radius * Math.cos(toRad(end)), y: cy + radius * Math.sin(toRad(end)) };
    const large = Math.abs(end - start) > 180 ? 1 : 0;
    return `M ${s.x} ${s.y} A ${radius} ${radius} 0 ${large} 1 ${e.x} ${e.y}`;
  };

  // Indicator dot position
  const indicatorX = cx + r * Math.cos(toRad(fillAngle));
  const indicatorY = cy + r * Math.sin(toRad(fillAngle));

  return (
    <div
      className="rounded-2xl p-4 flex flex-col flex-shrink-0"
      style={{ background: '#0d1530', border: '1px solid #1a2540', minHeight: 120 }}
    >
      <div className="text-sm font-medium mb-1" style={{ color: '#8892aa' }}>Creadit rate</div>

      <div className="flex items-center justify-between">
        {/* Gauge SVG */}
        <div className="flex-shrink-0" style={{ marginLeft: -8 }}>
          <svg width="160" height="100" viewBox="0 0 160 100">
            <defs>
              <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3b6ef8" />
                <stop offset="100%" stopColor="#00c8ff" />
              </linearGradient>
              <filter id="gaugeGlow">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Track */}
            <path
              d={arcPath(startAngle, endAngle, r)}
              fill="none"
              stroke="#182040"
              strokeWidth="10"
              strokeLinecap="round"
            />

            {/* Filled arc */}
            <path
              d={arcPath(startAngle, fillAngle, r)}
              fill="none"
              stroke="url(#gaugeGrad)"
              strokeWidth="10"
              strokeLinecap="round"
              filter="url(#gaugeGlow)"
            />

            {/* Score text */}
            <text
              x={cx}
              y={cy + 18}
              textAnchor="middle"
              fontSize="22"
              fontWeight="700"
              fill="white"
            >
              803
            </text>

            {/* Indicator dot */}
            <circle cx={indicatorX} cy={indicatorY} r={6} fill="#00c8ff" />
            <circle cx={indicatorX} cy={indicatorY} r={3} fill="white" />
          </svg>
        </div>

        {/* Small label pill */}
        <div
          className="flex-shrink-0 flex items-center gap-1 px-2 py-1 rounded-full mr-2"
          style={{ background: '#3b6ef8', fontSize: 10 }}
        >
          <span className="text-white font-medium">Good</span>
        </div>
      </div>
    </div>
  );
}
