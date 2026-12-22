export function Logo() {
  return (
    <svg
      className="wordmark"
      viewBox="0 0 260 120"
      role="img"
      aria-label="Simile – Homeopati · BICOM bioresonans"
    >
      <g fill="none" stroke="#ad9875" strokeWidth=".8">
        <circle cx="130" cy="21" r="19" strokeDasharray="22 6 36 5 50" />
        <path d="M45 95h78m14 0h78" />
      </g>
      <g fill="currentColor">
        <path d="M86 29 Q105 15 130 25 T173 27 Q156 42 129 27 T86 29 M100 27 Q113 23 130 30 T161 34 Q150 40 130 32 T100 27" />
        {[1, 1.5, 2, 2.4, 2, 1.5, 1].map((radius, i) => (
          <circle
            key={i}
            cx="130"
            cy={4 + i * 5.7}
            r={radius}
            fill={i % 2 ? '#ad9875' : 'currentColor'}
          />
        ))}
        <circle cx="130" cy="95" r="1.8" />
        <text
          x="5"
          y="82"
          fontFamily="Arial, sans-serif"
          fontSize="31"
          textLength="250"
          lengthAdjust="spacing"
        >
          SIMILE
        </text>
        <text
          x="130"
          y="115"
          textAnchor="middle"
          fontSize="8"
          fill="#806946"
          letterSpacing="1.1"
        >
          HOMEOPATI · BICOM BIORESONANS
        </text>
      </g>
    </svg>
  )
}
