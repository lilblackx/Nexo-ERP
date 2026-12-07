"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { DEMO_LABEL } from "@/lib/demo";
import { useInView } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import Window from "./Window";
import {
  AbonoDialog,
  AbrirCajaDialog,
  AutorizacionDialog,
  DevolucionDialog,
  NotaCreditoDialog,
  NuevaFacturaDialog,
  TasaRegistroDialog,
  draftDiscount,
  draftHero,
  type DraftView,
} from "./dialogs";
import { PanelScreen, FacturacionScreen, ProductosScreen, TasasScreen } from "./screens-a";
import {
  AuditoriaScreen,
  CajasScreen,
  ComisionesScreen,
  ComprasScreen,
  CxcScreen,
  LicenciaScreen,
  READONLY_BANNER_SUFFIX,
  ReportesScreen,
  type ComprasTab,
  type LicenseState,
} from "./screens-b";

export type ScreenId =
  | "panel"
  | "facturacion"
  | "compras"
  | "productos"
  | "cxc"
  | "reportes"
  | "comisiones"
  | "tasas"
  | "cajas"
  | "auditoria"
  | "licencia";

export type DialogId =
  | "nueva-factura"
  | "autorizacion"
  | "tasa-registro"
  | "tasa-brusco"
  | "abono"
  | "abrir-caja"
  | "devolucion"
  | "nota-credito";

/** Región de la ventana (en píxeles lógicos de 1280 × 752) que se muestra a escala legible. */
export interface Crop {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface FrameSpec {
  screen: ScreenId;
  dialog?: DialogId;
  /** Pestaña del diálogo "Nueva Factura". */
  tab?: "factura" | "pagos";
  /** Factura en curso: "hero" (FV-000013), "descuento" (FV-000010) o una propia. */
  draft?: "hero" | "descuento" | DraftView;
  comprasTab?: ComprasTab;
  /** Vista del rol vendedor ("Mis Comisiones"). */
  mine?: boolean;
  license?: LicenseState;
}

const FULL: Crop = { x: 0, y: 0, w: 1280, h: 752 };
const SMALL_VIEWPORT = 560;

const CRUMB: Record<ScreenId, [active: string, crumb: string]> = {
  panel: ["Panel General", "Panel General"],
  facturacion: ["Facturación", "Facturación / Ventas"],
  compras: ["Compras", "Compras"],
  productos: ["Productos", "Inventario"],
  cxc: ["Cuentas por Cobrar", "Cuentas por Cobrar"],
  reportes: ["Reportes", "Reportes"],
  comisiones: ["Comisiones", "Comisiones"],
  tasas: ["Tasas de Cambio", "Tasas de Cambio"],
  cajas: ["Cajas", "Cajas"],
  auditoria: ["Auditoría", "Auditoría"],
  licencia: ["Configuración", "Configuración"],
};

export const SCREEN_NAME: Record<ScreenId, string> = {
  panel: "Panel General",
  facturacion: "Facturación",
  compras: "Compras",
  productos: "Productos",
  cxc: "Cuentas por Cobrar",
  reportes: "Reportes",
  comisiones: "Comisiones",
  tasas: "Tasas de Cambio",
  cajas: "Cajas",
  auditoria: "Auditoría",
  licencia: "Configuración > Licencia",
};

function resolveDraft(d: FrameSpec["draft"]): DraftView {
  if (d === "descuento") return draftDiscount();
  if (typeof d === "object") return d;
  return draftHero();
}

function Screen({ spec }: { spec: FrameSpec }): ReactNode {
  switch (spec.screen) {
    case "panel":
      return <PanelScreen />;
    case "facturacion":
      return <FacturacionScreen />;
    case "compras":
      return <ComprasScreen tab={spec.comprasTab} />;
    case "productos":
      return <ProductosScreen />;
    case "cxc":
      return <CxcScreen />;
    case "reportes":
      return <ReportesScreen />;
    case "comisiones":
      return <ComisionesScreen mine={spec.mine} />;
    case "tasas":
      return <TasasScreen />;
    case "cajas":
      return <CajasScreen />;
    case "auditoria":
      return <AuditoriaScreen />;
    case "licencia":
      return <LicenciaScreen state={spec.license} />;
  }
}

function Overlay({ spec }: { spec: FrameSpec }): ReactNode {
  switch (spec.dialog) {
    case "nueva-factura":
      return <NuevaFacturaDialog tab={spec.tab ?? "pagos"} draft={resolveDraft(spec.draft)} />;
    case "autorizacion":
      return (
        <>
          <NuevaFacturaDialog tab="factura" draft={draftDiscount()} />
          <AutorizacionDialog />
        </>
      );
    case "tasa-registro":
      return <TasaRegistroDialog />;
    case "tasa-brusco":
      return <TasaRegistroDialog typo />;
    case "abono":
      return <AbonoDialog />;
    case "abrir-caja":
      return <AbrirCajaDialog />;
    case "devolucion":
      return <DevolucionDialog />;
    case "nota-credito":
      return <NotaCreditoDialog />;
    default:
      return null;
  }
}

/** Ventana de Nexo ERP ya compuesta (sin escalar). Útil para pruebas y para el juego de cobro. */
export function FrameWindow({ spec }: { spec: FrameSpec }) {
  const [active, crumb] = CRUMB[spec.screen];
  const banner =
    spec.screen === "licencia" && spec.license && spec.license !== "ACTIVA"
      ? `${spec.license === "VALIDAR_EN_LINEA" ? "Validación pendiente: el servidor lleva más de 7 días sin renovar." : "Licencia no activa."} ${READONLY_BANNER_SUFFIX}`
      : undefined;
  return (
    <Window
      active={active}
      crumb={crumb}
      banner={banner}
      role={spec.mine ? "VENDEDOR" : "ADMIN"}
      overlay={<Overlay spec={spec} />}
    >
      <Screen spec={spec} />
    </Window>
  );
}

export interface AppFrameProps extends FrameSpec {
  /** Qué muestra, en una frase (figcaption). */
  caption: ReactNode;
  /** Recorte en pantallas anchas. Por defecto, la ventana completa. */
  focus?: Crop;
  /** Recorte en contenedores angostos (móvil): texto a escala legible. */
  mobileFocus?: Crop;
  /** Oculta el pie con la leyenda (cuando el contenedor ya la lleva). */
  hideCaption?: boolean;
  /**
   * Monta la ventana desde el primer render (HTML del servidor). Solo para la que se ve al cargar (hero) o
   * la que cambia de pantalla en sitio (escenario sticky). Las demás se montan al acercarse al viewport:
   * HTML y DOM iniciales más livianos, y el hueco queda reservado por CSS.
   */
  eager?: boolean;
  /**
   * La ventana entra deslizándose desde la derecha cuando ya tiene escala. Solo para el hero: es el producto
   * y llega desde el borde contra el que sangra, después del texto.
   */
  slideIn?: boolean;
  className?: string;
  frameClassName?: string;
  captionClassName?: string;
}

/**
 * Réplica en DOM de Nexo ERP con datos de demostración. Se diseña a un ancho lógico fijo de 1280 px
 * y se escala con transform (el texto sigue siendo DOM nítido). En contenedores angostos muestra un
 * recorte (`mobileFocus`) a escala legible en lugar de la ventana completa.
 * Es decorativo: el interior queda fuera del árbol de accesibilidad y el `<figcaption>` lo resume.
 */
export default function AppFrame({
  caption,
  focus,
  mobileFocus,
  hideCaption,
  eager,
  slideIn,
  className,
  frameClassName,
  captionClassName,
  ...spec
}: AppFrameProps) {
  const { ref: outer, inView } = useInView<HTMLDivElement>({ rootMargin: "600px 0px" });
  // content: ancho interior, para la escala. box: ancho del borde exterior, el mismo que mide el container query.
  const [size, setSize] = useState({ content: 0, box: 0 });

  useEffect(() => {
    const el = outer.current;
    if (!el) return;
    // Solo lee las medidas que entrega el ResizeObserver (también avisa al empezar a observar): leer
    // clientWidth/offsetWidth aquí forzaba un layout síncrono al hidratar ("Forced reflow" en Lighthouse).
    const ro = new ResizeObserver(([entry]) => {
      const content = entry.contentBoxSize?.[0]?.inlineSize ?? entry.contentRect.width;
      const box = entry.borderBoxSize?.[0]?.inlineSize ?? content;
      setSize({ content, box });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [outer]);

  const wide = focus ?? FULL;
  const narrow = mobileFocus ?? wide;
  const crop = size.box && size.box < SMALL_VIEWPORT ? narrow : wide;
  const scale = size.content ? size.content / crop.w : 0;
  // Si el recorte deja fuera el lado derecho de la ventana, se desvanece el borde: se nota que continúa.
  const cutRight = crop.x + crop.w < 1270;
  const mounted = eager || inView;

  return (
    // El alto sale de CSS (aspect-ratio + container query, en appframe.css): el HTML del servidor ya
    // reserva el recorte correcto para cada ancho y no hay salto al hidratar.
    <figure className={cn("appframe-figure m-0", className)}>
      <div
        ref={outer}
        aria-hidden
        inert
        className={cn("appframe-box relative overflow-hidden", frameClassName)}
        style={
          {
            "--af-ratio": `${wide.w} / ${wide.h}`,
            "--af-ratio-narrow": `${narrow.w} / ${narrow.h}`,
            ...(cutRight && crop === mobileFocus
              ? { maskImage: "linear-gradient(to right, #000 calc(100% - 28px), transparent)" }
              : null),
          } as CSSProperties
        }
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1280,
            height: 752,
            transformOrigin: "0 0",
            transform: scale ? `translate(${-crop.x * scale}px, ${-crop.y * scale}px) scale(${scale})` : undefined,
            visibility: scale ? "visible" : "hidden",
            // `translate` va aparte de `transform` (la escala), así la entrada no pisa el recorte.
            ...(slideIn
              ? {
                  opacity: scale ? 1 : 0,
                  translate: scale ? "0" : "48px 0",
                  transition: "opacity 700ms ease-out 250ms, translate 900ms cubic-bezier(0.22, 0.8, 0.24, 1) 250ms",
                }
              : null),
          }}
        >
          {mounted && <FrameWindow spec={spec} />}
        </div>
      </div>
      {!hideCaption && (
        <figcaption
          className={cn(
            "mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-sm text-fg-medium",
            captionClassName,
          )}
        >
          <span className="max-w-prose">{caption}</span>
          <span className="font-mono text-xs text-fg-muted">{DEMO_LABEL}</span>
        </figcaption>
      )}
    </figure>
  );
}
