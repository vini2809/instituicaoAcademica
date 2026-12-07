"use client";

import EntityPage from "../../components/EntityPage";
import { listarProfessores } from "./services/professoresService";

export default function ProfessoresPage() {
  return (
    <EntityPage
      title="Professores"
      columns={[
        { key: "id", label: "ID" },
        { key: "nome", label: "Nome" },
        { key: "cpf", label: "CPF" },
        { key: "dataDeNascimento", label: "Data de nascimento" },
        { key: "idInstituicao", label: "Instituição" },
        { key: "dataContratacao", label: "Data de contratação" },
        { key: "status", label: "Status" },
      ]}
      loadData={listarProfessores}
    />
  );
}
