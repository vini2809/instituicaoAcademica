import { getPage } from "../../../lib/apiClient";

export function listarMaterias(page: number, pageSize: number) {
  return getPage("/materias", page, pageSize);
}
