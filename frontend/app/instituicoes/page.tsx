import EntityPage from "../../components/EntityPage";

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
    />
  );
}
