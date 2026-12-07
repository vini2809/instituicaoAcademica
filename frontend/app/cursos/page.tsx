import EntityPage from "../../components/EntityPage";

export default function CursosPage() {
  return (
    <EntityPage
      title="Cursos"
      columns={[
        { key: "id", label: "ID" },
        { key: "nome", label: "Nome" },
        { key: "descricao", label: "Descrição" },
        { key: "cargaHoraria", label: "Carga horária" },
        { key: "quantidadeDeSemestres", label: "Semestres" },
        { key: "idInstituicao", label: "Instituição" },
        { key: "idEspacoFisico", label: "Espaço físico" },
        { key: "status", label: "Status" },
      ]}
    />
  );
}
