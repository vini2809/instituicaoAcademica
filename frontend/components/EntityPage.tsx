"use client";

import { useEffect, useState } from "react";
import DataTable, { type TableColumn, type TableRow } from "./DataTable";
import type { ApiPage } from "../lib/apiClient";

type EntityPageProps = {
  title: string;
  columns: TableColumn[];
  loadData: (page: number, pageSize: number) => Promise<ApiPage>;
};

export default function EntityPage({
  title,
  columns,
  loadData,
}: EntityPageProps) {
  const [rows, setRows] = useState<TableRow[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [hasNextPage, setHasNextPage] = useState(false);

  useEffect(() => {
    let active = true;

    loadData(page, pageSize)
      .then((data) => {
        if (active) {
          setRows(data.rows);
          setHasNextPage(data.hasNextPage);
        }
      })
      .catch(() => {
        if (active) {
          setError("Não foi possível carregar os dados.");
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [loadData, page, pageSize]);

  function changePage(nextPage: number) {
    setIsLoading(true);
    setError("");
    setPage(nextPage);
  }

  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 px-6 py-8">
      <h1 className="text-2xl font-bold text-[#12243a]">{title}</h1>
      {isLoading ? (
        <p>Carregando registros...</p>
      ) : error ? (
        <p aria-live="polite" className="text-red-700" role="alert">
          {error}
        </p>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <label className="flex items-center gap-2 text-sm text-[#34475b]">
              Registros por página
              <select
                className="rounded border border-[#d7dfe7] bg-white px-2 py-1"
                onChange={(event) => {
                  setIsLoading(true);
                  setError("");
                  setPage(1);
                  setPageSize(Number(event.target.value));
                }}
                value={pageSize}
              >
                {[10, 20, 50, 100].map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </label>
            <div className="flex items-center gap-3 text-sm text-[#34475b]">
              <span>Página {page}</span>
              <button
                className="rounded border border-[#d7dfe7] px-3 py-1 disabled:opacity-50"
                disabled={page === 1}
                onClick={() => changePage(page - 1)}
                type="button"
              >
                Anterior
              </button>
              <button
                className="rounded border border-[#d7dfe7] px-3 py-1 disabled:opacity-50"
                disabled={!hasNextPage}
                onClick={() => changePage(page + 1)}
                type="button"
              >
                Próxima
              </button>
            </div>
          </div>
          <DataTable columns={columns} rows={rows} />
        </>
      )}
    </main>
  );
}
