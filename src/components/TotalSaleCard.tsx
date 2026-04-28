import { ShoppingBag, ArrowUpRight } from 'lucide-react';

const bars = [
  { height: 45, label: 'Feb' },
  { height: 62, label: 'Feb' },
  { height: 78, label: 'Feb' },
  { height: 55, label: 'Feb' },
  { height: 95, label: 'Feb', highlight: true },
  { height: 70, label: 'Feb' },
  { height: 82, label: 'Feb' },
];

export default function TotalSaleCard() {
  const chartH = 110;
  const barW = 26;
  const gap = 12;
  const totalW = bars.length * (barW + gap) - gap;
  const svgW = totalW + 20;

  return (
    <div
      className="rounded-2xl p-5 flex flex-col h-full"
      style={{ background: '#0d1530', border: '1px solid #1a2540' }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <div
            className="flex items-center justify-center rounded-lg"
            style={{ width: 32, height: 32, background: '#131d3a' }}
          >
            <ShoppingBag size={15} color="#8892aa" />
          </div>
          <span className="text-sm" style={{ color: '#8892aa' }}>Total sale</span>
        </div>
        <button
          className="flex items-center justify-center rounded-full"
          style={{ width: 30, height: 30, border: '1px solid #1e2d50', color: '#8892aa' }}
        >
          <ArrowUpRight size={14} />
        </button>
      </div>

      <div className="text-white text-3xl font-bold mb-4 mt-1" style={{ letterSpacing: '-0.5px' }}>
        90,744
      </div>

      {/* Bar chart */}
      <div className="flex-1 flex items-end">
        <svg width="100%" viewBox={`0 0 ${svgW} ${chartH + 28}`} preserveAspectRatio="xMidYMid meet">
          <defs>
            <pattern id="hatch" patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="6" stroke="#00c8ff" strokeWidth="2.5" opacity="0.6" />
            </pattern>
            <filter id="barGlow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {bars.map((bar, i) => {
            const x = 10 + i * (barW + gap);
            const barH = (bar.height / 100) * chartH;
            const y = chartH - barH;
            const rx = 8;

            return (
              <g key={i}>
                {bar.highlight ? (
                  <>
                    {/* Glow behind highlight bar */}
                    <rect
                      x={x - 3}
                      y={y - 3}
                      width={barW + 6}
                      height={barH + 6}
                      rx={rx + 2}
                      fill="#00c8ff"
                      opacity="0.12"
                      filter="url(#barGlow)"
                    />
                    <rect x={x} y={y} width={barW} height={barH} rx={rx} fill="url(#hatch)" />
                    <rect x={x} y={y} width={barW} height={barH} rx={rx} fill="none" stroke="#00c8ff" strokeWidth="1" opacity="0.5" />
                  </>
                ) : (
                  <rect x={x} y={y} width={barW} height={barH} rx={rx} fill="#182040" />
                )}

                {/* Dot on top */}
                <circle
                  cx={x + barW / 2}
                  cy={y}
                  r={3.5}
                  fill={bar.highlight ? '#00c8ff' : '#263258'}
                  stroke={bar.highlight ? '#80e8ff' : '#3a4a70'}
                  strokeWidth="1.5"
                />

                {/* Label */}
                <text
                  x={x + barW / 2}
                  y={chartH + 20}
                  textAnchor="middle"
                  fontSize="10"
                  fill="#4a5878"
                >
                  {bar.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
