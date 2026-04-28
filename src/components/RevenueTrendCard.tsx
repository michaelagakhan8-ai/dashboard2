import { TrendingUp, ArrowUpRight } from 'lucide-react';

// Data points [x%, y-value]
const line2025 = [
  [0, 1.8], [12, 2.2], [22, 2.0], [32, 2.5], [42, 2.8],
  [52, 3.2], [60, 3.8], [68, 4.2], [75, 3.9], [82, 4.5],
  [88, 5.0], [94, 5.2], [100, 5.33],
];
const line2024 = [
  [0, 1.2], [12, 1.35], [22, 1.3], [32, 1.5], [42, 1.6],
  [52, 1.7], [60, 1.8], [68, 1.9], [75, 2.0], [82, 2.1],
  [88, 2.2], [94, 2.35], [100, 2.43],
];

const W = 500, H = 120;
const PAD_X = 10, PAD_Y = 10;
const chartW = W - PAD_X * 2;
const chartH = H - PAD_Y * 2;
const minV = 1.0, maxV = 5.6;

const toSvgX = (pct: number) => PAD_X + (pct / 100) * chartW;
const toSvgY = (v: number) => PAD_Y + chartH - ((v - minV) / (maxV - minV)) * chartH;

const makeLinePath = (pts: number[][]) =>
  pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${toSvgX(x)} ${toSvgY(y)}`).join(' ');

const makeAreaPath = (pts: number[][], baseline: number) => {
  const linePts = pts.map(([x, y]) => `${toSvgX(x)} ${toSvgY(y)}`).join(' L ');
  const startX = toSvgX(pts[0][0]);
  const endX = toSvgX(pts[pts.length - 1][0]);
  const baseY = toSvgY(baseline);
  return `M ${startX} ${baseY} L ${linePts} L ${endX} ${baseY} Z`;
};

// Tooltip position: ~60% x at value 3.2 (2025 line)
const tooltipIdx = 5; // index into line2025
const tooltipX = toSvgX(line2025[tooltipIdx][0]);
const tooltipY = toSvgY(line2025[tooltipIdx][1]);

export default function RevenueTrendCard() {
  return (
    <div
      className="rounded-2xl p-5 flex flex-col h-full"
      style={{ background: '#0d1530', border: '1px solid #1a2540' }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div
            className="flex items-center justify-center rounded-lg"
            style={{ width: 32, height: 32, background: '#131d3a' }}
          >
            <TrendingUp size={15} color="#8892aa" />
          </div>
          <div>
            <div className="text-white text-sm font-semibold">Revenue trend</div>
            <div className="text-xs" style={{ color: '#4a5878' }}>Summery Statistics</div>
          </div>
        </div>
        <button
          className="flex items-center justify-center rounded-full"
          style={{ width: 30, height: 30, border: '1px solid #1e2d50', color: '#8892aa' }}
        >
          <ArrowUpRight size={14} />
        </button>
      </div>

      {/* Stats row */}
      <div className="flex items-center gap-6 mb-3 text-sm">
        <div>
          <span className="text-white font-semibold">1.2 </span>
          <span style={{ color: '#4a5878' }}>Min</span>
        </div>
        <div>
          <span className="text-white font-semibold">5.33 </span>
          <span style={{ color: '#4a5878' }}>Max</span>
        </div>
        <div>
          <span className="text-white font-semibold">2.43 </span>
          <span style={{ color: '#4a5878' }}>Average</span>
        </div>
        <div className="ml-auto flex gap-4">
          <div>
            <span className="text-white font-semibold">1 </span>
            <span style={{ color: '#4a5878' }}>Day</span>
          </div>
          <div>
            <span className="text-white font-semibold">1 </span>
            <span style={{ color: '#4a5878' }}>Week</span>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="flex-1 relative min-h-0">
        <svg
          width="100%"
          viewBox={`0 0 ${W} ${H + 30}`}
          preserveAspectRatio="xMidYMid meet"
          style={{ overflow: 'visible' }}
        >
          <defs>
            <pattern id="areaHatch" patternUnits="userSpaceOnUse" width="8" height="8" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#00c8ff" strokeWidth="1.5" opacity="0.35" />
            </pattern>
            <linearGradient id="areaFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00c8ff" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#00c8ff" stopOpacity="0.02" />
            </linearGradient>
            <filter id="lineGlow">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Year labels */}
          <text x={PAD_X} y={toSvgY(line2025[0][1]) - 4} fontSize="9" fill="#4a5878">2025</text>
          <text x={PAD_X} y={toSvgY(line2024[0][1]) + 12} fontSize="9" fill="#4a5878">2024</text>

          {/* Area fill for 2025 */}
          <path
            d={makeAreaPath(line2025, minV)}
            fill="url(#areaHatch)"
            opacity="0.8"
          />
          <path
            d={makeAreaPath(line2025, minV)}
            fill="url(#areaFade)"
          />

          {/* 2024 line */}
          <path
            d={makeLinePath(line2024)}
            fill="none"
            stroke="#e0e8ff"
            strokeWidth="1.5"
            opacity="0.5"
          />
          {/* 2024 dots */}
          {line2024.filter((_, i) => i % 3 === 0).map(([x, y], i) => (
            <circle key={i} cx={toSvgX(x)} cy={toSvgY(y)} r="3" fill="#0d1530" stroke="#e0e8ff" strokeWidth="1.5" opacity="0.5" />
          ))}

          {/* 2025 line */}
          <path
            d={makeLinePath(line2025)}
            fill="none"
            stroke="#00c8ff"
            strokeWidth="2"
            filter="url(#lineGlow)"
          />
          {/* 2025 dots */}
          {line2025.filter((_, i) => i % 3 === 0).map(([x, y], i) => (
            <circle key={i} cx={toSvgX(x)} cy={toSvgY(y)} r="3.5" fill="#0d1530" stroke="#00c8ff" strokeWidth="1.5" />
          ))}

          {/* Tooltip */}
          <rect
            x={tooltipX - 18}
            y={tooltipY - 22}
            width={38}
            height={18}
            rx={9}
            fill="#3b6ef8"
          />
          <text
            x={tooltipX}
            y={tooltipY - 10}
            textAnchor="middle"
            fontSize="9"
            fill="white"
            fontWeight="600"
          >
            + 5 %
          </text>

          {/* Slider track */}
          <rect x={PAD_X} y={H + 10} width={chartW} height={3} rx={1.5} fill="#182040" />
          {/* Slider filled */}
          <rect x={PAD_X} y={H + 10} width={chartW * 0.62} height={3} rx={1.5} fill="#00c8ff" />
          {/* Slider thumb */}
          <circle cx={PAD_X + chartW * 0.62} cy={H + 11.5} r={7} fill="#e8f0ff" />
          <circle cx={PAD_X + chartW * 0.62} cy={H + 11.5} r={4} fill="#3b6ef8" />

          {/* Date label */}
          <text
            x={PAD_X + chartW * 0.62}
            y={H + 28}
            textAnchor="middle"
            fontSize="9"
            fill="#4a5878"
          >
            15 Jun
          </text>
        </svg>
      </div>
    </div>
  );
}
