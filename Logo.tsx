import { useId } from "react";

type MarkProps = {
  className?: string;
  animated?: boolean;
  knobRotation?: number;
};

/** Vector recreation of the YOYO "Y + knob" mark */
export function LogoMark({ className = "", animated = false, knobRotation = 0 }: MarkProps) {
  const id = useId().replace(/:/g, "");
  const ticks = Array.from({ length: 25 }, (_, i) => -135 + i * (270 / 24));
  const labels = [
    { a: -135, t: "00" },
    { a: -90, t: "20" },
    { a: -45, t: "30" },
    { a: 0, t: "40" },
    { a: 45, t: "50" },
    { a: 90, t: "60" },
    { a: 135, t: "70" },
  ];
  const cx = 1130;
  const cy = 885;

  return (
    <svg viewBox="90 -10 1300 1140" className={className} role="img" aria-label="YOYO logo mark">
      <defs>
        <linearGradient id={`l-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#bd2edb" />
          <stop offset="0.55" stopColor="#8a2799" />
          <stop offset="1" stopColor="#231f20" />
        </linearGradient>
        <linearGradient id={`b-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bd2edb" />
          <stop offset="0.5" stopColor="#7e2690" />
          <stop offset="1" stopColor="#35203b" />
        </linearGradient>
        <linearGradient id={`r-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.15" stopColor="#231f20" />
          <stop offset="1" stopColor="#8f2aa3" />
        </linearGradient>
        <linearGradient id={`c-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#bd2edb" />
          <stop offset="0.5" stopColor="#702380" />
          <stop offset="1" stopColor="#231f20" />
        </linearGradient>
        <radialGradient id={`k-${id}`} cx="0.45" cy="0.4" r="0.65">
          <stop offset="0.6" stopColor="#ffffff" />
          <stop offset="1" stopColor="#bdbdbd" />
        </radialGradient>
        <filter id={`s-${id}`} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#000" floodOpacity="0.45" />
        </filter>
      </defs>

      {/* Left band */}
      <polygon
        className={animated ? "band-in" : ""}
        style={animated ? { animationDelay: "0.1s" } : undefined}
        points="100,5 597,0 742,207 490,565"
        fill={`url(#l-${id})`}
      />
      {/* Dark right panel */}
      <polygon
        className={animated ? "band-in" : ""}
        style={animated ? { animationDelay: "0.35s" } : undefined}
        points="1377,9 1377,845 884,845 884,712"
        fill={`url(#r-${id})`}
      />
      {/* Main band */}
      <polygon
        className={animated ? "band-in" : ""}
        style={animated ? { animationDelay: "0.2s" } : undefined}
        points="884,4 1377,9 600,1115 104,1115"
        fill={`url(#b-${id})`}
      />

      {/* Knob */}
      <g
        className={animated ? "pop-in" : ""}
        style={{ transformOrigin: `${cx}px ${cy}px`, transformBox: "view-box", animationDelay: animated ? "0.7s" : undefined }}
      >
        <circle cx={cx} cy={cy} r="250" fill="#fff" />
        <circle cx={cx} cy={cy} r="237" fill={`url(#c-${id})`} />
        <circle cx={cx} cy={cy} r="140" fill="none" stroke="#fff" strokeWidth="1.5" opacity="0.9" />
        {ticks.map((a, i) => {
          const major = i % 4 === 0;
          const rad = ((a - 90) * Math.PI) / 180;
          const r1 = major ? 112 : 126;
          const r2 = 142;
          return (
            <line
              key={i}
              x1={cx + Math.cos(rad) * r1}
              y1={cy + Math.sin(rad) * r1}
              x2={cx + Math.cos(rad) * r2}
              y2={cy + Math.sin(rad) * r2}
              stroke="#fff"
              strokeWidth={major ? 3 : 2.2}
            />
          );
        })}
        {labels.map((l) => {
          const rad = ((l.a - 90) * Math.PI) / 180;
          return (
            <text
              key={l.t}
              x={cx + Math.cos(rad) * 172}
              y={cy + Math.sin(rad) * 172 + 6}
              fill="#fff"
              fontSize="17"
              textAnchor="middle"
              fontFamily="Inter, sans-serif"
            >
              {l.t}
            </text>
          );
        })}
        <circle cx={cx} cy={cy} r="120" fill="#f1f1f1" filter={`url(#s-${id})`} />
        <g style={{ transform: `rotate(${knobRotation}deg)`, transformOrigin: `${cx}px ${cy}px`, transformBox: "view-box", transition: "transform 0.25s ease-out" }}>
          <circle cx={cx} cy={cy} r="74" fill={`url(#k-${id})`} stroke="#e4e4e4" strokeWidth="6" />
          <circle cx={cx + 34} cy={cy + 32} r="5" fill="#b92cd6" />
        </g>
      </g>
    </svg>
  );
}

/** Full logo: mark + YOYO wordmark */
export function LogoFull({ className = "", animated = false, knobRotation = 0 }: MarkProps) {
  return (
    <div className={`cq flex flex-col items-center ${className}`}>
      <LogoMark animated={animated} knobRotation={knobRotation} className="w-full" />
      <div className="mt-[6%] w-full text-center">
        <div className="font-display font-bold leading-none tracking-[0.04em] text-zinc-900 dark:text-white" style={{ fontSize: "22cqw" }}>
          YOYO
        </div>
        <div className="mt-[2%] whitespace-nowrap font-display tracking-[0.5em] text-zinc-700 dark:text-zinc-300" style={{ fontSize: "4.6cqw" }}>
          VISUAL &amp; SOUND LAB
        </div>
      </div>
    </div>
  );
}
