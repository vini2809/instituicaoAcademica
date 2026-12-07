import { getPage } from "../../../lib/apiClient";

export function listarCursos(page: number, pageSize: number) {
  return getPage("/cursos", page, pageSize);
}
