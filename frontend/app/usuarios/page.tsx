"use client";

import EntityPage from "../../components/EntityPage";
import { listarUsuarios } from "./services/usuariosService";

export default function UsuariosPage() {
  return (
    <EntityPage
      title="Usuários"
      columns={[
        { key: "id", label: "ID" },
        { key: "nome", label: "Nome" },
        { key: "email", label: "E-mail" },
        { key: "permissao", label: "Permissão" },
        { key: "status", label: "Status" },
        { key: "dataDeCriacao", label: "Data de criação" },
      ]}
      loadData={listarUsuarios}
    />
  );
}
