"use client";

// Reusable SVG floral corner decoration (blue + gold).
// Pass `rotate` to flip into the four corners (0 / 90 / 180 / 270).
export default function FloralCorner({
  rotate = 0,
  className = "",
  size = 140,
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ transform: `rotate(${rotate}deg)` }}
      className={className}
      aria-hidden="true"
    >
      {/* Curving stem */}
      <path
        d="M10 10 C 40 50, 70 60, 100 80 S 160 130, 190 190"
        stroke="#1f5db3"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
        opacity="0.55"
      />
      {/* Small branch */}
      <path
        d="M30 20 C 50 35, 60 55, 55 80"
        stroke="#13386b"
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
        opacity="0.45"
      />
      {/* Leaves */}
      {[
        { cx: 35, cy: 40, rx: 10, ry: 4, rot: -25 },
        { cx: 55, cy: 60, rx: 11, ry: 4, rot: -10 },
        { cx: 80, cy: 70, rx: 12, ry: 4, rot: 15 },
        { cx: 110, cy: 95, rx: 13, ry: 4, rot: 30 },
        { cx: 140, cy: 130, rx: 14, ry: 4, rot: 40 },
      ].map((l, i) => (
        <ellipse
          key={`leaf-${i}`}
          cx={l.cx}
          cy={l.cy}
          rx={l.rx}
          ry={l.ry}
          fill="#4c7fc3"
          opacity="0.55"
          transform={`rotate(${l.rot} ${l.cx} ${l.cy})`}
        />
      ))}
      {/* Watercolor blossoms */}
      {[
        { cx: 28, cy: 22, r: 10, color: "#7aa1d3" },
        { cx: 70, cy: 45, r: 12, color: "#a8c3e3" },
        { cx: 105, cy: 75, r: 8, color: "#1f5db3" },
        { cx: 150, cy: 115, r: 14, color: "#7aa1d3" },
        { cx: 180, cy: 165, r: 9, color: "#a8c3e3" },
      ].map((p, i) => (
        <g key={`flower-${i}`} opacity="0.75">
          {/* petals */}
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={`p-${i}-${deg}`}
              cx={p.cx}
              cy={p.cy - p.r * 0.6}
              rx={p.r * 0.45}
              ry={p.r * 0.75}
              fill={p.color}
              opacity="0.55"
              transform={`rotate(${deg} ${p.cx} ${p.cy})`}
            />
          ))}
          {/* gold center */}
          <circle cx={p.cx} cy={p.cy} r={p.r * 0.22} fill="#d4af37" />
        </g>
      ))}
      {/* Small gold dots */}
      {[
        [22, 60],
        [55, 90],
        [95, 50],
        [130, 100],
        [165, 145],
      ].map(([x, y], i) => (
        <circle key={`dot-${i}`} cx={x} cy={y} r="1.6" fill="#d4af37" />
      ))}
    </svg>
  );
}
