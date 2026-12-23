import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState, type DragEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Trash2,
  UploadCloud,
} from "lucide-react";
import { toast } from "sonner";

import { PageHeader } from "@/components/page-header";
import { SampleNotice } from "@/components/sample-notice";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { hasRequiredSalesColumns, parseCsv } from "@/lib/csv";
import { downloadCsv } from "@/lib/download";
import { sampleCsv } from "@/lib/sample-data";

export const Route = createFileRoute("/upload")({
  head: () => ({
    meta: [
      { title: "Upload Sales Dataset | SalesForecast" },
      {
        name: "description",
        content:
          "Select and preview a retail sales CSV locally in your browser, with no server upload or fake model processing.",
      },
      { property: "og:title", content: "Upload a Retail Sales CSV | SalesForecast" },
      {
        property: "og:description",
        content:
          "A private browser-side CSV preview prepared for a future Python LSTM API connection.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: UploadPage,
});

type CsvPreview = {
  name: string;
  headers: string[];
  rows: string[][];
  rowCount: number;
  source: "file" | "sample";
};

function UploadPage() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<CsvPreview | null>(null);
  const [error, setError] = useState("");
  const [isReading, setIsReading] = useState(false);

  function showPreview(name: string, text: string, source: "file" | "sample") {
    const parsed = parseCsv(text);
    if (parsed.headers.length === 0 || parsed.rows.length === 0) {
      setError("The CSV needs a header row and at least one data row.");
      setPreview(null);
      return;
    }
    if (!hasRequiredSalesColumns(parsed.headers)) {
      setError("The CSV must include columns named date and sales.");
      setPreview(null);
      return;
    }
    setError("");
    setPreview({
      name,
      headers: parsed.headers,
      rows: parsed.rows.slice(0, 6),
      rowCount: parsed.rows.length,
      source,
    });
  }

  async function processFile(file: File) {
    setError("");
    if (!file.name.toLowerCase().endsWith(".csv")) {
      setPreview(null);
      setError("Please choose a CSV file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setPreview(null);
      setError("Please choose a CSV smaller than 5 MB for this browser preview.");
      return;
    }
    setIsReading(true);
    try {
      showPreview(file.name, await file.text(), "file");
      toast.success("CSV preview ready", { description: "Your file remains in this browser." });
    } catch {
      setPreview(null);
      setError("This file could not be read. Please try another CSV.");
    } finally {
      setIsReading(false);
    }
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file) void processFile(file);
  }

  function loadSample() {
    showPreview("sample-retail-sales.csv", sampleCsv, "sample");
    toast.success("Sample CSV loaded");
  }

  function clearPreview() {
    setPreview(null);
    setError("");
  }

  return (
    <main>
      <PageHeader
        eyebrow="Dataset workspace"
        title="Upload your sales dataset"
        description="Check the structure of a retail CSV before the future backend integration. Files are read locally and never leave your browser."
        actions={
          <Button
            variant="outline"
            className="rounded-xl"
            onClick={() => downloadCsv("sample-retail-sales.csv", sampleCsv)}
          >
            <Download /> Download sample CSV
          </Button>
        }
      />
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <SampleNotice>
          This page only previews CSV contents in your browser. It does not train a model, run an
          LSTM, or create predictions.
        </SampleNotice>

        <section className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
          <Card className="shadow-card">
            <CardContent className="p-5 sm:p-6">
              <div
                className="rounded-2xl border-2 border-dashed bg-secondary/45 px-5 py-12 text-center transition-colors hover:border-chart-1/50 hover:bg-secondary/70"
                onDragOver={(event) => event.preventDefault()}
                onDrop={handleDrop}
              >
                <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-card text-chart-1 shadow-card">
                  <UploadCloud className="size-7" />
                </span>
                <h2 className="mt-5 text-xl font-extrabold text-primary">
                  Drop your CSV file here
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  or choose a file from your device · Maximum 5 MB
                </p>
                <input
                  ref={inputRef}
                  id="csv-file"
                  type="file"
                  accept=".csv,text/csv"
                  className="sr-only"
                  aria-label="CSV file"
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (file) void processFile(file);
                    event.target.value = "";
                  }}
                />
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Button
                    className="rounded-xl"
                    onClick={() => inputRef.current?.click()}
                    disabled={isReading}
                  >
                    <UploadCloud /> {isReading ? "Reading CSV…" : "Choose CSV file"}
                  </Button>
                  <Button variant="outline" className="rounded-xl" onClick={loadSample}>
                    <FileSpreadsheet /> Use sample data
                  </Button>
                </div>
                <p className="mt-5 text-xs text-muted-foreground">
                  Required columns: date, sales · Optional columns are supported
                </p>
              </div>
              {error ? (
                <p
                  className="mt-4 rounded-xl bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive"
                  role="alert"
                >
                  {error}
                </p>
              ) : null}
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-lg text-primary">Expected CSV format</CardTitle>
              <p className="text-sm text-muted-foreground">A simple structure for the future API</p>
            </CardHeader>
            <CardContent>
              <div className="overflow-hidden rounded-xl border bg-muted/50 font-mono text-xs">
                <div className="grid grid-cols-2 bg-secondary px-4 py-3 font-bold text-primary">
                  <span>date</span>
                  <span>sales</span>
                </div>
                <div className="grid grid-cols-2 px-4 py-3 text-muted-foreground">
                  <span>2026-11-01</span>
                  <span>32480</span>
                </div>
                <div className="grid grid-cols-2 border-t px-4 py-3 text-muted-foreground">
                  <span>2026-11-02</span>
                  <span>35120</span>
                </div>
                <div className="grid grid-cols-2 border-t px-4 py-3 text-muted-foreground">
                  <span>2026-11-03</span>
                  <span>38940</span>
                </div>
              </div>
              <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                {["Use YYYY-MM-DD dates", "Use numeric sales values", "Keep one row per date"].map(
                  (item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="size-4 text-chart-2" /> {item}
                    </li>
                  ),
                )}
              </ul>
            </CardContent>
          </Card>
        </section>

        {preview ? (
          <Card className="mt-6 overflow-hidden shadow-card" data-testid="csv-preview">
            <CardHeader className="flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-accent text-chart-2">
                  <FileSpreadsheet className="size-5" />
                </span>
                <div>
                  <CardTitle className="text-base text-primary">{preview.name}</CardTitle>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {preview.rowCount.toLocaleString("en-US")} rows · {preview.headers.length}{" "}
                    columns ·{" "}
                    {preview.source === "sample" ? "Sample data" : "Local browser preview"}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="self-start text-muted-foreground sm:self-auto"
                onClick={clearPreview}
              >
                <Trash2 /> Clear preview
              </Button>
            </CardHeader>
            <CardContent className="px-0 pb-0">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-left text-sm">
                  <thead className="bg-muted text-xs text-muted-foreground">
                    <tr>
                      {preview.headers.map((header) => (
                        <th key={header} className="px-6 py-3 font-semibold">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {preview.rows.map((row, rowIndex) => (
                      <tr key={`${row[0] ?? "row"}-${rowIndex}`} className="bg-card">
                        {row.map((cell, cellIndex) => (
                          <td
                            key={`${cellIndex}-${cell}`}
                            className="px-6 py-4 text-muted-foreground"
                          >
                            {cell || "—"}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex flex-col gap-4 border-t bg-secondary/40 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-5 text-muted-foreground">
                  Showing the first {preview.rows.length} rows. Ready for a future API connection;
                  no model has run.
                </p>
                <Button asChild variant="outline" className="rounded-xl">
                  <Link to="/prediction">
                    View sample forecast <ArrowRight />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : null}
      </div>
    </main>
  );
}
