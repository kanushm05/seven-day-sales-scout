import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarDays,
  CircleDollarSign,
  ShoppingBag,
  TrendingUp,
  Upload,
} from "lucide-react";

import { HistoricalSalesChart, WeeklySalesChart } from "@/components/charts/sales-charts";
import { MetricCard } from "@/components/metric-card";
import { PageHeader } from "@/components/page-header";
import { SampleNotice } from "@/components/sample-notice";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCompactCurrency, formatCurrency } from "@/lib/format";
import {
  averageDailySales,
  bestSalesDay,
  historicalSales,
  salesGrowth,
  totalOrders,
  totalSales,
  weeklySales,
} from "@/lib/sample-data";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Sales Dashboard | SalesForecast" },
      {
        name: "description",
        content:
          "Explore historical retail sales, weekly trends, and sales KPIs using clearly labeled sample data.",
      },
      { property: "og:title", content: "Historical Sales Dashboard | SalesForecast" },
      {
        property: "og:description",
        content:
          "A professional retail sales dashboard with daily trends, weekly comparisons, and sample KPIs.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  const recentSales = historicalSales.slice(-7).reverse();

  return (
    <main>
      <PageHeader
        eyebrow="Retail intelligence"
        title="Historical sales dashboard"
        description="A focused view of revenue, order volume, and daily sales movement across the sample period of 01–28 November 2026."
        actions={
          <>
            <Button asChild variant="outline" className="rounded-xl">
              <Link to="/upload">
                <Upload /> Upload dataset
              </Link>
            </Button>
            <Button asChild className="rounded-xl">
              <Link to="/prediction">
                View prediction <ArrowRight />
              </Link>
            </Button>
          </>
        }
      />
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <SampleNotice />
        <section
          className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
          aria-label="Sales summary"
        >
          <MetricCard
            label="Total sample sales"
            value={formatCompactCurrency(totalSales)}
            detail="28-day sample revenue"
            icon={CircleDollarSign}
          />
          <MetricCard
            label="Average daily sales"
            value={formatCurrency(averageDailySales)}
            detail="Across the sample period"
            icon={CalendarDays}
            accent
          />
          <MetricCard
            label="Estimated orders"
            value={totalOrders.toLocaleString("en-US")}
            detail="Derived from sample sales"
            icon={ShoppingBag}
          />
          <MetricCard
            label="Sales growth"
            value={`+${salesGrowth.toFixed(1)}%`}
            detail="Latest 14 days vs previous 14"
            icon={TrendingUp}
            accent
          />
        </section>

        <section className="mt-6 grid gap-6 xl:grid-cols-[1.65fr_1fr]">
          <Card className="shadow-card">
            <CardHeader className="flex-row items-start justify-between gap-4 space-y-0">
              <div>
                <CardTitle className="text-lg text-primary">Daily sales trend</CardTitle>
                <p className="mt-2 text-sm text-muted-foreground">
                  Historical sample revenue by day
                </p>
              </div>
              <span className="rounded-lg bg-secondary px-3 py-1.5 text-xs font-semibold text-secondary-foreground">
                Last 28 days
              </span>
            </CardHeader>
            <CardContent>
              <HistoricalSalesChart data={historicalSales} />
            </CardContent>
          </Card>
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-lg text-primary">Weekly comparison</CardTitle>
              <p className="text-sm text-muted-foreground">Total sample sales by week</p>
            </CardHeader>
            <CardContent>
              <WeeklySalesChart data={weeklySales} />
            </CardContent>
          </Card>
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
          <Card className="overflow-hidden shadow-card">
            <CardHeader>
              <CardTitle className="text-lg text-primary">Recent daily sales</CardTitle>
              <p className="text-sm text-muted-foreground">
                The latest seven rows in the sample dataset
              </p>
            </CardHeader>
            <CardContent className="px-0 pb-0">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead className="bg-muted text-xs text-muted-foreground">
                    <tr>
                      <th className="px-6 py-3 font-semibold">Date</th>
                      <th className="px-6 py-3 font-semibold">Sample sales</th>
                      <th className="px-6 py-3 font-semibold">Estimated orders</th>
                      <th className="px-6 py-3 font-semibold">Average order</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {recentSales.map((record) => (
                      <tr
                        key={record.date}
                        className="bg-card transition-colors hover:bg-secondary/60"
                      >
                        <td className="px-6 py-4 font-medium text-primary">{record.date}</td>
                        <td className="px-6 py-4 font-semibold text-primary">
                          {formatCurrency(record.sales)}
                        </td>
                        <td className="px-6 py-4 text-muted-foreground">
                          {record.orders.toLocaleString("en-US")}
                        </td>
                        <td className="px-6 py-4 text-muted-foreground">
                          {formatCurrency(record.sales / record.orders)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-primary text-primary-foreground shadow-card">
            <CardContent className="p-6">
              <span className="grid size-11 place-items-center rounded-xl bg-primary-foreground/10 text-signal">
                <TrendingUp className="size-5" />
              </span>
              <p className="mt-6 text-xs font-bold tracking-[0.14em] text-signal uppercase">
                Sample insight
              </p>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight">
                Sales finish the period strongly
              </h2>
              <p className="mt-4 text-sm leading-6 text-primary-foreground/75">
                {bestSalesDay.date} is the highest sample sales day at{" "}
                {formatCurrency(bestSalesDay.sales)}. The final two weeks are{" "}
                {salesGrowth.toFixed(1)}% higher than the previous two.
              </p>
              <Button
                asChild
                variant="secondary"
                className="mt-6 w-full rounded-xl bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              >
                <Link to="/prediction">
                  Explore the 7-day view <ArrowRight />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
