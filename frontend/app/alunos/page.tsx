"use client";

import EntityPage from "../../components/EntityPage";
import { listarAlunos } from "./services/alunosService";

export default function AlunosPage() {
  return (
    <EntityPage
      title="Alunos"
      columns={[
        { key: "id", label: "ID" },
        { key: "nome", label: "Nome" },
        { key: "cpf", label: "CPF" },
        { key: "dataDeNascimento", label: "Data de nascimento" },
        { key: "status", label: "Status" },
      ]}
      loadData={listarAlunos}
    />
  );
}
