import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const rotasPublicas = new Set(["/auth/login", "/auth/register"]);

export function proxy(request: NextRequest) {
  const caminho = request.nextUrl.pathname;
  const token = request.cookies.get("token")?.value;

  if (caminho.startsWith("/api")) {
    if (!token) {
      return NextResponse.next();
    }

    const cabecalhos = new Headers(request.headers);
    cabecalhos.set("Authorization", `Bearer ${token}`);

    return NextResponse.next({
      request: {
        headers: cabecalhos,
      },
    });
  }

  if (rotasPublicas.has(caminho) || token) {
    return NextResponse.next();
  }

  return NextResponse.redirect(new URL("/auth/login", request.url));
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};