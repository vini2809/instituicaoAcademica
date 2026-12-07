import { getPage } from "../../../lib/apiClient";

export function listarEspacosFisicos(page: number, pageSize: number) {
  return getPage("/espacos_fisicos", page, pageSize);
}
