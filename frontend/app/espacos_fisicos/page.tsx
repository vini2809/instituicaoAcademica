"use client";

import EntityPage from "../../components/EntityPage";
import { listarEspacosFisicos } from "./services/espacosFisicosService";

export default function EspacosFisicosPage() {
  return (
    <EntityPage
      title="Espaços físicos"
      columns={[
        { key: "id", label: "ID" },
        { key: "nome", label: "Nome" },
        { key: "endereco", label: "Endereço" },
        { key: "idInstituicao", label: "Instituição" },
      ]}
      loadData={listarEspacosFisicos}
    />
  );
}
