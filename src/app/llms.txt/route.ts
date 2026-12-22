import { getDictionary } from "@/i18n/dictionaries";
import { llmsText } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  return new Response(llmsText(getDictionary("es")), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
