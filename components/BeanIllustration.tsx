// Three hand-drawn coffee beans in the illustration colour (Accent).
function Bean({ x, y, rotate }: { x: number; y: number; rotate: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <ellipse rx="46" ry="64" className="fill-accent" />
      <path
        d="M4 -58 C -20 -28, 22 -4, -2 22 C -14 36, -6 50, 2 58"
        fill="none"
        strokeWidth="6"
        strokeLinecap="round"
        className="stroke-bg"
      />
    </g>
  );
}

export default function BeanIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 300"
      role="img"
      aria-label="Three roasted coffee beans"
      className={className}
    >
      <Bean x={110} y={110} rotate={-24} />
      <Bean x={222} y={150} rotate={18} />
      <Bean x={140} y={226} rotate={74} />
    </svg>
  );
}
