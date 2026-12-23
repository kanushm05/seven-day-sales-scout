export type ParsedCsv = {
  headers: string[];
  rows: string[][];
};

export function parseCsv(text: string): ParsedCsv {
  const records: string[][] = [];
  let record: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    const nextCharacter = text[index + 1];

    if (character === '"') {
      if (inQuotes && nextCharacter === '"') {
        field += '"';
        index += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (character === "," && !inQuotes) {
      record.push(field.trim());
      field = "";
    } else if ((character === "\n" || character === "\r") && !inQuotes) {
      if (character === "\r" && nextCharacter === "\n") index += 1;
      record.push(field.trim());
      field = "";
      if (record.some((value) => value.length > 0)) records.push(record);
      record = [];
    } else {
      field += character;
    }
  }

  record.push(field.trim());
  if (record.some((value) => value.length > 0)) records.push(record);

  const headers = records[0] ?? [];
  return { headers, rows: records.slice(1) };
}

export function hasRequiredSalesColumns(headers: string[]) {
  const normalized = headers.map((header) => header.trim().toLowerCase());
  return normalized.includes("date") && normalized.includes("sales");
}
