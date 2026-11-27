import { buildSmoothSvgPath } from "@/lib/svgChart";

interface SparklineProps {
  id: string;
  values: number[];
  color: string;
}

const width = 260;
const height = 55;
const padding = 5;

export default function Sparkline({ id, values, color }: SparklineProps) {
  const minimum = Math.min(...values);
  const maximum = Math.max(...values);
  const range = maximum - minimum || 1;

  const points = values.map((value, index) => ({
    x: padding + (index / Math.max(values.length - 1, 1)) * (width - padding * 2),
    y: height - padding - ((value - minimum) / range) * (height - padding * 2),
  }));

  const line = buildSmoothSvgPath(points);
  const lastPoint = points[points.length - 1];
  const area = `${line} L${lastPoint.x} ${height} L${points[0].x} ${height} Z`;
  const gradientId = `sparkline-${id}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="mt-4 h-12 w-full"
      role="img"
      aria-label="Metric trend">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.24" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>

      <path className="chart-fade" d={area} fill={`url(#${gradientId})`} />
      <path
        className="chart-draw"
        pathLength={1}
        d={line}
        fill="none"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        className="chart-pop"
        cx={lastPoint.x}
        cy={lastPoint.y}
        r="3.5"
        fill={color}
        stroke="#FFFFFF"
        strokeWidth="2"
      />
    </svg>
  );
}
