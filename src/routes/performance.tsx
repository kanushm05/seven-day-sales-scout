import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Gauge, Ruler, Target } from "lucide-react";

import { MetricCard } from "@/components/metric-card";
import { PageHeader } from "@/components/page-header";
import { SampleNotice } from "@/components/sample-notice";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { preciseCurrencyFormatter } from "@/lib/format";
import { sampleMetrics } from "@/lib/sample-data";

export const Route = createFileRoute("/performance")({
  head: () => ({
    meta: [
      { title: "Model Performance Metrics | SalesForecast" },
      {
        name: "description",
        content:
          "Understand RMSE, MAE, and MAPE for retail sales forecasting, with clearly labeled illustrative metrics.",
      },
      { property: "og:title", content: "LSTM Model Performance | SalesForecast" },
      {
        property: "og:description",
        content:
          "A clear guide to forecast evaluation metrics and the planned real-model evaluation workflow.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PerformancePage,
});

const metricExplanations = [
  {
    name: "RMSE",
    fullName: "Root Mean Squared Error",
    formula: "√(mean((actual − predicted)²))",
    description:
      "Penalizes larger forecast errors more strongly. Lower values indicate better predictive accuracy.",
  },
  {
    name: "MAE",
    fullName: "Mean Absolute Error",
    formula: "mean(|actual − predicted|)",
    description:
      "Shows the average absolute error in sales currency, making it straightforward to interpret.",
  },
  {
    name: "MAPE",
    fullName: "Mean Absolute Percentage Error",
    formula: "mean(|actual − predicted| / actual) × 100",
    description:
      "Expresses average error as a percentage. It requires non-zero actual sales values.",
  },
];

function PerformancePage() {
  return (
    <main>
      <PageHeader
        eyebrow="Model evaluation"
        title="Performance at a glance"
        description="A dedicated space for the metrics that will later be calculated from real LSTM predictions on held-out test data."
        actions={
          <Button asChild className="rounded-xl">
            <Link to="/about">
              Read methodology <ArrowRight />
            </Link>
          </Button>
        }
      />
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <SampleNotice>
          RMSE, MAE, and MAPE below are illustrative values chosen for the interface. They have not
          been measured from a trained model or a real test dataset.
        </SampleNotice>
        <section className="mt-6 grid gap-4 md:grid-cols-3" aria-label="Illustrative model metrics">
          <MetricCard
            label="Illustrative RMSE"
            value={preciseCurrencyFormatter.format(sampleMetrics.rmse)}
            detail="Lower is better · Sample value"
            icon={Ruler}
          />
          <MetricCard
            label="Illustrative MAE"
            value={preciseCurrencyFormatter.format(sampleMetrics.mae)}
            detail="Average absolute error · Sample value"
            icon={Target}
            accent
          />
          <MetricCard
            label="Illustrative MAPE"
            value={`${sampleMetrics.mape.toFixed(1)}%`}
            detail="Average percentage error · Sample value"
            icon={Gauge}
          />
        </section>

        <section className="mt-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] text-chart-1 uppercase">
              Metric guide
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-primary">
              How to read the results
            </h2>
          </div>
          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {metricExplanations.map((metric) => (
              <Card key={metric.name} className="shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xl font-extrabold text-primary">{metric.name}</h3>
                    <span className="rounded-lg bg-secondary px-2.5 py-1 text-[10px] font-bold text-secondary-foreground">
                      LOWER IS BETTER
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-muted-foreground">
                    {metric.fullName}
                  </p>
                  <code className="mt-5 block rounded-lg bg-muted px-3 py-3 text-xs leading-5 text-primary">
                    {metric.formula}
                  </code>
                  <p className="mt-4 text-sm leading-6 text-muted-foreground">
                    {metric.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr]">
          <Card className="shadow-card">
            <CardContent className="p-6 sm:p-8">
              <p className="text-xs font-bold tracking-[0.16em] text-chart-1 uppercase">
                Evaluation methodology
              </p>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-primary">
                A fair test of future sales
              </h2>
              <div className="mt-6 space-y-5">
                {[
                  [
                    "01",
                    "Chronological split",
                    "Keep training, validation, and test periods in time order to avoid looking ahead.",
                  ],
                  [
                    "02",
                    "Held-out predictions",
                    "Generate predictions for test dates the model did not learn from.",
                  ],
                  [
                    "03",
                    "Inverse transformation",
                    "Return scaled predictions to the original sales units before comparison.",
                  ],
                  [
                    "04",
                    "Metric calculation",
                    "Compare actual and predicted sales to calculate RMSE, MAE, and MAPE.",
                  ],
                ].map(([number, title, description]) => (
                  <div key={number} className="grid grid-cols-[auto_1fr] gap-4">
                    <span className="font-display text-xs font-extrabold text-chart-1">
                      {number}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-primary">{title}</h3>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card className="bg-primary text-primary-foreground shadow-card">
            <CardContent className="p-6 sm:p-8">
              <p className="text-xs font-bold tracking-[0.16em] text-signal uppercase">
                Integration checklist
              </p>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight">
                Before real results appear here
              </h2>
              <ul className="mt-6 space-y-4 text-sm leading-6 text-primary-foreground/80">
                {[
                  "Load the existing trained Keras model in the Python backend.",
                  "Expose prediction and evaluation endpoints through an API.",
                  "Return actual test values, predictions, and metrics together.",
                  "Replace every sample value and update the data-source label.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-signal" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button
                asChild
                className="mt-7 rounded-xl bg-signal text-signal-foreground hover:bg-signal/90"
              >
                <Link to="/upload">
                  Prepare a dataset <ArrowRight />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
