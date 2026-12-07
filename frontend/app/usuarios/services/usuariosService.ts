import { getPage } from "../../../lib/apiClient";

export function listarUsuarios(page: number, pageSize: number) {
  return getPage("/usuarios", page, pageSize);
}
