// A simple original spider drawing: body, head and eight bent legs.
export default function SpiderIcon({ size = 32, className = "" }) {
  const legs = [
    "M-4 -2 L-13 -10 L-17 -3",
    "M-4 0 L-15 -3 L-19 4",
    "M-4 2 L-14 5 L-17 13",
    "M-3 4 L-10 11 L-11 19",
  ];
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="-20 -20 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {legs.map((d) => (
        <path key={d} d={d} />
      ))}
      <g transform="scale(-1,1)">
        {legs.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <ellipse cx="0" cy="4" rx="5" ry="7" fill="currentColor" stroke="none" />
      <circle cx="0" cy="-5" r="3.6" fill="currentColor" stroke="none" />
    </svg>
  );
}
