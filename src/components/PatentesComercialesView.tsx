import React from 'react';
import {
  ChevronDown,
  ClipboardList,
  Clock,
  CreditCard,
  ExternalLink,
  FileText,
  Info,
  Mail,
  MapPin,
  Phone,
  Store,
} from 'lucide-react';
import portadaImage from '../assets/images/patentes-portada.jpg';
import atencionImage from '../assets/images/patentes-atencion.jpg';
import { ColorStrip } from './ColorStrip';

const PATENTS_PORTAL_URL = 'https://portalpagos.smc.cl/CONCHALI/PC/Login';

const COMMERCIAL_REQUIREMENTS = [
  'Llenado de formulario de solicitud de patente.',
  'Cédula de identidad del contribuyente, si es persona natural.',
  'Si el contribuyente es persona jurídica (sociedad, EIRL, SpA, etc.): E-RUT y cédula de identidad del representante legal, escritura de constitución de la sociedad y extracto publicado en el Diario Oficial.',
  'Certificado de zonificación emitido por la Dirección de Obras Municipales (DOM); la actividad solicitada debe estar permitida.',
  'Recepción final, artículo 145 del Decreto Supremo 458 DFL MINVU (DOM).',
  'Informe técnico (DOM).',
  'Certificado de número (DOM).',
  'Factura de compra de extintor.',
  'Plano o croquis del local.',
  'Documentación del Servicio de Impuestos Internos (SII) asociada a la actividad comercial: inicio de actividades indicando capital propio inicial y/o Formulario 22 de cada año pendiente. Para cambio de domicilio, debe estar consignado en el SII y se debe presentar certificado de no deuda de la municipalidad anterior. Para apertura de sucursal, presentar el certificado con distribución de capital de la municipalidad donde está registrada la casa matriz.',
  'Acreditación del domicilio mediante contrato de arriendo, escritura de la propiedad o autorización notarial, según corresponda.',
  'Tenencia de la propiedad: escritura y certificado de avalúo fiscal detallado del SII con datos del o los propietarios. Si es sucesión, deben firmar todos los dueños el contrato de arriendo o la autorización notarial.',
  'Resolución sanitaria de la Seremi de Salud para actividades de consumo de alimentos para seres humanos.',
  'Calificación industrial de la Seremi de Salud (informe sanitario) para taller, fábrica o bodega.',
  'Se puede solicitar documentación adicional más específica para rubros especializados.',
];

const ALCOHOL_REQUIREMENTS = [
  'Llenado de formulario de solicitud de patente.',
  'Cédula de identidad del contribuyente, si es persona natural.',
  'Si el contribuyente es persona jurídica (sociedad, EIRL, SpA, etc.): E-RUT y cédula de identidad del representante legal, escritura de constitución de la sociedad y extracto publicado en el Diario Oficial.',
  'Certificado de zonificación emitido por la Dirección de Obras Municipales (DOM); la actividad solicitada debe estar permitida.',
  'Recepción final, artículo 145 del Decreto Supremo 458 del MINVU (DOM).',
  'Informe técnico especial para patente de alcohol (DOM).',
  'Certificado de número (DOM).',
  'Factura de compra de extintor.',
  'Plano o croquis del local.',
  'Documentación del SII asociada a la actividad comercial: inicio de actividades indicando capital propio inicial y/o Formulario 22 de cada año pendiente.',
  'Para cambio de domicilio, debe estar consignado en el SII y se debe presentar certificado de no deuda de la municipalidad anterior.',
  'Para apertura de sucursal, presentar el certificado con distribución de capital de la municipalidad donde está registrada la casa matriz.',
  'Acreditación del domicilio mediante contrato de arriendo, escritura de la propiedad o autorización notarial, según corresponda.',
  'Tenencia de la propiedad: escritura y certificado de avalúo fiscal detallado del SII con datos del o los propietarios. Si es sucesión, deben firmar todos los dueños el contrato de arriendo o la autorización notarial.',
  'Resolución sanitaria de la Seremi de Salud para actividades de consumo de alimentos para seres humanos.',
  'Zonificación de acuerdo con los Decretos N° 1729/2011 y N° 1025/2007.',
  'Indicar categoría de patente de acuerdo con la Resolución Exenta 715, que fija el número de patentes limitadas de alcoholes en la Región Metropolitana de Santiago para el período 2025-2028.',
  'Certificado de antecedentes.',
  'Declaración del artículo 4 de la Ley 19.925.',
];

const FAMILY_BUSINESS_REQUIREMENTS = [
  'Llenado de formulario de solicitud de patente.',
  'Cédula de identidad del contribuyente, si es persona natural.',
  'Si corresponde a una persona jurídica o EIRL: E-RUT y cédula de identidad del representante legal, escritura de constitución y extracto publicado en el Diario Oficial.',
  'Factura de compra de extintor.',
  'Plano o croquis del local.',
  'Documentación del SII asociada a la actividad comercial: inicio de actividades indicando capital propio inicial y/o Formulario 22 de cada año pendiente.',
  'Para cambio de domicilio, debe estar consignado en el SII y se debe presentar certificado de no deuda de la municipalidad anterior.',
  'Para apertura de sucursal, presentar el certificado con distribución de capital de la municipalidad donde está registrada la casa matriz.',
  'Acreditación del domicilio mediante contrato de arriendo, escritura de la propiedad o autorización notarial, según corresponda.',
  'Tenencia de la propiedad: escritura y certificado de avalúo fiscal detallado del SII con datos del o los propietarios. Si es sucesión, deben firmar todos los dueños el contrato de arriendo o la autorización notarial.',
  'Resolución sanitaria de la Seremi de Salud para actividades de consumo de alimentos para seres humanos.',
];

const PATENT_TYPES = [
  { title: 'Patentes Comerciales e Industriales', requirements: COMMERCIAL_REQUIREMENTS },
  { title: 'Patentes de Alcohol', requirements: ALCOHOL_REQUIREMENTS },
  {
    title: 'Patente Profesional',
    requirements: [
      'Fotocopia del título profesional, legalizada ante notario.',
      'Fotocopia del RUT.',
      'Inicio de actividades en el Servicio de Impuestos Internos.',
      'Certificado de residencia o título por el cual se ocupa el inmueble.',
    ],
  },
  {
    title: 'Modalidad Microempresa Familiar',
    description:
      'Modalidad de patente que incentiva pequeños emprendimientos y permite que personas naturales o una EIRL operen desde su casa habitación con requisitos simplificados. La actividad no puede ser peligrosa, molesta o contaminante; no pueden trabajar más de 5 personas fuera del grupo familiar y los activos fijos no pueden superar las 1.000 UF.',
    requirements: FAMILY_BUSINESS_REQUIREMENTS,
  },
];

const LIST_CLASS = 'list-disc pl-5 space-y-2 text-[15px] text-[#4A5568] hc-muted leading-relaxed';

const SECTIONS = [
  { id: 'pat-que-es', label: 'Patentes municipales' },
  { id: 'pat-requisitos', label: 'Requisitos por tipo de patente' },
  { id: 'pat-pago', label: 'Pago de patentes' },
];

const CARD = 'bg-white hc-card rounded-2xl border border-[#DDE3EA] shadow-sm';
const H2 = 'font-display font-bold text-2xl text-[#72019c] hc-text';
const BODY = 'text-[15px] text-[#4A5568] hc-muted leading-relaxed';

function goTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function SectionTitle({ icon: Icon, id, children }: { icon: React.ElementType; id: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#72019c] text-white">
        <Icon className="w-5 h-5" aria-hidden="true" />
      </span>
      <h2 id={id} className={H2}>{children}</h2>
    </div>
  );
}

export const PatentesComercialesView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-12">
    {/* Portada */}
    <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Patentes Comerciales">
      <img
        src={portadaImage}
        alt="Una funcionaria de Patentes Municipales orienta a un vecino junto al lienzo de Patentes Municipales, frente a la Municipalidad de Conchalí"
        className="w-full h-[400px] sm:h-[540px] object-cover object-[center_30%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a003d]/95 via-[#4b0069]/55 to-transparent" aria-hidden="true" />
      <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
      <div className="absolute inset-x-0 bottom-[14px] p-5 sm:p-8 text-white">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/80 mb-2">Trámites y Pagos Municipales · Patentes Municipales</p>
        <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-3">Patentes Comerciales</h2>
        <p className="flex items-start gap-2 text-sm sm:text-base text-white/90 mb-5">
          <Store className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          Comerciales e industriales · Alcoholes · Profesional · Microempresa familiar
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => goTo('pat-requisitos')}
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#72019c] hover:bg-[#F4F6F9] cursor-pointer"
          >
            <ClipboardList className="w-4 h-4" aria-hidden="true" /> Ver requisitos
          </button>
          <a
            href={PATENTS_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/80 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/15"
          >
            <CreditCard className="w-4 h-4" aria-hidden="true" /> Pago de patentes <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>

    {/* Accesos rápidos */}
    <nav aria-label="Secciones de la página" className="flex flex-wrap gap-2 -mt-6">
      {SECTIONS.map((s) => (
        <button
          key={s.id}
          type="button"
          onClick={() => goTo(s.id)}
          className="rounded-full border border-[#DDE3EA] hc-card bg-white px-4 py-2 text-sm font-semibold text-[#72019c] hover:bg-[#F4F6F9] cursor-pointer"
        >
          {s.label}
        </button>
      ))}
    </nav>

    {/* Resumen */}
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <Clock className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Atención</h3>
        </div>
        <p className={BODY}>Lunes a viernes, 8:30 a 14:00 hrs.</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <Phone className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Teléfono</h3>
        </div>
        <p className={BODY}>228286100</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <Mail className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Correo</h3>
        </div>
        <p className={BODY}>
          <a className="text-[#72019c] underline break-all" href="mailto:rentas@conchali.cl">rentas@conchali.cl</a>
        </p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <MapPin className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Dirección</h3>
        </div>
        <p className={BODY}>Av. Dorsal N° 1904, 1er piso.</p>
      </article>
    </section>

    {/* Qué es */}
    <section aria-labelledby="pat-que-es" className="scroll-mt-24">
      <SectionTitle icon={Info} id="pat-que-es">Patentes Municipales</SectionTitle>
      <article className={`${CARD} overflow-hidden grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]`}>
        <div className="p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <p className={BODY}>
            Conforme a lo dispuesto en el artículo 23° del DL N° 3.063 de 1979 sobre Rentas Municipales:
          </p>
          <blockquote className="border-l-4 border-[#72019c] pl-4 text-[15px] text-[#1A2332] hc-text italic leading-relaxed">
            “El ejercicio de toda profesión, oficio, industria, comercio, arte o cualquier otra actividad lucrativa secundaria o terciaria, sea cual fuere su naturaleza o denominación, está sujeto a una contribución de patente municipal, con arreglo a las disposiciones de la presente ley.”
          </blockquote>
          <p className={BODY}>
            El Departamento de Patentes Municipales depende de la Dirección de Administración y Finanzas. Le corresponde autorizar las actividades amparadas en patentes comerciales, industriales, profesionales, de alcoholes y de comercio en la vía pública que se efectúen en la comuna.
          </p>
        </div>
        <figure className="relative min-h-[360px]">
          <img
            src={atencionImage}
            alt="Una funcionaria municipal revisa la documentación de un vecino en el mesón de atención de Patentes"
            className="absolute inset-0 h-full w-full object-cover object-[40%_center]"
            loading="lazy"
          />
        </figure>
      </article>
    </section>

    {/* Requisitos */}
    <section aria-labelledby="pat-requisitos" className="scroll-mt-24">
      <SectionTitle icon={FileText} id="pat-requisitos">Trámites y requisitos para obtención de patentes municipales</SectionTitle>
      <p className={`${BODY} mb-5`}>
        Selecciona cada tipo de patente para revisar sus requisitos.
      </p>
      <div className="space-y-4">
        {PATENT_TYPES.map((patent) => (
          <details key={patent.title} className={`group ${CARD} overflow-hidden`}>
            <summary className="list-none cursor-pointer p-5 sm:p-6 flex items-center justify-between gap-3 font-display font-bold text-lg text-[#72019c] hc-text">
              {patent.title}
              <ChevronDown className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <div className="px-5 sm:px-6 pb-6 space-y-4">
              {patent.description && <p className={BODY}>{patent.description}</p>}
              <ul className={LIST_CLASS}>
                {patent.requirements.map((requirement) => <li key={requirement}>{requirement}</li>)}
              </ul>
            </div>
          </details>
        ))}
      </div>
    </section>

    {/* Pago */}
    <section aria-labelledby="pat-pago" className="scroll-mt-24">
      <SectionTitle icon={CreditCard} id="pat-pago">Pago de patentes</SectionTitle>
      <a
        href={PATENTS_PORTAL_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#237A3B] px-5 py-3 font-semibold text-white hc-btn-primary"
      >
        Pago de Patentes Comerciales
        <ExternalLink className="w-4 h-4" aria-hidden="true" />
      </a>
    </section>
  </div>
);
