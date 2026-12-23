import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Braces, Database, LineChart, Network, Target } from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About the LSTM Sales Forecasting Project | SalesForecast" },
      {
        name: "description",
        content:
          "Read the problem statement, objectives, LSTM methodology, and technologies behind this retail sales forecasting project.",
      },
      { property: "og:title", content: "About the Retail LSTM Sales Forecasting Project" },
      {
        property: "og:description",
        content:
          "The engineering problem, project objectives, forecasting methodology, and planned API architecture.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const objectives = [
  "Analyze historical retail sales and reveal meaningful temporal trends.",
  "Prepare sequential data for an LSTM-based forecasting workflow.",
  "Present a seven-day sales forecast in an accessible visual interface.",
  "Evaluate future model outputs using RMSE, MAE, and MAPE.",
  "Keep the frontend modular and ready for a Python backend API.",
];

const methodology = [
  {
    icon: Database,
    title: "Data preparation",
    description:
      "Clean missing or invalid values, sort records chronologically, and aggregate sales by date.",
  },
  {
    icon: Braces,
    title: "Sequence creation",
    description:
      "Scale numeric values and transform daily history into fixed-length input sequences and targets.",
  },
  {
    icon: Network,
    title: "LSTM learning",
    description:
      "Use TensorFlow/Keras LSTM layers to learn temporal dependencies from historical sales sequences.",
  },
  {
    icon: Target,
    title: "Model evaluation",
    description:
      "Compare held-out actual and predicted sales with RMSE, MAE, and MAPE after inverse scaling.",
  },
  {
    icon: LineChart,
    title: "Forecast presentation",
    description:
      "Return seven-day predictions through a backend API and display them in this frontend.",
  },
];

const technologies = [
  "Python",
  "TensorFlow",
  "Keras",
  "Pandas",
  "NumPy",
  "Scikit-learn",
  "React",
  "TypeScript",
  "Recharts",
];

function AboutPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Engineering project"
        title="About the project"
        description="Sales Forecasting System – Retail Sales Prediction Using LSTM explores how deep learning can turn time-ordered retail data into a useful planning interface."
      />
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12">
        <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <Card className="bg-primary text-primary-foreground shadow-card">
            <CardContent className="p-7 sm:p-9">
              <p className="text-xs font-bold tracking-[0.16em] text-signal uppercase">
                Problem statement
              </p>
              <h2 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Retail decisions depend on what happens next
              </h2>
              <p className="mt-5 text-sm leading-7 text-primary-foreground/80 sm:text-base">
                Retail businesses generate large volumes of daily sales data, but raw records alone
                do not make future demand easy to understand. Without a forward-looking view,
                inventory, staffing, and promotion decisions can rely too heavily on intuition.
              </p>
              <p className="mt-4 text-sm leading-7 text-primary-foreground/80 sm:text-base">
                This project investigates an LSTM-based approach to learning temporal patterns and
                presenting short-term sales forecasts through a clear, professional analytics
                platform.
              </p>
            </CardContent>
          </Card>
          <Card className="shadow-card">
            <CardContent className="p-7 sm:p-9">
              <p className="text-xs font-bold tracking-[0.16em] text-chart-1 uppercase">
                Project objectives
              </p>
              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-primary">
                What the system aims to achieve
              </h2>
              <ul className="mt-6 space-y-4">
                {objectives.map((objective, index) => (
                  <li
                    key={objective}
                    className="grid grid-cols-[auto_1fr] gap-3 text-sm leading-6 text-muted-foreground"
                  >
                    <span className="grid size-6 place-items-center rounded-full bg-secondary text-[11px] font-bold text-primary">
                      {index + 1}
                    </span>
                    {objective}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mt-14">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] text-chart-1 uppercase">
              Methodology
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.035em] text-primary">
              From raw sales to a forecast
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              The planned end-to-end workflow for the existing Python model and this presentation
              layer.
            </p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {methodology.map((step, index) => (
              <Card key={step.title} className="shadow-card">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <span className="grid size-10 place-items-center rounded-xl bg-secondary text-chart-1">
                      <step.icon className="size-5" />
                    </span>
                    <span className="text-xs font-bold text-muted-foreground">0{index + 1}</span>
                  </div>
                  <h3 className="mt-5 text-base font-bold text-primary">{step.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mt-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Card className="shadow-card">
            <CardContent className="p-7">
              <p className="text-xs font-bold tracking-[0.16em] text-chart-1 uppercase">
                Technologies
              </p>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-primary">
                Built around a practical ML stack
              </h2>
              <div className="mt-6 flex flex-wrap gap-2">
                {technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-lg border bg-secondary px-3 py-2 text-xs font-semibold text-secondary-foreground"
                  >
                    {technology}
                  </span>
                ))}
              </div>
              <p className="mt-6 text-xs leading-5 text-muted-foreground">
                Python, TensorFlow, and Keras belong to the existing model workflow. They are not
                running inside this frontend demonstration.
              </p>
            </CardContent>
          </Card>
          <Card className="shadow-card">
            <CardContent className="p-7">
              <p className="text-xs font-bold tracking-[0.16em] text-chart-1 uppercase">
                Planned architecture
              </p>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-primary">
                A clean API boundary
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-5 sm:items-center">
                {["CSV data", "Preprocessing", "LSTM model", "Backend API", "This frontend"].map(
                  (step, index) => (
                    <div key={step} className="contents">
                      <div className="rounded-xl bg-secondary px-3 py-4 text-center text-xs font-bold text-primary">
                        {step}
                      </div>
                      {index < 4 ? (
                        <ArrowRight className="mx-auto size-4 rotate-90 text-chart-1 sm:hidden" />
                      ) : null}
                    </div>
                  ),
                )}
              </div>
              <div className="mt-6 rounded-xl border border-warning-foreground/15 bg-warning px-4 py-3 text-xs leading-5 text-warning-foreground">
                Current status: frontend design complete with sample data. Backend API connection is
                planned, not active.
              </div>
              <Button asChild className="mt-6 rounded-xl">
                <Link to="/dashboard">
                  Explore the dashboard <ArrowRight />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
