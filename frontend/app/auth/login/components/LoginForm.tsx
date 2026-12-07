"use client";

import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";
import { loginUser } from "../services/loginService";

export default function LoginForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setErro("");
    setCarregando(true);

    try {
      const autenticado = await loginUser({ email, senha });

      if (!autenticado) {
        setErro("E-mail ou senha inválidos.");
        return;
      }

      router.replace("/");
    } catch (error: unknown) {
      if (axios.isAxiosError<{ erro?: string }>(error)) {
        setErro(
          error.response?.data?.erro ??
            (error.response
              ? "Não foi possível concluir o acesso. Tente novamente."
              : "Não foi possível conectar à API. Tente novamente."),
        );
      } else {
        throw error;
      }
    } finally {
      setCarregando(false);
    }
  }

  return (
    <section className="w-full max-w-96 rounded-2xl border border-[#d9dfe5] bg-white px-8 py-9 shadow-sm">
      <header className="mb-7 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-[#12243a]">
          Acessar sua conta Institucional
        </h1>
      </header>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <label
            className="block text-sm font-medium text-[#172b40]"
            htmlFor="email"
          >
            E-mail
          </label>
          <input
            className="w-full rounded-lg border border-[#d7dfe7] bg-[#f7f7f8] px-3 py-2 text-sm text-[#172b40] outline-none placeholder:text-[#8994a3] focus:border-[#1d6689] focus:ring-2 focus:ring-[#1d6689]/20"
            id="email"
            name="email"
            placeholder="seu@email.com"
            required
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
        <div className="space-y-2">
          <label
            className="block text-sm font-medium text-[#172b40]"
            htmlFor="password"
          >
            Senha
          </label>
          <input
            className="w-full rounded-lg border border-[#d7dfe7] bg-[#f7f7f8] px-3 py-2 text-sm text-[#172b40] outline-none placeholder:text-[#8994a3] focus:border-[#1d6689] focus:ring-2 focus:ring-[#1d6689]/20"
            id="password"
            minLength={8}
            name="senha"
            placeholder="••••••••"
            required
            type="password"
            value={senha}
            onChange={(event) => setSenha(event.target.value)}
          />
        </div>
        {erro && (
          <p aria-live="polite" className="text-sm text-red-700" role="alert">
            {erro}
          </p>
        )}
        <button
          className="w-full rounded-lg bg-[#1d6689] px-4 py-2.5 font-semibold text-white transition-colors hover:bg-[#185775] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d6689] disabled:cursor-not-allowed disabled:opacity-70"
          disabled={carregando}
          type="submit"
        >
          {carregando ? "Entrando..." : "Entrar"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-[#697586]">
        Não tem conta?{" "}
        <Link
          className="font-medium text-[#1d6689] hover:underline focus-visible:underline"
          href="/auth/register"
        >
          Registrar
        </Link>
      </p>
    </section>
  );
}
