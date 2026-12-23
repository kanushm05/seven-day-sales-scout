export type SalesRecord = {
  date: string;
  shortDate: string;
  sales: number;
  orders: number;
};

export type ForecastRecord = {
  date: string;
  day: string;
  predicted: number;
  lower: number;
  upper: number;
  range: [number, number];
};

const dailySalesValues = [
  32480, 35120, 38940, 42180, 40260, 45890, 48620, 33980, 36740, 39420, 44680, 42910, 47250, 50840,
  35620, 38190, 41560, 46320, 44870, 49680, 53240, 37240, 40580, 43890, 48760, 47120, 52140, 55980,
];

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "2-digit",
  timeZone: "UTC",
});

const longDateFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "2-digit",
  year: "numeric",
  timeZone: "UTC",
});

function toIsoDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

export const historicalSales: SalesRecord[] = dailySalesValues.map((sales, index) => {
  const date = new Date(Date.UTC(2026, 10, 1 + index));
  return {
    date: toIsoDate(date),
    shortDate: dateFormatter.format(date),
    sales,
    orders: Math.round(sales / 86),
  };
});

export const weeklySales = Array.from({ length: 4 }, (_, weekIndex) => {
  const records = historicalSales.slice(weekIndex * 7, weekIndex * 7 + 7);
  return {
    week: `Week ${weekIndex + 1}`,
    sales: records.reduce((total, record) => total + record.sales, 0),
    orders: records.reduce((total, record) => total + record.orders, 0),
  };
});

const forecastValues = [56840, 58260, 60120, 57480, 59340, 62780, 65120];

export const sampleForecast: ForecastRecord[] = forecastValues.map((predicted, index) => {
  const date = new Date(Date.UTC(2026, 10, 29 + index));
  const lower = Math.round(predicted * 0.92);
  const upper = Math.round(predicted * 1.08);
  return {
    date: toIsoDate(date),
    day: longDateFormatter.format(date),
    predicted,
    lower,
    upper,
    range: [lower, upper],
  };
});

export const totalSales = historicalSales.reduce((total, record) => total + record.sales, 0);
export const totalOrders = historicalSales.reduce((total, record) => total + record.orders, 0);
export const averageDailySales = Math.round(totalSales / historicalSales.length);
export const previousFortnightSales = historicalSales
  .slice(0, 14)
  .reduce((total, record) => total + record.sales, 0);
export const latestFortnightSales = historicalSales
  .slice(14)
  .reduce((total, record) => total + record.sales, 0);
export const salesGrowth =
  ((latestFortnightSales - previousFortnightSales) / previousFortnightSales) * 100;
export const bestSalesDay = historicalSales.reduce((best, record) =>
  record.sales > best.sales ? record : best,
);

export const sampleMetrics = {
  rmse: 2418.36,
  mae: 1862.44,
  mape: 6.8,
};

export const sampleCsv = [
  "date,sales",
  ...historicalSales.map((record) => `${record.date},${record.sales}`),
].join("\n");

export const sampleForecastCsv = [
  "date,predicted_sales,illustrative_lower,illustrative_upper",
  ...sampleForecast.map(
    (record) => `${record.date},${record.predicted},${record.lower},${record.upper}`,
  ),
].join("\n");
