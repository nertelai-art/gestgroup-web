import { afterEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const valid = { name: "Marta", company: "Exemple, S.L.", email: "marta@exemple.cat", phone: "972 000 000", services: ["gestworld"], privacy: true };
const post = (body: unknown) => POST(new Request("http://localhost/api/contact", { method: "POST", body: JSON.stringify(body) }));

function configure() {
  vi.stubEnv("RESEND_API_KEY", "re_prova");
  vi.stubEnv("MAIL_FROM", "Web Gestgroup <web@nertel.ai>");
  vi.stubEnv("MAIL_TO", "gestgroup@gestgroup.es");
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("POST /api/contact", () => {
  it("sense configuració no envia res i ho diu", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    const fetcher = vi.fn();
    vi.stubGlobal("fetch", fetcher);
    expect(await (await post(valid)).json()).toEqual({ ok: true, delivered: false });
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("configurat, envia el correu a Gestgroup amb la línia triada", async () => {
    configure();
    const fetcher = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetcher);
    expect(await (await post(valid)).json()).toEqual({ ok: true, delivered: true });
    const mail = JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body)) as { to: string[]; text: string };
    expect(mail.to).toEqual(["gestgroup@gestgroup.es"]);
    expect(mail.text).toContain("Servicio de interés: GestWorld");
  });

  it("si el proveïdor falla, respon amb un error i no escriu les dades al registre", async () => {
    configure();
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("error", { status: 500 })));
    expect((await post(valid)).status).toBe(502);
    expect(JSON.stringify(log.mock.calls)).not.toContain("marta@exemple.cat");
  });

  it("un robot que omple el parany creu que ha enviat, però no surt res", async () => {
    configure();
    const fetcher = vi.fn();
    vi.stubGlobal("fetch", fetcher);
    expect(await (await post({ ...valid, website: "http://spam.test" })).json()).toEqual({ ok: true, delivered: true });
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("rebutja una sol·licitud incompleta", async () => {
    expect((await post({ ...valid, email: "marta@" })).status).toBe(422);
    expect((await post(null)).status).toBe(400);
  });
});
