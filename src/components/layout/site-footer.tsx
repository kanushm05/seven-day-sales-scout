import { Link } from "@tanstack/react-router";

import { Logo } from "@/components/layout/logo";

export function SiteFooter() {
  return (
    <footer className="bg-hero text-hero-foreground">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <Logo inverse />
          <p className="mt-4 max-w-md text-sm leading-6 text-hero-muted">
            An engineering project exploring retail sales prediction with LSTM networks. Currently a
            frontend demonstration using clearly labeled sample data.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-hero-muted">
          <Link to="/dashboard" className="transition-colors hover:text-hero-foreground">
            Dashboard
          </Link>
          <Link to="/prediction" className="transition-colors hover:text-hero-foreground">
            Prediction
          </Link>
          <Link to="/upload" className="transition-colors hover:text-hero-foreground">
            Upload
          </Link>
          <Link to="/about" className="transition-colors hover:text-hero-foreground">
            About project
          </Link>
        </div>
      </div>
      <div className="border-t border-hero-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-hero-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>Sales Forecasting System · Engineering Project</span>
          <span>Frontend demonstration · No model API connected</span>
        </div>
      </div>
    </footer>
  );
}
