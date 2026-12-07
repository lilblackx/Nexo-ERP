import type { Metadata } from "next";
import Link from "next/link";
import LegalLayout, { LEGAL_UPDATED, LegalSection, legalLinkCls, legalListCls } from "@/components/LegalLayout";
import { CONTACTS, CONTACT_EMAIL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Aviso de privacidad | Nexo ERP",
  description:
    "Qué datos recibe el sitio de Nexo ERP, para qué se usan, con quién se comparten y cómo pedir que se corrijan o borren.",
  alternates: { canonical: "/privacidad" },
};

const strong = "font-semibold text-fg-slate";

/*
 * TODO(luis): antes de publicar, que lo revise un abogado y agrega en "Quién es responsable" la razón social
 * (o tu nombre como persona natural) y el RIF.
 */
export default function Privacidad() {
  return (
    <LegalLayout title="Aviso de privacidad" updated={LEGAL_UPDATED}>
      <p>
        Este aviso explica qué datos recibimos cuando visitas este sitio o nos escribes, para qué los usamos y cómo
        puedes pedir que los corrijamos o los borremos. Cubre solo este sitio web y el contacto comercial. Los datos que
        registras dentro de Nexo ERP (clientes, facturas, inventario) se guardan en el servidor de tu empresa, y el
        uso del programa se rige por su contrato de licencia.
      </p>

      <div className="mt-10">
        <LegalSection id="responsable" n="01" title="Quién es responsable">
          <p>Nexo ERP es responsable de los datos descritos en este aviso. Puedes contactarnos por:</p>
          <ul className={legalListCls}>
            <li>
              Correo:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className={`${legalLinkCls} break-words`}>
                {CONTACT_EMAIL}
              </a>
            </li>
            <li>
              WhatsApp: <span className="num">{CONTACTS.map((c) => c.display).join(" o ")}</span>
            </li>
          </ul>
        </LegalSection>

        <LegalSection id="datos" n="02" title="Qué datos recibimos">
          <ul className={legalListCls}>
            <li>
              <b className={strong}>Formulario de contacto.</b> Tu nombre, el rubro de tu distribuidora, cuántas cajas y
              usuarios tienes, si ya tienen servidor y qué usan hoy. El formulario no envía nada a ningún servidor: solo
              arma el texto de un mensaje de WhatsApp. Recibimos esos datos únicamente si tú decides enviar ese mensaje.
            </li>
            <li>
              <b className={strong}>Mensajes de WhatsApp.</b> Tu número de teléfono, tu nombre de perfil y lo que nos
              escribas.
            </li>
            <li>
              <b className={strong}>Correo electrónico.</b> Tu dirección de correo y lo que nos escribas.
            </li>
            <li>
              <b className={strong}>Datos técnicos de la visita.</b> Como en cualquier sitio web, el servicio que lo
              aloja (Cloudflare) recibe tu dirección IP, el tipo de navegador y la página que pides, para entregarla y
              proteger el sitio contra ataques. No usamos esos datos para identificarte.
            </li>
          </ul>
          <p>No pedimos datos bancarios, cédula ni contraseñas, y no te los pediremos por WhatsApp ni por correo.</p>
        </LegalSection>

        <LegalSection id="uso" n="03" title="Para qué los usamos">
          <ul className={legalListCls}>
            <li>Responder tus preguntas sobre Nexo ERP.</li>
            <li>Coordinar y hacer una demostración.</li>
            <li>Preparar una propuesta adecuada al tamaño de tu operación (cajas, usuarios y servidor).</li>
          </ul>
          <p>
            No vendemos ni alquilamos tus datos. No te agregamos a listas de difusión ni te enviamos publicidad sin tu
            permiso.
          </p>
        </LegalSection>

        <LegalSection id="cookies" n="04" title="Cookies y seguimiento">
          <p>
            Este sitio no usa cookies, herramientas de analítica ni píxeles publicitarios, y no guarda nada en tu
            navegador. Las fuentes tipográficas se sirven desde el mismo sitio, sin llamadas a servicios de terceros.
          </p>
        </LegalSection>

        <LegalSection id="terceros" n="05" title="Con quién se comparten">
          <p>Usamos estos servicios para atenderte. Cada uno trata los datos según sus propias condiciones:</p>
          <ul className={legalListCls}>
            <li>
              <b className={strong}>WhatsApp</b> (Meta), para los mensajes. Consulta su{" "}
              <a
                href="https://www.whatsapp.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className={legalLinkCls}
              >
                política de privacidad
              </a>
              .
            </li>
            <li>
              <b className={strong}>Gmail</b> (Google), para el correo.
            </li>
            <li>
              <b className={strong}>Cloudflare</b>, para alojar y proteger el sitio.
            </li>
          </ul>
          <p>
            Estos proveedores pueden guardar los datos en servidores fuera de Venezuela. Fuera de ellos, solo
            entregaríamos tus datos a una autoridad competente que los solicite conforme a la ley.
          </p>
        </LegalSection>

        <LegalSection id="conservacion" n="06" title="Cuánto tiempo los guardamos">
          <p>
            Guardamos la conversación mientras haya un trato comercial en curso o seas cliente de Nexo ERP. Si nos pides
            que la borremos, la eliminamos de nuestros equipos. La copia que conserve WhatsApp o Google depende de sus
            propias reglas.
          </p>
        </LegalSection>

        <LegalSection id="derechos" n="07" title="Tus derechos">
          <p>
            La Constitución de la República Bolivariana de Venezuela (artículos 28 y 60) te reconoce el derecho a
            proteger tu vida privada y a conocer los datos que otros tienen sobre ti. En la práctica, puedes pedirnos:
          </p>
          <ul className={legalListCls}>
            <li>Saber qué datos tuyos tenemos y para qué los usamos.</li>
            <li>Corregir los que estén mal.</li>
            <li>Borrarlos, o que dejemos de escribirte.</li>
          </ul>
          <p>
            Escríbenos por el mismo canal que usaste o a{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className={`${legalLinkCls} break-words`}>
              {CONTACT_EMAIL}
            </a>{" "}
            y dinos qué necesitas. Te responderemos por ese mismo medio.
          </p>
        </LegalSection>

        <LegalSection id="cambios" n="08" title="Cambios a este aviso">
          <p>
            Si cambiamos este aviso, publicaremos la nueva versión en esta página con su fecha. Si el cambio afecta el
            uso de datos que ya nos diste, te avisaremos antes. Las condiciones de uso del sitio están en los{" "}
            <Link href="/terminos" className={legalLinkCls}>
              términos de uso
            </Link>
            .
          </p>
        </LegalSection>
      </div>
    </LegalLayout>
  );
}
