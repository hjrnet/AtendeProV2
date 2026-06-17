import Link from "next/link";
import { ArrowLeft, BadgeCheck, ExternalLink } from "lucide-react";
import { documentosLegais, type DocumentoLegalSlug } from "@/features/legal/data/documentos-legais";

type PaginaDocumentoLegalProps = {
  documento: DocumentoLegalSlug;
};

export function PaginaDocumentoLegal({ documento }: PaginaDocumentoLegalProps) {
  const item = documentosLegais[documento];
  const Icone = item.icone;

  return (
    <main className="min-h-screen bg-[#f7fbfa] text-[#102524]">
      <section className="border-b border-[#d9e8e4] bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#123c3a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f766e]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            AtendePro
          </Link>
          <Link
            href="/privacidade"
            className="inline-flex items-center gap-2 rounded-md border border-[#c4dbd6] px-3 py-2 text-sm font-semibold text-[#123c3a] hover:bg-[#f1f8f6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f766e]"
          >
            Privacidade
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_18rem]">
          <article className="rounded-lg border border-[#d7e5e1] bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#e7f4f1] text-[#0f766e]">
                <Icone className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#0f766e]">
                  <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                  {item.status}
                </p>
                <h1 className="mt-3 text-3xl font-semibold tracking-normal text-[#102524] sm:text-4xl">
                  {item.titulo}
                </h1>
                <p className="mt-3 max-w-3xl text-base leading-7 text-[#526b67]">{item.subtitulo}</p>
              </div>
            </div>

            <div className="mt-8 space-y-6">
              {item.secoes.map((secao) => (
                <section key={secao.titulo} className="rounded-lg border border-[#e1ece9] bg-[#fbfefd] p-5">
                  <h2 className="text-lg font-semibold text-[#102524]">{secao.titulo}</h2>
                  <ul className="mt-4 space-y-3 text-sm leading-6 text-[#526b67]">
                    {secao.itens.map((linha) => (
                      <li key={linha} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[#0f766e]" />
                        <span>{linha}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </article>

          <aside className="h-fit rounded-lg border border-[#d7e5e1] bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-[#102524]">Versao</p>
            <p className="mt-2 text-sm text-[#526b67]">{item.versao}</p>
            <div className="mt-5 border-t border-[#e1ece9] pt-5">
              <p className="text-sm font-semibold text-[#102524]">Documentos R40</p>
              <div className="mt-3 grid gap-2">
                <Link className="text-sm font-semibold text-[#0f766e] hover:text-[#0b5f59]" href="/termos">
                  Termos de uso
                </Link>
                <Link className="text-sm font-semibold text-[#0f766e] hover:text-[#0b5f59]" href="/privacidade">
                  Politica de privacidade
                </Link>
                <Link className="text-sm font-semibold text-[#0f766e] hover:text-[#0b5f59]" href="/consentimento">
                  Consentimento
                </Link>
                <Link className="text-sm font-semibold text-[#0f766e] hover:text-[#0b5f59]" href="/politica-ia">
                  Politica de IA
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
