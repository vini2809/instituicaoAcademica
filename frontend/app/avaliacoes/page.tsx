import EntityPage from "../../components/EntityPage";

export default function AvaliacoesPage() {
  return (
    <EntityPage
      title="Avaliações"
      columns={[
        { key: "id", label: "ID" },
        { key: "idAluno", label: "Aluno" },
        { key: "idTurma", label: "Turma" },
        { key: "nota", label: "Nota" },
      ]}
    />
  );
}
