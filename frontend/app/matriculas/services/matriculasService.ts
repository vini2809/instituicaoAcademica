import { getPage } from "../../../lib/apiClient";

export function listarMatriculas(page: number, pageSize: number) {
  return getPage("/matriculas", page, pageSize);
}
