import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  CheckCircle2,
  Database,
  LineChart,
  Upload,
} from "lucide-react";

import { WeeklySalesChart } from "@/components/charts/sales-charts";
import { SampleBadge, SampleNotice } from "@/components/sample-notice";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatCompactCurrency } from "@/lib/format";
import { averageDailySales, totalSales, weeklySales } from "@/lib/sample-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sales Forecasting System | Retail Sales Prediction Using LSTM" },
      {
        name: "description",
        content:
          "Explore an engineering project for retail sales forecasting with LSTM, featuring interactive dashboards and clearly labeled sample data.",
      },
      { property: "og:title", content: "Sales Forecasting System | Retail LSTM Project" },
      {
        property: "og:description",
        content:
          "A premium retail analytics frontend for sales trends, seven-day forecasts, and model evaluation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const features = [
  {
    icon: Database,
    title: "Explore historical sales",
    description:
      "Understand daily and weekly movement through clean, interactive sample visualizations.",
  },
  {
    icon: LineChart,
    title: "Preview seven days",
    description:
      "See how a future LSTM API response will be presented in a practical forecast view.",
  },
  {
    icon: BarChart3,
    title: "Evaluate with clarity",
    description: "Learn how RMSE, MAE, and MAPE will communicate real model performance later.",
  },
];

function HomePage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-hero text-hero-foreground">
        <div className="bg-grid absolute inset-0" aria-hidden="true" />
        <div
          className="absolute -top-32 right-0 size-[480px] rounded-full bg-chart-1/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.02fr_0.98fr] lg:py-24">
          <div className="animate-fade-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-hero-foreground/15 bg-hero-foreground/5 px-3 py-1.5 text-xs font-semibold text-hero-muted">
              <BrainCircuit className="size-4 text-signal" aria-hidden="true" />
              Engineering project · Retail analytics
            </div>
            <h1 className="max-w-2xl font-display text-4xl leading-[1.08] font-extrabold tracking-[-0.045em] sm:text-5xl lg:text-[3.65rem]">
              Sales Forecasting System
              <span className="mt-3 block text-signal">Retail Sales Prediction Using LSTM</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-hero-muted sm:text-lg">
              Transform historical retail sales into a clearer view of what comes next. Explore
              trends, understand model evaluation, and prepare for a real TensorFlow/Keras LSTM
              integration.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="h-12 rounded-xl bg-signal px-6 text-signal-foreground hover:bg-signal/90"
              >
                <Link to="/dashboard">
                  Get Started <ArrowRight />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-xl border-hero-foreground/20 bg-hero-foreground/5 px-6 text-hero-foreground hover:bg-hero-foreground/10 hover:text-hero-foreground"
              >
                <Link to="/about">Explore the project</Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs text-hero-muted">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="size-4 text-signal" /> No paid services
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="size-4 text-signal" /> Honest sample data
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="size-4 text-signal" /> API-ready design
              </span>
            </div>
          </div>

          <div className="animate-fade-up [animation-delay:120ms]">
            <Card className="overflow-hidden rounded-2xl border-hero-foreground/10 shadow-2xl">
              <CardContent className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground">SALES OVERVIEW</p>
                    <h2 className="mt-1 text-lg font-bold text-primary">
                      Weekly retail performance
                    </h2>
                  </div>
                  <SampleBadge />
                </div>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-secondary p-4">
                    <p className="text-[11px] font-semibold text-muted-foreground">
                      TOTAL SAMPLE SALES
                    </p>
                    <p className="mt-1 font-display text-xl font-extrabold text-primary">
                      {formatCompactCurrency(totalSales)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-accent p-4">
                    <p className="text-[11px] font-semibold text-muted-foreground">DAILY AVERAGE</p>
                    <p className="mt-1 font-display text-xl font-extrabold text-primary">
                      {formatCompactCurrency(averageDailySales)}
                    </p>
                  </div>
                </div>
                <div className="mt-4">
                  <WeeklySalesChart data={weeklySales} />
                </div>
                <p className="text-center text-[11px] text-muted-foreground">
                  Illustrative four-week sales history · November 2026
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.16em] text-chart-1 uppercase">
            Project introduction
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.035em] text-primary sm:text-4xl">
            From sales history to a clearer next week
          </h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
            This project demonstrates how Long Short-Term Memory networks can support retail
            planning by learning temporal patterns from historical sales. The current website is the
            presentation layer; the existing Python model will be connected through an API later.
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {features.map((feature, index) => (
            <Card
              key={feature.title}
              className="shadow-card transition-transform hover:-translate-y-1"
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-secondary text-chart-1">
                    <feature.icon className="size-5" />
                  </span>
                  <span className="font-display text-xs font-bold text-muted-foreground">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-primary">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-y bg-card">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-primary">
              Have a retail CSV dataset?
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
              Preview its structure locally in your browser. No file is uploaded, and no prediction
              is generated at this frontend stage.
            </p>
          </div>
          <Button asChild size="lg" className="h-11 rounded-xl">
            <Link to="/upload">
              <Upload /> Upload dataset
            </Link>
          </Button>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <SampleNotice />
      </div>
    </main>
  );
}
