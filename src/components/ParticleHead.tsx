export default function ParticleHead() {
  // Generate dots distributed in a rough face/bust silhouette shape
  const dots: { cx: number; cy: number; r: number; opacity: number; color: string }[] = [];

  const seed = (n: number) => {
    let x = Math.sin(n + 1) * 10000;
    return x - Math.floor(x);
  };

  let idx = 0;
  const cx = 140, cy = 140, rx = 105, ry = 118;

  for (let i = 0; i < 520; i++) {
    const angle = seed(i * 3.7) * Math.PI * 2;
    const dist = Math.sqrt(seed(i * 2.1)) * 0.96;
    const px = cx + dist * rx * Math.cos(angle);
    const py = cy + dist * ry * Math.sin(angle);

    const normDist = dist;
    let color: string;
    const edgeFactor = normDist;

    if (edgeFactor > 0.75) {
      const t = (edgeFactor - 0.75) / 0.25;
      color = t > 0.5 ? `rgba(0,200,255,${0.6 + t * 0.4})` : `rgba(80,160,255,${0.5 + t * 0.3})`;
    } else if (edgeFactor > 0.4) {
      color = `rgba(60,110,230,${0.3 + edgeFactor * 0.4})`;
    } else {
      color = `rgba(30,60,160,${0.2 + edgeFactor * 0.5})`;
    }

    const r = seed(i * 5.3) * 1.8 + 0.6;
    const opacity = 0.4 + seed(i * 7.1) * 0.6;

    dots.push({ cx: px, cy: py, r, opacity, color });
    idx++;
  }

  // Add brighter edge highlight dots
  for (let i = 0; i < 80; i++) {
    const angle = (i / 80) * Math.PI * 2 + seed(i) * 0.3;
    const edgeDist = 0.88 + seed(i * 4) * 0.1;
    const px = cx + edgeDist * rx * Math.cos(angle);
    const py = cy + edgeDist * ry * Math.sin(angle);
    dots.push({ cx: px, cy: py, r: seed(i * 2) * 2 + 0.8, opacity: 0.7 + seed(i) * 0.3, color: 'rgba(0,220,255,0.9)' });
  }

  return (
    <svg viewBox="0 0 280 280" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bgGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0d2060" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#071540" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#030a25" stopOpacity="1" />
        </radialGradient>
        <radialGradient id="glowRing" cx="50%" cy="50%" r="50%">
          <stop offset="60%" stopColor="transparent" />
          <stop offset="85%" stopColor="#0066cc" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#00aaff" stopOpacity="0.5" />
        </radialGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="outerGlow">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <clipPath id="circleClip">
          <circle cx="140" cy="140" r="125" />
        </clipPath>
      </defs>

      {/* Outer glow ring */}
      <circle cx="140" cy="140" r="128" fill="none" stroke="#0055bb" strokeWidth="1" opacity="0.3" />
      <circle cx="140" cy="140" r="132" fill="none" stroke="#0044aa" strokeWidth="0.5" opacity="0.2" />

      {/* Background */}
      <circle cx="140" cy="140" r="125" fill="url(#bgGrad)" />
      <circle cx="140" cy="140" r="125" fill="url(#glowRing)" />

      {/* Particle dots */}
      <g clipPath="url(#circleClip)" filter="url(#glow)">
        {dots.map((d, i) => (
          <circle
            key={i}
            cx={d.cx}
            cy={d.cy}
            r={d.r}
            fill={d.color}
            opacity={d.opacity}
          >
            <animate
              attributeName="opacity"
              values={`${d.opacity};${Math.max(0.1, d.opacity - 0.3)};${d.opacity}`}
              dur={`${2 + (i % 7) * 0.5}s`}
              repeatCount="indefinite"
              begin={`${(i % 30) * 0.1}s`}
            />
          </circle>
        ))}
      </g>

      {/* Bright center highlight */}
      <circle cx="155" cy="120" r="18" fill="radial-gradient" opacity="0.1">
        <animate attributeName="opacity" values="0.05;0.15;0.05" dur="3s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}
