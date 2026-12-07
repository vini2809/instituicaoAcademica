import { NextResponse, type NextRequest } from "next/server";

const rotasPublicas = ["/auth/login", "/auth/register"];

export function proxy(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const rotaEhPublica = rotasPublicas.includes(request.nextUrl.pathname);

  if (!token && !rotaEhPublica) {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }

  if (token && rotaEhPublica) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api/|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
