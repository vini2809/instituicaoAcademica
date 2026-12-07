"use client";

import EntityPage from "../../components/EntityPage";
import { listarInstituicoes } from "./services/instituicoesService";

export default function InstituicoesPage() {
  return (
    <EntityPage
      title="Instituições"
      columns={[
        { key: "id", label: "ID" },
        { key: "nome", label: "Nome" },
        { key: "cnpj", label: "CNPJ" },
        { key: "dataDeFundacao", label: "Data de fundação" },
      ]}
      loadData={listarInstituicoes}
    />
  );
}
