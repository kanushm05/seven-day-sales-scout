import { describe, expect, it } from "vitest";

import { hasRequiredSalesColumns, parseCsv } from "@/lib/csv";

describe("CSV preview parsing", () => {
  it("parses sales rows and recognizes required columns", () => {
    const parsed = parseCsv("date,sales\n2026-11-01,32480\n2026-11-02,35120");

    expect(parsed.headers).toEqual(["date", "sales"]);
    expect(parsed.rows).toHaveLength(2);
    expect(hasRequiredSalesColumns(parsed.headers)).toBe(true);
  });

  it("keeps commas inside quoted fields together", () => {
    const parsed = parseCsv('date,store,sales\n2026-11-01,"Downtown, Central",32480');

    expect(parsed.rows[0]).toEqual(["2026-11-01", "Downtown, Central", "32480"]);
  });

  it("rejects a header without both required columns", () => {
    expect(hasRequiredSalesColumns(["day", "revenue"])).toBe(false);
  });
});
