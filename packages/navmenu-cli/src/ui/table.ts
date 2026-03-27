import Table from "cli-table3";

export function printTable(headers: string[], rows: string[][]) {
  const table = new Table({ head: headers });
  for (const r of rows) table.push(r);
  console.log(table.toString());
}
