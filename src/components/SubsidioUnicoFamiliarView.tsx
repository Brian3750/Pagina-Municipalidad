import React from 'react';
import {
  ArrowUpRight,
  BadgeDollarSign,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  HeartHandshake,
  Info,
  MapPin,
} from 'lucide-react';
import portadaImage from '../assets/images/suf-portada.jpg';
import atencionImage from '../assets/images/suf-atencion.jpg';
import { ColorStrip } from './ColorStrip';

const CHILEATIENDE_URL = 'https://www.chileatiende.gob.cl/fichas/33112-subsidio-familiar-suf';

const REQUISITOS = [
  'Para niños y niñas menores de 6 años: certificado de nacimiento y fotocopia del carnet de Control Niño Sano.',
  'Para personas mayores de 6 y menores de 18 años: certificado de alumno regular. Para acreditar discapacidad intelectual, se requiere declaración de la Comisión de Medicina Preventiva e Invalidez.',
  'Para embarazadas: certificado que acredite el quinto mes de embarazo, emitido por un médico o matrona de los servicios de salud o de instituciones autorizadas.',
  'Documentos que acrediten la calidad de persona guardadora o cuidadora de un niño, niña o adolescente, cuando corresponda.',
];

const SECTIONS = [
  { id: 'suf-que-es', label: '¿Qué es el SUF?' },
  { id: 'suf-requisitos', label: 'Requisitos y antecedentes' },
  { id: 'suf-tramite', label: 'Trámite, resultados y lugar' },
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

export const SubsidioUnicoFamiliarView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-12">
    {/* Portada */}
    <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Subsidio Único Familiar">
      <img
        src={portadaImage}
        alt="Una funcionaria de DIDECO atiende a una madre con su hijo frente al lienzo de Subsidio Único Familiar, delante de la Municipalidad de Conchalí"
        className="w-full h-[400px] sm:h-[540px] object-cover object-[center_30%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a003d]/95 via-[#4b0069]/55 to-transparent" aria-hidden="true" />
      <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
      <div className="absolute inset-x-0 bottom-[14px] p-5 sm:p-8 text-white">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/80 mb-2">Servicios Sociales · Asistencia Social · DIDECO</p>
        <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-3">Subsidio Único Familiar</h2>
        <p className="flex items-start gap-2 text-sm sm:text-base text-white/90 mb-5">
          <HeartHandshake className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          SUF · Presencial · Gratuito
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={CHILEATIENDE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#72019c] hover:bg-[#F4F6F9]"
          >
            Ver trámite en ChileAtiende <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => goTo('suf-requisitos')}
            className="inline-flex items-center gap-2 rounded-lg border border-white/80 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/15 cursor-pointer"
          >
            <ClipboardList className="w-4 h-4" aria-hidden="true" /> Ver requisitos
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
          <BadgeDollarSign className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Valor</h3>
        </div>
        <p className={BODY}>Gratuito.</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <CalendarClock className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Atención</h3>
        </div>
        <p className={BODY}>Presencial, de lunes a viernes, entre las 08:00 y las 14:00 horas.</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <MapPin className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Lugar</h3>
        </div>
        <p className={BODY}>DIDECO, Departamento de Asistencia Social, Sagitario 1655, Conchalí.</p>
      </article>
    </section>

    {/* Qué es */}
    <section aria-labelledby="suf-que-es" className="scroll-mt-24">
      <SectionTitle icon={Info} id="suf-que-es">¿Qué es el Subsidio Único Familiar?</SectionTitle>
      <article className={`${CARD} overflow-hidden grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]`}>
        <div className="p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <p className={BODY}>
            Subsidio dirigido a personas que no están en condiciones de mantener a sus cargas y se encuentran dentro del 60% de vulnerabilidad en el Registro Social de Hogares (RSH).
          </p>
          <p className={BODY}>
            El beneficio mensual se mantiene mientras se cumplan los requisitos.
          </p>
        </div>
        <figure className="relative min-h-[320px]">
          <img
            src={atencionImage}
            alt="Una funcionaria de DIDECO atiende a una madre con su hijo en la oficina de Asistencia Social"
            className="absolute inset-0 h-full w-full object-cover object-[35%_center]"
            loading="lazy"
          />
        </figure>
      </article>
    </section>

    {/* Requisitos */}
    <section aria-labelledby="suf-requisitos" className="scroll-mt-24">
      <SectionTitle icon={ClipboardList} id="suf-requisitos">Requisitos y antecedentes</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {REQUISITOS.map((req, i) => (
          <article key={req} className={`${CARD} p-6 flex gap-4`}>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3E5F9] font-display font-bold text-[#72019c]">
              {i + 1}
            </span>
            <p className={BODY}>{req}</p>
          </article>
        ))}
      </div>
    </section>

    {/* Trámite */}
    <section aria-labelledby="suf-tramite" className="scroll-mt-24">
      <SectionTitle icon={CheckCircle2} id="suf-tramite">Trámite, resultados y lugar</SectionTitle>
      <article className={`${CARD} p-6 sm:p-8 space-y-4`}>
        <p className={BODY}>
          Se puede realizar de forma presencial, de lunes a viernes, entre las 08:00 y las 14:00 horas. Los resultados se informan mediante decreto al final de cada mes; posteriormente, el Ministerio de Desarrollo Social entrega el beneficio a las personas seleccionadas.
        </p>
        <ul className={`${BODY} space-y-2`}>
          <li><strong className="text-[#1A2332] hc-text">Valor:</strong> gratuito.</li>
          <li className="flex items-start gap-2">
            <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
            <span>DIDECO, Departamento de Asistencia Social, Sagitario 1655, Conchalí.</span>
          </li>
          <li><strong className="text-[#1A2332] hc-text">Información complementaria:</strong> Reforma de Pensiones.</li>
        </ul>
        <a
          href={CHILEATIENDE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-[#72019c] px-4 py-2.5 font-semibold text-white hc-btn-primary"
        >
          Revisar información y trámite en ChileAtiende
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </article>
    </section>
  </div>
);
