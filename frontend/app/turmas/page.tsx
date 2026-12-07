"use client";

import EntityPage from "../../components/EntityPage";
import { listarTurmas } from "./services/turmasService";

export default function TurmasPage() {
  return (
    <EntityPage
      title="Turmas"
      columns={[
        { key: "id", label: "ID" },
        { key: "idProfessor", label: "Professor" },
        { key: "idMateria", label: "Matéria" },
        { key: "semestre", label: "Semestre" },
        { key: "diaDaSemana", label: "Dia da semana" },
        { key: "horaInicio", label: "Início" },
        { key: "horaFim", label: "Fim" },
        { key: "status", label: "Status" },
      ]}
      loadData={listarTurmas}
    />
  );
}
