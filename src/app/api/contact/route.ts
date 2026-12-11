import { NextResponse } from "next/server";
import { parseContact, validateContact } from "@/lib/contact";

/**
 * Sol·licitud del formulari de contacte. Valida igual que el navegador.
 * PENDENT: encara no s'envia. El briefing v2.1 diu que ha d'arribar a gestgroup@gestgroup.es; l'enviament
 * (Resend) és a la PR #5. Mentre no hi sigui, la resposta diu `delivered: false` perquè ningú no es
 * pensi que ha arribat a algú.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const input = parseContact(body);
  if (!input) return NextResponse.json({ ok: false }, { status: 400 });
  const errors = validateContact(input);
  if (Object.keys(errors).length > 0) return NextResponse.json({ ok: false, errors }, { status: 422 });
  return NextResponse.json({ ok: true, delivered: false });
}
