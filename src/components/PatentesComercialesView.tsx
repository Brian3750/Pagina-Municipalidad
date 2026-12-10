import React from 'react';
import { ChevronDown, Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';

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

export const PatentesComercialesView: React.FC = () => (
  <main className="max-w-[1100px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-6">
    <section className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-8 space-y-4">
      <h2 className="font-display font-bold text-xl text-[#72019c] hc-text">
        Patentes Municipales
      </h2>
      <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        Conforme a lo dispuesto en el artículo 23° del DL N° 3.063 de 1979 sobre Rentas Municipales:
      </p>
      <blockquote className="border-l-4 border-[#72019c] pl-4 text-[15px] text-[#1A2332] hc-text italic leading-relaxed">
        “El ejercicio de toda profesión, oficio, industria, comercio, arte o cualquier otra actividad lucrativa secundaria o terciaria, sea cual fuere su naturaleza o denominación, está sujeto a una contribución de patente municipal, con arreglo a las disposiciones de la presente ley.”
      </blockquote>
      <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        El Departamento de Patentes Municipales depende de la Dirección de Administración y Finanzas. Le corresponde autorizar las actividades amparadas en patentes comerciales, industriales, profesionales, de alcoholes y de comercio en la vía pública que se efectúen en la comuna.
      </p>
    </section>

    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <div className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-4 flex items-start gap-3">
        <Clock className="w-5 h-5 mt-0.5 text-[#72019c] shrink-0" aria-hidden="true" />
        <p className="text-sm text-[#4A5568] hc-muted"><strong className="text-[#1A2332] hc-text">Atención:</strong><br />Lunes a viernes, 8:30 a 14:00 hrs.</p>
      </div>
      <div className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-4 flex items-start gap-3">
        <Phone className="w-5 h-5 mt-0.5 text-[#72019c] shrink-0" aria-hidden="true" />
        <p className="text-sm text-[#4A5568] hc-muted"><strong className="text-[#1A2332] hc-text">Teléfono:</strong><br />228286100</p>
      </div>
      <div className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-4 flex items-start gap-3">
        <Mail className="w-5 h-5 mt-0.5 text-[#72019c] shrink-0" aria-hidden="true" />
        <p className="text-sm text-[#4A5568] hc-muted"><strong className="text-[#1A2332] hc-text">Correo:</strong><br /><a className="text-[#72019c] underline" href="mailto:rentas@conchali.cl">rentas@conchali.cl</a></p>
      </div>
      <div className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-4 flex items-start gap-3">
        <MapPin className="w-5 h-5 mt-0.5 text-[#72019c] shrink-0" aria-hidden="true" />
        <p className="text-sm text-[#4A5568] hc-muted"><strong className="text-[#1A2332] hc-text">Dirección:</strong><br />Av. Dorsal N° 1904, 1er piso.</p>
      </div>
    </section>

    <section className="space-y-3">
      <h2 className="font-display font-bold text-xl text-[#72019c] hc-text">
        Trámites y requisitos para obtención de patentes municipales
      </h2>
      <p className="text-[15px] text-[#4A5568] hc-muted">
        Selecciona cada tipo de patente para revisar sus requisitos.
      </p>
      {PATENT_TYPES.map((patent) => (
        <details key={patent.title} className="group bg-white hc-card rounded-xl border border-[#DDE3EA] overflow-hidden">
          <summary className="list-none cursor-pointer p-5 flex items-center justify-between gap-3 font-display font-bold text-lg text-[#72019c] hc-text">
            {patent.title}
            <ChevronDown className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="px-5 pb-5 space-y-4">
            {patent.description && (
              <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed">{patent.description}</p>
            )}
            <ul className={LIST_CLASS}>
              {patent.requirements.map((requirement) => <li key={requirement}>{requirement}</li>)}
            </ul>
          </div>
        </details>
      ))}
    </section>

    <a
      href={PATENTS_PORTAL_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#237A3B] px-5 py-3 font-semibold text-white hc-btn-primary"
    >
      Pago de Patentes Comerciales:
      <ExternalLink className="w-4 h-4" aria-hidden="true" />
    </a>
  </main>
);
