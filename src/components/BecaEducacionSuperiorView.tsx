import React from 'react';
import {
  ArrowUpRight,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  Info,
  MapPin,
  Navigation,
} from 'lucide-react';
import portadaImage from '../assets/images/beca-educacion-superior-portada.jpg';
import atencionImage from '../assets/images/beca-educacion-superior-atencion.jpg';
import { ColorStrip } from './ColorStrip';

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Sagitario+1655,+Conchal%C3%AD,+Chile';

const INFORMACION_LISTA = [
  'Requisitos: se incorporarán cuando esté disponible la información oficial de la convocatoria.',
  'Antecedentes de postulación: la documentación requerida se publicará cuando esté disponible la información.',
  'Plazos de postulación: las fechas y etapas del proceso se incorporarán una vez confirmada la convocatoria.',
  'Orientación presencial: puedes recibir información en el Departamento de Asistencia Social de DIDECO.',
];

const SECTIONS = [
  { id: 'beca-superior-que-es', label: '¿Qué es la Beca Educación Superior?' },
  { id: 'beca-superior-requisitos', label: 'Requisitos y antecedentes' },
  { id: 'beca-superior-tramite', label: 'Trámite, plazos y lugar' },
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

export const BecaEducacionSuperiorView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-12">
    {/* Portada */}
    <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Beca Educación Superior">
      <img
        src={portadaImage}
        alt="Una funcionaria de DIDECO atiende a una estudiante y su madre frente al lienzo de Beca Educación Superior, delante de la Municipalidad de Conchalí"
        className="w-full h-[400px] sm:h-[540px] object-cover object-[center_30%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a003d]/95 via-[#4b0069]/55 to-transparent" aria-hidden="true" />
      <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
      <div className="absolute inset-x-0 bottom-[14px] p-5 sm:p-8 text-white">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/80 mb-2">Servicios Sociales · Asistencia Social · DIDECO</p>
        <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-3">Beca Educación Superior</h2>
        <p className="flex items-start gap-2 text-sm sm:text-base text-white/90 mb-5">
          <GraduationCap className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          Apoyo a la Educación · Orientación DIDECO
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#72019c] hover:bg-[#F4F6F9]"
          >
            <Navigation className="w-4 h-4" aria-hidden="true" /> Cómo llegar
          </a>
          <button
            type="button"
            onClick={() => goTo('beca-superior-requisitos')}
            className="inline-flex items-center gap-2 rounded-lg border border-white/80 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/15 cursor-pointer"
          >
            <ClipboardList className="w-4 h-4" aria-hidden="true" /> Ver requisitos y plazos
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
          <GraduationCap className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Apoyo</h3>
        </div>
        <p className={BODY}>Beca orientada al apoyo para estudiantes de educación superior, coordinada por Asistencia Social.</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <CalendarClock className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Plazos</h3>
        </div>
        <p className={BODY}>Se informarán cuando esté disponible la convocatoria.</p>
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
    <section aria-labelledby="beca-superior-que-es" className="scroll-mt-24">
      <SectionTitle icon={Info} id="beca-superior-que-es">¿Qué es la Beca Educación Superior?</SectionTitle>
      <article className={`${CARD} overflow-hidden grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]`}>
        <div className="p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <p className={BODY}>
            Beneficio municipal de apoyo a la educación perteneciente al Departamento de Asistencia Social de la Dirección de Desarrollo Comunitario (DIDECO).
          </p>
          <p className={BODY}>
            Los requisitos, plazos y antecedentes de postulación se incorporarán cuando esté disponible la información.
          </p>
        </div>
        <figure className="relative min-h-[320px]">
          <img
            src={atencionImage}
            alt="Una funcionaria de DIDECO atiende a una estudiante y su madre en la oficina de Asistencia Social"
            className="absolute inset-0 h-full w-full object-cover object-[42%_center]"
            loading="lazy"
          />
        </figure>
      </article>
    </section>

    {/* Requisitos */}
    <section aria-labelledby="beca-superior-requisitos" className="scroll-mt-24">
      <SectionTitle icon={ClipboardList} id="beca-superior-requisitos">Requisitos y antecedentes</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {INFORMACION_LISTA.map((item, i) => (
          <article key={item} className={`${CARD} p-6 flex gap-4`}>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3E5F9] font-display font-bold text-[#72019c]">
              {i + 1}
            </span>
            <p className={BODY}>{item}</p>
          </article>
        ))}
      </div>
    </section>

    {/* Trámite */}
    <section aria-labelledby="beca-superior-tramite" className="scroll-mt-24">
      <SectionTitle icon={CheckCircle2} id="beca-superior-tramite">Trámite, plazos y lugar</SectionTitle>
      <article className={`${CARD} p-6 sm:p-8 space-y-4`}>
        <p className={BODY}>
          Los requisitos, plazos y antecedentes de postulación se incorporarán cuando esté disponible la información. Para orientación mientras se publica la convocatoria, puedes dirigirte al Departamento de Asistencia Social de DIDECO.
        </p>
        <ul className={`${BODY} space-y-2`}>
          <li className="flex items-start gap-2">
            <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
            <span>DIDECO, Departamento de Asistencia Social, Sagitario 1655, Conchalí.</span>
          </li>
        </ul>
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-[#72019c] px-4 py-2.5 font-semibold text-white hc-btn-primary"
        >
          Cómo llegar a DIDECO
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </article>
    </section>
  </div>
);
