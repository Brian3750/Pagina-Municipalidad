import React from 'react';
import {
  CalendarClock,
  ChevronDown,
  ClipboardList,
  FileText,
  Home,
  Info,
  UserCheck,
} from 'lucide-react';
import portadaImage from '../assets/images/aseo-portada.jpg';
import atencionImage from '../assets/images/aseo-atencion.jpg';
import { ColorStrip } from './ColorStrip';

interface ExemptionCategory {
  title: string;
  description?: string;
  documents: string[];
  note?: string;
}

const EXEMPTION_CATEGORIES: ExemptionCategory[] = [
  {
    title: 'RSH hasta el 80% de vulnerabilidad (letra A)',
    documents: [
      'Cédula de identidad por ambos lados.',
      'Copia del Registro Social de Hogares (RSH) del año en curso, con una antigüedad no superior a 2 meses.',
      'Declaración jurada simple letra A.',
      'Rol predial con escritura de la propiedad o certificado de avalúo fiscal detallado.',
    ],
  },
  {
    title: 'Enfermedades catastróficas (letra B)',
    documents: [
      'Cédula de identidad por ambos lados.',
      'Certificado de residencia emitido por la Junta de Vecinos (o una cuenta a su nombre) o RSH.',
      'Certificado médico emitido por una institución de salud pública o privada. No se aceptan recetas médicas.',
      'Informe social emitido por la municipalidad o por un trabajador social de una institución médica pública o privada.',
      'Rol predial con escritura de la propiedad o certificado de avalúo fiscal detallado.',
      'Declaración jurada simple letra B.',
    ],
  },
  {
    title: 'Jefes de hogar jubilados, pensionados o montepiados (letra C)',
    description:
      'Propietarios, usufructuarios, arrendatarios o meros tenedores de inmuebles que acrediten, mediante declaración jurada simple, esta condición y que sus ingresos sean iguales o inferiores a dos ingresos mínimos mensuales para trabajadores menores de 18 años y mayores de 65 años.',
    documents: [
      'Cédula de identidad por ambos lados.',
      'Certificado de residencia emitido por la Junta de Vecinos (o una cuenta a su nombre).',
      'Última liquidación de pago (mes anterior al momento de presentar la solicitud).',
      'Rol predial con escritura de la propiedad o certificado de avalúo fiscal detallado.',
      'Declaración jurada simple letra C.',
    ],
    note:
      'Si cobra jubilación o pensión por Servipag, debe adjuntar certificado de liquidación de pensión de la AFP u otra entidad bancaria responsable del pago.',
  },
  {
    title: 'Cesantes (letra D)',
    documents: [
      'Cédula de identidad por ambos lados.',
      'Certificado de residencia emitido por la Junta de Vecinos (o una cuenta a su nombre).',
      'Certificado de cobro del seguro de cesantía emitido por la AFC o certificado de las últimas 12 cotizaciones sin movimiento de AFP.',
      'Declaración jurada simple letra D.',
      'Rol predial con escritura de la propiedad o certificado de avalúo fiscal detallado.',
    ],
  },
];

const SECTIONS = [
  { id: 'ase-que-es', label: '¿Qué es la exención?' },
  { id: 'ase-documentos', label: 'Documentos según condición' },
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

export const ExencionDerechosAseoView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-12">
    {/* Portada */}
    <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Exención del derecho de aseo">
      <img
        src={portadaImage}
        alt="Una funcionaria municipal orienta a una vecina frente al lienzo de Exención del Derecho de Aseo, delante de la Municipalidad de Conchalí"
        className="w-full h-[400px] sm:h-[540px] object-cover object-[center_30%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a003d]/95 via-[#4b0069]/55 to-transparent" aria-hidden="true" />
      <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
      <div className="absolute inset-x-0 bottom-[14px] p-5 sm:p-8 text-white">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/80 mb-2">Trámites y Pagos · Derechos de Aseo</p>
        <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-3">Exención del derecho de aseo</h2>
        <p className="flex items-start gap-2 text-sm sm:text-base text-white/90 mb-5">
          <Home className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          Trámite presencial y personal · Cada año, de mayo al último día hábil de diciembre
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => goTo('ase-documentos')}
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#72019c] hover:bg-[#F4F6F9] cursor-pointer"
          >
            <ClipboardList className="w-4 h-4" aria-hidden="true" /> Ver documentos
          </button>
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
    <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <UserCheck className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Modalidad</h3>
        </div>
        <p className={BODY}>El trámite es presencial y personal, en horario hábil.</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <CalendarClock className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Plazo</h3>
        </div>
        <p className={BODY}>Debe realizarse cada año entre el mes de mayo y el último día hábil de diciembre.</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <Home className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Avalúo menor a 225 UTM</h3>
        </div>
        <p className={BODY}>Las viviendas cuyo avalúo fiscal sea inferior a 225 UTM no pagan el derecho de aseo municipal.</p>
      </article>
    </section>

    {/* Qué es */}
    <section aria-labelledby="ase-que-es" className="scroll-mt-24">
      <SectionTitle icon={Info} id="ase-que-es">Exención del derecho de aseo</SectionTitle>
      <article className={`${CARD} overflow-hidden grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]`}>
        <div className="p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <p className={BODY}>
            Las propiedades que pagan el impuesto territorial (contribuciones) pagan en conjunto el derecho de aseo, en la Tesorería General de la República.
          </p>
          <p className={BODY}>
            La exención es una solicitud que pueden presentar las personas propietarias, arrendatarias o meras tenedoras de la vivienda, de acuerdo con lo establecido en la Ordenanza comunal para determinar la tarifa de aseo y sus exenciones.
          </p>
          <p className="rounded-lg bg-[#F4F6F9] hc-surface border-l-4 border-[#72019c] p-4 text-[15px] text-[#1A2332] hc-text leading-relaxed">
            El trámite es presencial y personal. Debe realizarse cada año entre el mes de mayo y el último día hábil de diciembre, en horario hábil.
          </p>
        </div>
        <figure className="relative min-h-[360px]">
          <img
            src={atencionImage}
            alt="Una funcionaria municipal revisa los documentos de una vecina en el mesón de atención"
            className="absolute inset-0 h-full w-full object-cover object-[30%_center]"
            loading="lazy"
          />
        </figure>
      </article>
    </section>

    {/* Documentos */}
    <section aria-labelledby="ase-documentos" className="scroll-mt-24">
      <SectionTitle icon={FileText} id="ase-documentos">Documentos que deben presentarse según la condición</SectionTitle>
      <div className="space-y-4">
        {EXEMPTION_CATEGORIES.map((category) => (
          <details key={category.title} className={`group ${CARD} overflow-hidden`}>
            <summary className="list-none cursor-pointer p-5 sm:p-6 flex items-center justify-between gap-3 font-display font-bold text-lg text-[#72019c] hc-text">
              {category.title}
              <ChevronDown
                className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="px-5 sm:px-6 pb-6 space-y-4">
              {category.description && <p className={BODY}>{category.description}</p>}
              <ol className="list-decimal pl-5 space-y-2 text-[15px] text-[#4A5568] hc-muted leading-relaxed">
                {category.documents.map((document) => <li key={document}>{document}</li>)}
              </ol>
              {category.note && (
                <p className={BODY}>
                  <strong className="text-[#1A2332] hc-text">Importante:</strong> {category.note}
                </p>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  </div>
);
