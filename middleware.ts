import { NextRequest, NextResponse } from "next/server";

function unauthorized() {
  return new NextResponse("Acceso privado. Introduce las credenciales de Alexia Mobile.", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Alexia Mobile", charset="UTF-8"',
      "Cache-Control": "no-store",
    },
  });
}

export function middleware(request: NextRequest) {
  const expectedUser = process.env.ALEXIA_MOBILE_USER;
  const expectedPassword = process.env.ALEXIA_MOBILE_PASSWORD;

  // Fail closed: never expose the app if the private-access secrets are missing.
  if (!expectedUser || !expectedPassword) {
    return new NextResponse("Falta configurar ALEXIA_MOBILE_USER y ALEXIA_MOBILE_PASSWORD en Vercel.", {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const authorization = request.headers.get("authorization");
  if (!authorization?.startsWith("Basic ")) return unauthorized();

  try {
    const decoded = atob(authorization.slice(6));
    const separator = decoded.indexOf(":");
    if (separator < 0) return unauthorized();

    const user = decoded.slice(0, separator);
    const password = decoded.slice(separator + 1);
    if (user !== expectedUser || password !== expectedPassword) return unauthorized();

    const response = NextResponse.next();
    response.headers.set("Cache-Control", "private, no-store, max-age=0");
    response.headers.set("Vary", "Authorization");
    return response;
  } catch {
    return unauthorized();
  }
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)"],
};
