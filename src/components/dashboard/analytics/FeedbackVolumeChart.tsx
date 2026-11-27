import type { CSSProperties } from "react";
import { feedbackVolumeSeries } from "@/data/admin/analyticsOverview";
import type { FeedbackVolumePeriod } from "@/type/type/analyticsOverview.type";

interface FeedbackVolumeChartProps {
  period: FeedbackVolumePeriod;
}

const weeklyBars = [
  { x: 70, y: 150, height: 70 },
  { x: 96, y: 170, height: 50 },
  { x: 146, y: 130, height: 90 },
  { x: 172, y: 155, height: 65 },
  { x: 222, y: 115, height: 105 },
  { x: 248, y: 140, height: 80 },
  { x: 298, y: 125, height: 95 },
  { x: 324, y: 150, height: 70 },
  { x: 374, y: 100, height: 120 },
  { x: 400, y: 130, height: 90 },
  { x: 450, y: 90, height: 130 },
  { x: 476, y: 120, height: 100 },
  { x: 526, y: 110, height: 110 },
  { x: 552, y: 140, height: 80 },
  { x: 602, y: 95, height: 125 },
  { x: 628, y: 125, height: 95 },
  { x: 678, y: 80, height: 140 },
  { x: 704, y: 115, height: 105 },
  { x: 754, y: 105, height: 115 },
  { x: 780, y: 135, height: 85 },
  { x: 830, y: 90, height: 130 },
  { x: 856, y: 120, height: 100 },
  { x: 906, y: 140, height: 80 },
  { x: 932, y: 165, height: 55 },
];

const weeklyLabels = ["Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5", "Wk 6", "Wk 7", "Wk 8", "Wk 9", "Wk 10", "Wk 11", "Wk 12"];

export default function FeedbackVolumeChart({ period }: FeedbackVolumeChartProps) {
  if (period === "weekly") {
    return (
      <div className="mt-5 overflow-x-auto" key={period}>
        <svg
          viewBox="0 0 1000 260"
          className="h-auto min-w-[650px] w-full"
          preserveAspectRatio="none"
          aria-label="Feedback volume chart">
          <g stroke="#F1F5F9" strokeWidth="1">
            <line x1="50" y1="20" x2="980" y2="20" />
            <line x1="50" y1="70" x2="980" y2="70" />
            <line x1="50" y1="120" x2="980" y2="120" />
            <line x1="50" y1="170" x2="980" y2="170" />
            <line x1="50" y1="220" x2="980" y2="220" />
          </g>

          <g fill="#94A3B8" fontSize="10" textAnchor="end">
            <text x="40" y="24">2,500</text>
            <text x="40" y="74">2,000</text>
            <text x="40" y="124">1,500</text>
            <text x="40" y="174">1,000</text>
            <text x="40" y="224">500</text>
          </g>

          <g>
            {weeklyBars.map((bar, index) => (
              <rect
                key={`${bar.x}-${index}`}
                className="chart-bar"
                style={{ "--i": index } as CSSProperties}
                x={bar.x}
                y={bar.y}
                width="22"
                height={bar.height}
                rx="4"
                fill={index % 2 === 0 ? "#493BD0" : "#C7D2FE"}
              />
            ))}
          </g>

          <g fill="#94A3B8" fontSize="10" textAnchor="middle">
            {weeklyLabels.map((label, index) => (
              <text key={label} x={94 + index * 76} y="250">
                {label}
              </text>
            ))}
          </g>
        </svg>
      </div>
    );
  }

  const data = feedbackVolumeSeries[period];
  const maximum = Math.max(...data.map((point) => point.current));
  const chartTop = 20;
  const chartBottom = 220;
  const plotLeft = 50;
  const plotRight = 980;
  const groupWidth = (plotRight - plotLeft) / data.length;
  const barWidth = Math.min(22, groupWidth * 0.3);

  return (
    <div className="mt-5 overflow-x-auto" key={period}>
      <svg
        viewBox="0 0 1000 260"
        className="h-auto min-w-[650px] w-full"
        preserveAspectRatio="none"
        aria-label={`${period} feedback volume chart`}>
        <g stroke="#F1F5F9" strokeWidth="1">
          <line x1="50" y1="20" x2="980" y2="20" />
          <line x1="50" y1="70" x2="980" y2="70" />
          <line x1="50" y1="120" x2="980" y2="120" />
          <line x1="50" y1="170" x2="980" y2="170" />
          <line x1="50" y1="220" x2="980" y2="220" />
        </g>

        <g fill="#94A3B8" fontSize="10" textAnchor="end">
          <text x="40" y="24">2,500</text>
          <text x="40" y="74">2,000</text>
          <text x="40" y="124">1,500</text>
          <text x="40" y="174">1,000</text>
          <text x="40" y="224">500</text>
        </g>

        {data.map((point, index) => {
          const height = (point.current / maximum) * (chartBottom - chartTop);
          const previousHeight = (point.previous / maximum) * (chartBottom - chartTop);
          const centerX = plotLeft + groupWidth * index + groupWidth / 2;

          return (
            <g key={point.label}>
              <rect
                className="chart-bar"
                style={{ "--i": index } as CSSProperties}
                x={centerX - barWidth - 2}
                y={chartBottom - height}
                width={barWidth}
                height={height}
                rx="4"
                fill="#493BD0"
              />
              <rect
                className="chart-bar"
                style={{ "--i": index } as CSSProperties}
                x={centerX + 2}
                y={chartBottom - previousHeight}
                width={barWidth}
                height={previousHeight}
                rx="4"
                fill="#C7D2FE"
              />
              <text x={centerX} y="250" fill="#94A3B8" fontSize="10" textAnchor="middle">
                {point.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
