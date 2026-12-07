import EntityPage from "../../components/EntityPage";

export default function MatriculasPage() {
  return (
    <EntityPage
      title="Matrículas"
      columns={[
        { key: "id", label: "ID" },
        { key: "idAluno", label: "Aluno" },
        { key: "idCurso", label: "Curso" },
        { key: "dataMatricula", label: "Data da matrícula" },
        { key: "situacaoMatricula", label: "Situação" },
      ]}
    />
  );
}
