import { NextResponse, type NextRequest } from "next/server";
import { pickLocale } from "@/i18n/config";

/** L'arrel porta a l'idioma que demana el navegador; cada idioma té la seva adreça. */
export function proxy(request: NextRequest) {
  const locale = pickLocale(request.headers.get("accept-language"));
  const response = NextResponse.redirect(new URL(`/${locale}`, request.url));
  // Sense això, una memòria cau podria servir l'idioma d'un visitant a un altre.
  response.headers.set("Vary", "Accept-Language");
  return response;
}

export const config = { matcher: ["/"] };
