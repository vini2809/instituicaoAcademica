import Link from "next/link";

const paginas = [
  { href: "/", nome: "Início" },
  { href: "/usuarios", nome: "Usuários" },
  { href: "/alunos", nome: "Alunos" },
  { href: "/professores", nome: "Professores" },
  { href: "/cursos", nome: "Cursos" },
  { href: "/materias", nome: "Matérias" },
  { href: "/turmas", nome: "Turmas" },
  { href: "/avaliacoes", nome: "Avaliações" },
  { href: "/matriculas", nome: "Matrículas" },
  { href: "/espacos_fisicos", nome: "Espaços físicos" },
  { href: "/instituicoes", nome: "Instituições" },
];

export default function Navbar() {
  return (
    <nav
      aria-label="Navegação principal"
      className="border-b border-[#d9dfe5] bg-white px-6 py-3"
    >
      <ul className="flex flex-wrap gap-x-5 gap-y-2">
        {paginas.map((pagina) => (
          <li key={pagina.href}>
            <Link
              className="text-sm text-[#34475b] hover:text-[#1d6689] hover:underline"
              href={pagina.href}
            >
              {pagina.nome}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
