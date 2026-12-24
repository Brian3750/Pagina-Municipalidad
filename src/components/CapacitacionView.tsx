import React from 'react';
import {
  ArrowUpRight,
  BadgeDollarSign,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  Info,
  MapPin,
  Users,
} from 'lucide-react';
import portadaImage from '../assets/images/capacitacion-portada.jpg';
import tallerImage from '../assets/images/capacitacion-taller.jpg';
import { ColorStrip } from './ColorStrip';

const SENCE_URL = 'https://eligetucurso.sence.cl/';

const REQUISITOS = [
  'Ser mayor de 18 años.',
  'Encontrarse cesante al momento de la postulación o estar empleado con riesgo de perder el empleo.',
  'Tener un ingreso bruto máximo promedio de $1.200.000 durante los últimos 12 meses, continuos o discontinuos.',
];

const SECTIONS = [
  { id: 'cap-que-es', label: 'Capacitación laboral' },
  { id: 'cap-requisitos', label: 'Requisitos' },
  { id: 'cap-lugar', label: 'Lugar y trámite en línea' },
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

export const CapacitacionView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-12">
    {/* Portada */}
    <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Capacitaciones">
      <img
        src={portadaImage}
        alt="Funcionarios de la OMIL atienden a un vecino en un módulo de inscripción de capacitaciones frente a la Municipalidad de Conchalí"
        className="w-full h-[400px] sm:h-[540px] object-cover object-[center_35%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a003d]/95 via-[#4b0069]/55 to-transparent" aria-hidden="true" />
      <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
      <div className="absolute inset-x-0 bottom-[14px] p-5 sm:p-8 text-white">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/80 mb-2">Servicios Sociales · Laboral · OMIL Conchalí</p>
        <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-3">Capacitaciones</h2>
        <p className="flex items-start gap-2 text-sm sm:text-base text-white/90 mb-5">
          <GraduationCap className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          Capacitación laboral gratuita · OMIL · SENCE · Espacio Mujer
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={SENCE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#72019c] hover:bg-[#F4F6F9]"
          >
            Elige tu curso SENCE <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => goTo('cap-requisitos')}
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
        <p className={BODY}>Gratis.</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <Users className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Dirigido a</h3>
        </div>
        <p className={BODY}>Vecinos, vecinas y microempresarios residentes en la comuna.</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <MapPin className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Lugar</h3>
        </div>
        <p className={BODY}>OMIL y Departamento Laboral, Espacio Mujer, Av. Independencia N° 3891, Conchalí.</p>
      </article>
    </section>

    {/* Qué es */}
    <section aria-labelledby="cap-que-es" className="scroll-mt-24">
      <SectionTitle icon={Info} id="cap-que-es">Capacitación laboral gratuita</SectionTitle>
      <article className={`${CARD} overflow-hidden grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]`}>
        <div className="p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <p className={BODY}>
            En Conchalí contamos con una amplia oferta de cursos y talleres gratuitos de capacitación en oficios laborales, brindados por entidades privadas y por SENCE, a través de la oficina OMIL (Oficina Municipal de Información Laboral), situada en la Casa de la Mujer.
          </p>
          <p className={BODY}>
            En este espacio se orienta a vecinos, vecinas y microempresarios residentes en la comuna sobre becas laborales y otras consultas de trabajo otorgadas por SENCE (Servicio Nacional de Capacitación y Empleo).
          </p>
        </div>
        <figure className="relative min-h-[320px]">
          <img
            src={tallerImage}
            alt="Vecinos y vecinas participan en un taller de capacitación en oficios guiado por una funcionaria municipal"
            className="absolute inset-0 h-full w-full object-cover object-[45%_center]"
            loading="lazy"
          />
        </figure>
      </article>
    </section>

    {/* Requisitos */}
    <section aria-labelledby="cap-requisitos" className="scroll-mt-24">
      <SectionTitle icon={ClipboardList} id="cap-requisitos">Requisitos y antecedentes</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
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

    {/* Lugar y trámite */}
    <section aria-labelledby="cap-lugar" className="scroll-mt-24">
      <SectionTitle icon={CheckCircle2} id="cap-lugar">Lugar y trámite en línea</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <article className={`${CARD} p-6`}>
          <div className="flex items-center gap-3 mb-3">
            <MapPin className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
            <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Dónde atendemos</h3>
          </div>
          <p className={BODY}>OMIL y Departamento Laboral, Espacio Mujer, Av. Independencia N° 3891, Conchalí.</p>
        </article>

        <article className={`${CARD} p-6`}>
          <div className="flex items-center gap-3 mb-3">
            <GraduationCap className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
            <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Trámites en línea</h3>
          </div>
          <p className={`${BODY} mb-4`}>Revisa y postula a los cursos disponibles en el sitio de SENCE.</p>
          <a
            href={SENCE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#72019c] px-4 py-2.5 font-semibold text-white hc-btn-primary"
          >
            Elige tu curso SENCE
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </article>
      </div>
    </section>
  </div>
);
