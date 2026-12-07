import { getPage } from "../../../lib/apiClient";

export function listarTurmas(page: number, pageSize: number) {
  return getPage("/turmas", page, pageSize);
}
