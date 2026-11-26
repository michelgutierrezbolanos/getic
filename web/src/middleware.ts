import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Web apagada (2026-11-26) para ahorrar consultas a Supabase: solo se usa la app móvil.
 * Las páginas (ingenieros y panel del supervisor) muestran este aviso sin tocar la base.
 * La API del bot (/api/bot/...) sigue viva porque el matcher excluye api/: el bot guarda
 * y lee los folios por ahí. En true vuelve todo.
 */
const WEB_ACTIVA = false;

const AVISO_APAGADA = `<!doctype html><html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>Getic Vallarta</title></head>
<body style="font-family:system-ui,sans-serif;background:#f3f4f6;color:#111827;margin:0">
<main style="max-width:480px;margin:18vh auto;padding:0 16px;text-align:center">
<h1 style="font-size:22px;margin-bottom:8px">Web en pausa</h1>
<p style="color:#6b7280;line-height:1.5">Por ahora Getic Vallarta se usa solo desde la app móvil.</p>
</main></body></html>`;

export async function middleware(request: NextRequest) {
  if (!WEB_ACTIVA) {
    return new NextResponse(AVISO_APAGADA, {
      status: 503,
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
    });
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isLogin = request.nextUrl.pathname.startsWith("/login");

  if (!user && !isLogin) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  if (user && isLogin) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api/|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
