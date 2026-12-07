import { getPage } from "../../../lib/apiClient";

export function listarAvaliacoes(page: number, pageSize: number) {
  return getPage("/avaliacoes", page, pageSize);
}
