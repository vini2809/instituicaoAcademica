import { getPage } from "../../../lib/apiClient";

export function listarProfessores(page: number, pageSize: number) {
  return getPage("/professores", page, pageSize);
}
