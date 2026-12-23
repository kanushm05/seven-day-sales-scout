import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Line,
  XAxis,
  YAxis,
} from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { formatCompactCurrency, formatCurrency } from "@/lib/format";
import type { ForecastRecord, SalesRecord } from "@/lib/sample-data";

const salesConfig = {
  sales: { label: "Daily sales", color: "var(--chart-1)" },
} satisfies ChartConfig;

const weeklyConfig = {
  sales: { label: "Weekly sales", color: "var(--chart-2)" },
} satisfies ChartConfig;

const forecastConfig = {
  predicted: { label: "Illustrative prediction", color: "var(--chart-1)" },
  range: { label: "Illustrative range", color: "var(--chart-2)" },
} satisfies ChartConfig;

export function HistoricalSalesChart({ data }: { data: SalesRecord[] }) {
  return (
    <ChartContainer config={salesConfig} className="h-[280px] w-full sm:h-[340px]">
      <AreaChart data={data} margin={{ top: 12, right: 8, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-sales)" stopOpacity={0.3} />
            <stop offset="100%" stopColor="var(--color-sales)" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} strokeDasharray="4 4" />
        <XAxis dataKey="shortDate" tickLine={false} axisLine={false} minTickGap={34} />
        <YAxis
          tickLine={false}
          axisLine={false}
          width={54}
          tickFormatter={(value) => formatCompactCurrency(Number(value))}
        />
        <ChartTooltip
          content={
            <ChartTooltipContent
              formatter={(value) => [formatCurrency(Number(value)), "Daily sales"]}
            />
          }
        />
        <Area
          type="monotone"
          isAnimationActive={false}
          dataKey="sales"
          stroke="var(--color-sales)"
          strokeWidth={2.5}
          fill="url(#salesGradient)"
          activeDot={{ r: 5, strokeWidth: 3 }}
        />
      </AreaChart>
    </ChartContainer>
  );
}

export function WeeklySalesChart({
  data,
}: {
  data: { week: string; sales: number; orders: number }[];
}) {
  return (
    <ChartContainer config={weeklyConfig} className="h-[250px] w-full">
      <BarChart data={data} margin={{ top: 12, right: 4, left: 0, bottom: 0 }}>
        <CartesianGrid vertical={false} strokeDasharray="4 4" />
        <XAxis dataKey="week" tickLine={false} axisLine={false} />
        <YAxis
          tickLine={false}
          axisLine={false}
          width={54}
          tickFormatter={(value) => formatCompactCurrency(Number(value))}
        />
        <ChartTooltip
          content={
            <ChartTooltipContent
              formatter={(value) => [formatCurrency(Number(value)), "Weekly sales"]}
            />
          }
        />
        <Bar
          isAnimationActive={false}
          dataKey="sales"
          fill="var(--color-sales)"
          radius={[7, 7, 2, 2]}
          maxBarSize={52}
        />
      </BarChart>
    </ChartContainer>
  );
}

export function ForecastChart({ data }: { data: ForecastRecord[] }) {
  return (
    <ChartContainer config={forecastConfig} className="h-[300px] w-full sm:h-[380px]">
      <ComposedChart data={data} margin={{ top: 16, right: 8, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="forecastGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-range)" stopOpacity={0.24} />
            <stop offset="100%" stopColor="var(--color-range)" stopOpacity={0.04} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} strokeDasharray="4 4" />
        <XAxis dataKey="date" tickLine={false} axisLine={false} />
        <YAxis
          domain={["dataMin - 4000", "dataMax + 4000"]}
          tickLine={false}
          axisLine={false}
          width={54}
          tickFormatter={(value) => formatCompactCurrency(Number(value))}
        />
        <ChartTooltip
          content={
            <ChartTooltipContent
              formatter={(value, name) =>
                name === "range"
                  ? ["Illustrative lower–upper", "Range"]
                  : [formatCurrency(Number(value)), "Sample prediction"]
              }
            />
          }
        />
        <Area
          type="monotone"
          isAnimationActive={false}
          dataKey="range"
          stroke="none"
          fill="url(#forecastGradient)"
          activeDot={false}
        />
        <Line
          type="monotone"
          isAnimationActive={false}
          dataKey="predicted"
          stroke="var(--color-predicted)"
          strokeWidth={3}
          dot={{ r: 4, fill: "var(--color-predicted)", strokeWidth: 0 }}
          activeDot={{ r: 6 }}
        />
      </ComposedChart>
    </ChartContainer>
  );
}
