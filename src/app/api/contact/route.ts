import { NextResponse } from "next/server";
import { isTrapped, parseContact, validateContact } from "@/lib/contact";
import { mailConfig, sendContactMail } from "@/lib/contact-mail";

/**
 * Sol·licitud del formulari de contacte. Valida igual que el navegador i l'envia per correu a Gestgroup
 * (`src/lib/contact-mail.ts`; el briefing v2.1 diu que ha d'arribar a gestgroup@gestgroup.es). Sense
 * l'enviament configurat no s'envia enlloc, i la resposta diu `delivered: false` i la pantalla
 * dona el telèfon en lloc de les gràcies.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const input = parseContact(body);
  if (!input) return NextResponse.json({ ok: false }, { status: 400 });
  const errors = validateContact(input);
  if (Object.keys(errors).length > 0) return NextResponse.json({ ok: false, errors }, { status: 422 });
  // Al robot se li respon com si s'hagués enviat, perquè no ho torni a provar.
  if (isTrapped(body)) return NextResponse.json({ ok: true, delivered: true });

  const config = mailConfig();
  if (!config) return NextResponse.json({ ok: true, delivered: false });
  try {
    await sendContactMail(input, config);
    return NextResponse.json({ ok: true, delivered: true });
  } catch (error) {
    // Al registre de Vercel, sense les dades de qui escriu.
    console.error("contact: no s'ha pogut enviar el correu", error instanceof Error ? error.message : error);
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
