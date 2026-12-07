import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const credenciais = await request.json();
  const respostaApi = await fetch("http://localhost:3000/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credenciais),
    cache: "no-store",
  });
  const dados = await respostaApi.json();

  if (!respostaApi.ok) {
    return NextResponse.json(dados, { status: respostaApi.status });
  }

  const resposta = NextResponse.json({ sucesso: true });

  resposta.cookies.set("token", dados.token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60,
  });

  return resposta;
}
