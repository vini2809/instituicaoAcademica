"use client";

import { useState } from "react";
import type { ApiRecord } from "../lib/apiClient";

export type TableColumn = {
  key: string;
  label: string;
};

export type TableRow = ApiRecord;

type DataTableProps = {
  columns: TableColumn[];
  rows: TableRow[];
};

export default function DataTable({ columns, rows }: DataTableProps) {
  const [search, setSearch] = useState("");

  const filteredRows = rows.filter((row) =>
    columns.some((column) =>
      String(row[column.key] ?? "")
        .toLowerCase()
        .includes(search.toLowerCase()),
    ),
  );

  return (
    <section className="space-y-4 rounded-xl border border-[#d9dfe5] bg-white p-5 shadow-sm">
      <label className="block space-y-2 text-sm font-medium text-[#172b40]">
        <span>Pesquisar nesta página</span>
        <input
          className="w-full max-w-sm rounded-lg border border-[#d7dfe7] px-3 py-2 font-normal outline-none focus:border-[#1d6689] focus:ring-2 focus:ring-[#1d6689]/20"
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Digite para filtrar"
          type="search"
          value={search}
        />
      </label>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#d9dfe5] text-[#34475b]">
              {columns.map((column) => (
                <th className="px-3 py-3 font-semibold" key={column.key}>
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredRows.map((row, index) => (
              <tr className="border-b border-[#edf0f3]" key={index}>
                {columns.map((column) => (
                  <td className="px-3 py-3 text-[#34475b]" key={column.key}>
                    {row[column.key] ?? "—"}
                  </td>
                ))}
              </tr>
            ))}
            {filteredRows.length === 0 && (
              <tr>
                <td
                  className="px-3 py-6 text-center text-[#697586]"
                  colSpan={Math.max(columns.length, 1)}
                >
                  {rows.length === 0
                    ? "Nenhum registro disponível."
                    : "Nenhum resultado encontrado."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
