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
import portadaImage from '../assets/images/pension-portada.jpg';
import atencionImage from '../assets/images/pension-atencion.jpg';
import { ColorStrip } from './ColorStrip';

const CHILEATIENDE_URL = 'https://www.chileatiende.gob.cl/fichas/5178-pension-basica-solidaria-de-invalidez-pbsi';

const REQUISITOS = [
  'Integrar un grupo familiar perteneciente al 80% más vulnerable de la población, de acuerdo con el puntaje de focalización.',
  'Acreditar cinco años continuos o discontinuos de residencia en Chile durante los seis años inmediatamente anteriores a la solicitud.',
];

const SECTIONS = [
  { id: 'pbsi-que-es', label: '¿Qué es la PBSI?' },
  { id: 'pbsi-requisitos', label: 'Requisitos' },
  { id: 'pbsi-tramite', label: 'Trámite, valor y lugar' },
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

export const PensionInvalidezView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-12">
    {/* Portada */}
    <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Pensión Básica por Invalidez">
      <img
        src={portadaImage}
        alt="Una funcionaria de DIDECO atiende a una pareja frente al lienzo de Pensión Básica por Invalidez, delante de la Municipalidad de Conchalí"
        className="w-full h-[400px] sm:h-[540px] object-cover object-[center_30%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a003d]/95 via-[#4b0069]/55 to-transparent" aria-hidden="true" />
      <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
      <div className="absolute inset-x-0 bottom-[14px] p-5 sm:p-8 text-white">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/80 mb-2">Servicios Sociales · Asistencia Social · DIDECO</p>
        <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-3">Pensión Básica por Invalidez</h2>
        <p className="flex items-start gap-2 text-sm sm:text-base text-white/90 mb-5">
          <HeartHandshake className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          PBSI · Presencial con entrevista · Gratuito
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
            onClick={() => goTo('pbsi-requisitos')}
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
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Monto mensual</h3>
        </div>
        <p className={BODY}>$214.296, valor que varía anualmente. El trámite es gratuito.</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <CalendarClock className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Atención</h3>
        </div>
        <p className={BODY}>08:30 a 14:00 horas, previa entrevista con una asistente social.</p>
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
    <section aria-labelledby="pbsi-que-es" className="scroll-mt-24">
      <SectionTitle icon={Info} id="pbsi-que-es">¿Qué es la Pensión Básica por Invalidez?</SectionTitle>
      <article className={`${CARD} overflow-hidden grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]`}>
        <div className="p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <p className={BODY}>
            Beneficio cuyo monto mensual corresponde a $214.296 y varía anualmente.
          </p>
          <p className={BODY}>
            Pueden acceder personas de 18 a 64 años que cuenten con una declaración de invalidez y no tengan derecho a una pensión de algún régimen previsional, como titulares o beneficiarias de una pensión de sobrevivencia.
          </p>
        </div>
        <figure className="relative min-h-[320px]">
          <img
            src={atencionImage}
            alt="Una funcionaria de DIDECO orienta a una pareja, uno de ellos en silla de ruedas, en la oficina de Asistencia Social"
            className="absolute inset-0 h-full w-full object-cover object-[40%_center]"
            loading="lazy"
          />
        </figure>
      </article>
    </section>

    {/* Requisitos */}
    <section aria-labelledby="pbsi-requisitos" className="scroll-mt-24">
      <SectionTitle icon={ClipboardList} id="pbsi-requisitos">Requisitos</SectionTitle>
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
    <section aria-labelledby="pbsi-tramite" className="scroll-mt-24">
      <SectionTitle icon={CheckCircle2} id="pbsi-tramite">Trámite, valor y lugar</SectionTitle>
      <article className={`${CARD} p-6 sm:p-8 space-y-4`}>
        <p className={BODY}>
          Trámite presencial en la Dirección de Desarrollo Comunitario (DIDECO), Departamento de Asistencia Social. Se debe agendar una entrevista con una asistente social.
        </p>
        <ul className={`${BODY} space-y-2`}>
          <li><strong className="text-[#1A2332] hc-text">Atención:</strong> 08:30 a 14:00 horas.</li>
          <li><strong className="text-[#1A2332] hc-text">Valor:</strong> gratuito.</li>
          <li className="flex items-start gap-2">
            <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
            <span>DIDECO, Departamento de Asistencia Social, Sagitario 1655, Conchalí.</span>
          </li>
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
