import type { Metadata } from "next";
import Link from "next/link";
import LegalLayout, { LEGAL_UPDATED, LegalSection, legalLinkCls, legalListCls } from "@/components/LegalLayout";
import { CONTACT_EMAIL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Términos de uso | Nexo ERP",
  description:
    "Condiciones de uso del sitio de Nexo ERP: datos de ejemplo, alcance de la información comercial, marcas y ley aplicable.",
  alternates: { canonical: "/terminos" },
};

// TODO(luis): que lo revise un abogado antes de publicar; agrega la razón social y el RIF del titular en "01".
export default function Terminos() {
  return (
    <LegalLayout title="Términos de uso" updated={LEGAL_UPDATED}>
      <p>
        Estos términos regulan el uso de este sitio web. Al navegarlo aceptas estas condiciones. La compra y el uso del
        programa Nexo ERP se rigen por su contrato de licencia, que prevalece sobre lo que diga este sitio.
      </p>

      <div className="mt-10">
        <LegalSection id="sitio" n="01" title="Sobre este sitio">
          <p>
            Este sitio presenta Nexo ERP, un sistema de gestión de escritorio para distribuidoras y mayoristas en
            Venezuela. Su único fin es informar y facilitar el contacto comercial. No vende ni cobra nada en línea.
          </p>
        </LegalSection>

        <LegalSection id="datos-de-ejemplo" n="02" title="Datos de ejemplo">
          <p>
            Las pantallas, nombres de empresas y personas, productos, montos y tasas de cambio que ves en el sitio son
            ficticios. Las tasas (BCV, dólar paralelo y peso colombiano) no son las del día y no sirven como referencia
            para ninguna operación. Para la tasa oficial, consulta el Banco Central de Venezuela.
          </p>
        </LegalSection>

        <LegalSection id="informacion-comercial" n="03" title="Alcance de la información comercial">
          <ul className={legalListCls}>
            <li>Lo que describe el sitio es informativo y no constituye una oferta vinculante.</li>
            <li>
              Funciones, precios, cantidad de estaciones, instalación, capacitación y soporte se acuerdan por escrito
              antes de la compra.
            </li>
            <li>Las funciones pueden cambiar entre versiones del programa.</li>
          </ul>
        </LegalSection>

        <LegalSection id="propiedad" n="04" title="Propiedad intelectual">
          <p>
            Los textos, el diseño, el logotipo y las imágenes de este sitio pertenecen a Nexo ERP. Puedes enlazar el
            sitio y compartirlo. Para copiar o reutilizar su contenido con otros fines, pide permiso por escrito.
          </p>
        </LegalSection>

        <LegalSection id="marcas" n="05" title="Marcas de terceros">
          <p>
            Windows y SQL Server son marcas de Microsoft Corporation. WhatsApp es una marca de WhatsApp LLC. Las
            mencionamos solo para indicar compatibilidad o canales de contacto. Nexo ERP no tiene relación con esas
            empresas ni con el Banco Central de Venezuela, y ninguna de ellas respalda este producto.
          </p>
        </LegalSection>

        <LegalSection id="enlaces" n="06" title="Enlaces a otros servicios">
          <p>
            Los botones de contacto abren WhatsApp o tu programa de correo. Esos servicios tienen sus propias
            condiciones y no dependen de nosotros.
          </p>
        </LegalSection>

        <LegalSection id="responsabilidad" n="07" title="Responsabilidad">
          <p>
            Cuidamos que la información del sitio sea correcta y que el sitio esté disponible, pero puede tener errores
            o interrupciones. No respondemos por decisiones tomadas a partir de los datos de ejemplo. Si encuentras un
            error, avísanos.
          </p>
        </LegalSection>

        <LegalSection id="datos-personales" n="08" title="Datos personales">
          <p>
            El tratamiento de los datos que nos das al contactarnos se explica en el{" "}
            <Link href="/privacidad" className={legalLinkCls}>
              aviso de privacidad
            </Link>
            .
          </p>
        </LegalSection>

        <LegalSection id="ley" n="09" title="Ley aplicable y contacto">
          <p>
            Estos términos se rigen por las leyes de la República Bolivariana de Venezuela. Si tienes dudas sobre
            ellos, escríbenos a{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className={`${legalLinkCls} break-words`}>
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </LegalSection>
      </div>
    </LegalLayout>
  );
}
