interface CircularProgressProps {
  readonly progress: number;
}

const RADIUS = 40;
const STROKE_WIDTH = 4;

const CircularProgress = ({ progress }: CircularProgressProps) => {
  const normalizedRadius = RADIUS - STROKE_WIDTH * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <svg
      height={RADIUS * 2}
      width={RADIUS * 2}
      className="transform -rotate-90"
    >
      <circle
        stroke="rgba(255, 255, 255, 0.2)"
        fill="transparent"
        strokeWidth={STROKE_WIDTH}
        r={normalizedRadius}
        cx={RADIUS}
        cy={RADIUS}
      />
      <circle
        stroke="#10B981"
        fill="transparent"
        strokeWidth={STROKE_WIDTH}
        strokeLinecap="round"
        strokeDasharray={`${circumference} ${circumference}`}
        style={{ strokeDashoffset }}
        r={normalizedRadius}
        cx={RADIUS}
        cy={RADIUS}
      />
    </svg>
  );
};

export { CircularProgress };
