import Link from "next/link";
import Logo from "@/components/Logo";

export const legalLinkCls = "text-primary underline underline-offset-4";
export const legalListCls = "list-disc space-y-2 pl-5 marker:text-fg-muted";

/** Fecha visible de la última revisión de los textos legales. Cámbiala cada vez que edites uno. */
export const LEGAL_UPDATED = "7 de diciembre de 2026";

/** Marco común de las páginas legales: cabecera mínima, título y fecha de actualización. */
export default function LegalLayout({
  title,
  updated,
  children,
}: {
  title: string;
  /** Fecha visible, p. ej. "7 de diciembre de 2026". */
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="border-b border-line">
        <div className="container flex h-14 items-center justify-between">
          <Link href="/" aria-label="Nexo ERP, inicio">
            <Logo />
          </Link>
          <Link href="/" className="text-sm text-primary underline underline-offset-4">
            Volver al inicio
          </Link>
        </div>
      </header>
      <main id="contenido" tabIndex={-1} className="container py-16 focus-visible:ring-0 sm:py-24">
        <div className="grid grid-cols-12 gap-x-2 md:gap-x-6">
          <article className="col-span-12 lg:col-span-8 lg:col-start-3">
            <p className="folio">Legal</p>
            <h1 className="mt-2 text-h2">{title}</h1>
            <p className="mt-3 text-sm text-fg-muted">Última actualización: {updated}</p>
            <div className="mt-10 text-[15px] leading-relaxed text-fg-medium">{children}</div>
          </article>
        </div>
      </main>
    </>
  );
}

/** Apartado numerado de una página legal. */
export function LegalSection({ id, n, title, children }: { id: string; n: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="border-t border-line pt-8 [&:not(:first-child)]:mt-10">
      <h2 id={`${id}-t`} className="flex items-baseline gap-3 text-h3">
        <span className="folio">{n}</span>
        {title}
      </h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}
