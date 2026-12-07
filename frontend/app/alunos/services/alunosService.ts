import { getPage } from "../../../lib/apiClient";

export function listarAlunos(page: number, pageSize: number) {
  return getPage("/alunos", page, pageSize);
}
