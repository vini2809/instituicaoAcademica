"use client";

import EntityPage from "../../components/EntityPage";
import { listarMaterias } from "./services/materiasService";

export default function MateriasPage() {
  return (
    <EntityPage
      title="Matérias"
      columns={[
        { key: "id", label: "ID" },
        { key: "nome", label: "Nome" },
        { key: "descricao", label: "Descrição" },
        { key: "cargaHoraria", label: "Carga horária" },
        { key: "obrigatoriedade", label: "Obrigatoriedade" },
        { key: "idCurso", label: "Curso" },
        { key: "idMateriaPreRequisito", label: "Pré-requisito" },
        { key: "status", label: "Status" },
      ]}
      loadData={listarMaterias}
    />
  );
}
