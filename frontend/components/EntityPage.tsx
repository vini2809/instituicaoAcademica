import DataTable, { type TableColumn, type TableRow } from "./DataTable";

type EntityPageProps = {
  title: string;
  columns: TableColumn[];
  rows?: TableRow[];
};

export default function EntityPage({
  title,
  columns,
  rows = [],
}: EntityPageProps) {
  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 px-6 py-8">
      <h1 className="text-2xl font-bold text-[#12243a]">{title}</h1>
      <DataTable columns={columns} rows={rows} />
    </main>
  );
}
