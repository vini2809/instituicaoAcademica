import { getPage } from "../../../lib/apiClient";

export function listarInstituicoes(page: number, pageSize: number) {
  return getPage("/instituicoes", page, pageSize);
}
