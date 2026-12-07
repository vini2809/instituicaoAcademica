import Link from "next/link";

export default function Header() {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-[#d9dfe5] bg-white px-6 py-4">
      <Link className="text-lg font-bold text-[#12243a]" href="/">
        Instituição Acadêmica
      </Link>
      <Link
        className="rounded-lg border border-[#1d6689] px-4 py-2 text-sm font-medium text-[#1d6689] hover:bg-[#f1f7fa]"
        href="/perfil"
      >
        Alterar meu perfil
      </Link>
    </header>
  );
}
