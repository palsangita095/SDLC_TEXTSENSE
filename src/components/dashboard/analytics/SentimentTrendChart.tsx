import type { CSSProperties } from "react";
import { sentimentTrendSeries } from "@/data/admin/analyticsOverview";
import type { SentimentTrendPeriod } from "@/type/type/analyticsOverview.type";

interface SentimentTrendChartProps {
  period: SentimentTrendPeriod;
}

const plotLeft = 40;
const plotRight = 480;
const plotTop = 20;
const plotBottom = 195;

export default function SentimentTrendChart({ period }: SentimentTrendChartProps) {
  if (period === "month") {
    return (
      <div className="mt-6 overflow-x-auto" key={period}>
        <svg
          viewBox="0 0 500 230"
          className="h-auto min-w-[440px] w-full"
          preserveAspectRatio="xMidYMid meet"
          aria-label="Sentiment trend chart">
          <g stroke="#F1F5F9" strokeWidth="1">
            <line x1="40" y1="20" x2="480" y2="20" />
            <line x1="40" y1="60" x2="480" y2="60" />
            <line x1="40" y1="100" x2="480" y2="100" />
            <line x1="40" y1="140" x2="480" y2="140" />
            <line x1="40" y1="180" x2="480" y2="180" />
          </g>

          <g fill="#94A3B8" fontSize="10" textAnchor="end">
            <text x="30" y="24">100</text>
            <text x="30" y="64">80</text>
            <text x="30" y="104">60</text>
            <text x="30" y="144">40</text>
            <text x="30" y="184">0</text>
          </g>

          <path
            className="chart-draw"
            pathLength={1}
            style={{ "--i": 0 } as CSSProperties}
            d="M40 100 C80 95 110 90 145 86 C180 82 210 78 245 74 C280 70 310 68 345 62 C380 56 410 52 440 48 C460 45 470 43 480 42"
            fill="none"
            stroke="#22C55E"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            className="chart-draw"
            pathLength={1}
            style={{ "--i": 1 } as CSSProperties}
            d="M40 145 C80 143 110 140 145 138 C180 136 210 134 245 132 C280 130 310 128 345 126 C380 124 410 122 440 120 C460 119 470 118 480 117"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            className="chart-draw"
            pathLength={1}
            style={{ "--i": 2 } as CSSProperties}
            d="M40 172 C80 173 110 174 145 175 C180 176 210 177 245 178 C280 179 310 180 345 181 C380 182 410 183 440 184 C460 184 470 184 480 184"
            fill="none"
            stroke="#EF4444"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          <line
            x1="435"
            y1="20"
            x2="435"
            y2="195"
            stroke="#CBD5E1"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <circle className="chart-pop" cx="435" cy="54" r="4" fill="#22C55E" stroke="white" strokeWidth="2" />
          <circle className="chart-pop" cx="435" cy="124" r="4" fill="#F59E0B" stroke="white" strokeWidth="2" />
          <circle className="chart-pop" cx="435" cy="183" r="4" fill="#EF4444" stroke="white" strokeWidth="2" />

          <g fill="#94A3B8" fontSize="10" textAnchor="middle">
            <text x="40" y="215">Jun 3</text>
            <text x="128" y="215">Jun 10</text>
            <text x="216" y="215">Jun 17</text>
            <text x="304" y="215">Jun 24</text>
            <text x="392" y="215">Jul 1</text>
            <text x="480" y="215">Jul 3</text>
          </g>

          <g transform="translate(330 30)">
            <rect width="120" height="58" rx="10" fill="#11162F" />
            <text x="12" y="20" fill="#94A3B8" fontSize="9" fontWeight="600">
              Jun 28, 2025
            </text>
            <text x="12" y="38" fill="white" fontSize="11" fontWeight="700">
              Positive 85%
            </text>
            <text x="12" y="52" fill="#CBD5E1" fontSize="10">
              Neutral 10% · Negative 5%
            </text>
          </g>
        </svg>
      </div>
    );
  }

  const data = sentimentTrendSeries[period];
  const xFor = (index: number) =>
    plotLeft + (index / Math.max(data.length - 1, 1)) * (plotRight - plotLeft);
  const yFor = (value: number) =>
    plotBottom - (value / 100) * (plotBottom - plotTop);
  const lineFor = (key: "positive" | "neutral" | "negative") =>
    data
      .map((point, index) => `${index === 0 ? "M" : "L"}${xFor(index)} ${yFor(point[key])}`)
      .join(" ");
  const labelIndexes = [0, Math.floor((data.length - 1) / 2), data.length - 1];

  return (
    <div className="mt-6 overflow-x-auto" key={period}>
      <svg
        viewBox="0 0 500 230"
        className="h-auto min-w-[440px] w-full"
        preserveAspectRatio="xMidYMid meet"
        aria-label={`${period} sentiment trend chart`}>
        <g stroke="#F1F5F9" strokeWidth="1">
          <line x1="40" y1="20" x2="480" y2="20" />
          <line x1="40" y1="60" x2="480" y2="60" />
          <line x1="40" y1="100" x2="480" y2="100" />
          <line x1="40" y1="140" x2="480" y2="140" />
          <line x1="40" y1="180" x2="480" y2="180" />
        </g>

        <g fill="#94A3B8" fontSize="10" textAnchor="end">
          <text x="30" y="24">100</text>
          <text x="30" y="64">80</text>
          <text x="30" y="104">60</text>
          <text x="30" y="144">40</text>
          <text x="30" y="184">0</text>
        </g>

        <path
          className="chart-draw"
          pathLength={1}
          style={{ "--i": 0 } as CSSProperties}
          d={lineFor("positive")}
          fill="none"
          stroke="#22C55E"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          className="chart-draw"
          pathLength={1}
          style={{ "--i": 1 } as CSSProperties}
          d={lineFor("neutral")}
          fill="none"
          stroke="#F59E0B"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          className="chart-draw"
          pathLength={1}
          style={{ "--i": 2 } as CSSProperties}
          d={lineFor("negative")}
          fill="none"
          stroke="#EF4444"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        <g fill="#94A3B8" fontSize="10" textAnchor="middle">
          {labelIndexes.map((index) => (
            <text key={data[index].label} x={xFor(index)} y="215">
              {data[index].label}
            </text>
          ))}
        </g>
      </svg>
    </div>
  );
}
