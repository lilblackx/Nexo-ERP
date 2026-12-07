import {
  ArrowUp,
  Banknote,
  CalendarDays,
  CircleHelp,
  FileText,
  LayoutGrid,
  Mail,
  MessageCircle,
  Network,
  Send,
  ShieldCheck,
  WifiOff,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import Logo from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { CONTACTS, CONTACT_EMAIL, NAV_LINKS, WA_DEMO, whatsappLink } from "@/lib/config";

const NAV_ICONS: Record<string, LucideIcon> = {
  "#sin-internet": WifiOff,
  "#dia": CalendarDays,
  "#cobro": Banknote,
  "#modulos": LayoutGrid,
  "#red": Network,
  "#preguntas": CircleHelp,
  "#contacto": Send,
};

const linkCls = "inline-flex items-center gap-2 text-fg-medium transition-colors hover:text-primary";
const barLinkCls = "inline-flex items-center transition-colors hover:text-primary";
const iconCls = "h-4 w-4 shrink-0 text-fg-muted";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-page pb-16 sm:pb-0">
      <div className="container grid grid-cols-12 gap-x-2 gap-y-10 py-14 md:gap-x-6">
        <div className="col-span-12 md:col-span-5">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-fg-medium">
            Sistema de gestión de escritorio para distribuidoras y mayoristas en Venezuela. Para Windows, con SQL
            Server en tu red local.
          </p>
          <Button asChild className="mt-6">
            <a href={WA_DEMO} target="_blank" rel="noopener noreferrer">
              Pedir una demostración
            </a>
          </Button>
        </div>

        <nav aria-label="Secciones" className="col-span-12 sm:col-span-6 md:col-span-3 md:col-start-7">
          <p className="folio">Secciones</p>
          <ul className="mt-3 space-y-2 text-sm">
            {[...NAV_LINKS, { href: "#contacto", label: "Contacto" }].map((l) => {
              const Icon = NAV_ICONS[l.href];
              return (
                <li key={l.href}>
                  <a href={l.href} className={linkCls}>
                    {Icon && <Icon aria-hidden className={iconCls} />}
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="col-span-12 sm:col-span-6 md:col-span-3">
          <p className="folio">Contacto</p>
          <ul className="mt-3 space-y-2 text-sm">
            {CONTACTS.map((c) => (
              <li key={c.number}>
                <a
                  href={whatsappLink("Hola, quiero información sobre Nexo ERP.", c.number)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`num ${linkCls}`}
                >
                  <MessageCircle aria-hidden className={iconCls} />
                  {c.display}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className={`${linkCls} break-words`}>
                <Mail aria-hidden className={iconCls} />
                {CONTACT_EMAIL}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container flex flex-col justify-between gap-1 py-5 text-xs text-fg-muted sm:flex-row">
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>© {new Date().getFullYear()} Nexo ERP.</span>
            <Link href="/privacidad" className={`${barLinkCls} gap-1.5`}>
              <ShieldCheck aria-hidden className="h-3.5 w-3.5 shrink-0" />
              Aviso de privacidad
            </Link>
            <Link href="/terminos" className={`${barLinkCls} gap-1.5`}>
              <FileText aria-hidden className="h-3.5 w-3.5 shrink-0" />
              Términos de uso
            </Link>
            <a href="#inicio" className={`${barLinkCls} gap-1.5`}>
              <ArrowUp aria-hidden className="h-3.5 w-3.5 shrink-0" />
              Volver arriba
            </a>
          </p>
          <p className="max-w-md text-fg-medium sm:text-right">
            Las pantallas, nombres, tasas y cifras de este sitio son{" "}
            <Link href="/terminos#datos-de-ejemplo" className="underline underline-offset-4 hover:text-primary">
              ejemplos con datos ficticios
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
