import React from 'react';
import {
  Clock,
  Globe,
  Heart,
  HeartHandshake,
  Info,
  Landmark,
  MapPin,
  Navigation,
  Presentation,
  Users,
} from 'lucide-react';
import portadaImage from '../assets/images/inclusion-portada.jpg';
import tallerImage from '../assets/images/inclusion-taller.jpg';
import { ColorStrip } from './ColorStrip';

const AREAS = [
  {
    title: 'Migración',
    icon: Globe,
    description:
      'Orientación a personas migrantes en materias legales, educacionales, laborales, sociales, culturales y de salud, incluyendo iniciativas vinculadas al Sello Migrante.',
  },
  {
    title: 'Asuntos indígenas',
    icon: Landmark,
    description:
      'Orientación y apoyo a personas indígenas de la comuna, especialmente al pueblo Mapuche, en coordinación con CONADI.',
  },
  {
    title: 'Diversidad sexual',
    icon: Heart,
    description:
      'Acompañamiento y orientación a personas de la diversidad sexual en materias sociales, legales, culturales y de salud.',
  },
];

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Sagitario+1655,+Conchal%C3%AD,+Chile';

const SECTIONS = [
  { id: 'is-areas', label: 'Áreas de atención' },
  { id: 'is-talleres', label: 'Talleres de sensibilización' },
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

export const InclusionSocialView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-12">
    {/* Portada */}
    <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Oficina de Inclusión Social">
      <img
        src={portadaImage}
        alt="Dos mujeres sonríen abrazadas frente a la Municipalidad de Conchalí, junto a un lienzo de Inclusión Social"
        className="w-full h-[400px] sm:h-[540px] object-cover object-[center_8%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a003d]/95 via-[#4b0069]/55 to-transparent" aria-hidden="true" />
      <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
      <div className="absolute inset-x-0 bottom-[14px] p-5 sm:p-8 text-white">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/80 mb-2">Servicios Sociales</p>
        <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-3">Oficina de Inclusión Social</h2>
        <p className="flex items-start gap-2 text-sm sm:text-base text-white/90 mb-5">
          <MapPin className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          Sagitario 1655, Conchalí · Lunes a jueves, 08:45 a 17:30 · Viernes, 08:45 a 16:30
        </p>
        <div className="flex flex-wrap gap-3">
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#72019c] hover:bg-[#F4F6F9]">
            <Navigation className="w-4 h-4" aria-hidden="true" /> Cómo llegar
          </a>
          <button
            type="button"
            onClick={() => goTo('is-areas')}
            className="inline-flex items-center gap-2 rounded-lg border border-white/70 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/15 cursor-pointer"
          >
            <Users className="w-4 h-4" aria-hidden="true" /> Conoce las áreas de atención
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

    {/* Información de atención */}
    <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <HeartHandshake className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Quiénes somos</h3>
        </div>
        <p className={BODY}>
          Promovemos el respeto a los derechos humanos y la Ley 20.609 contra la discriminación, valorando la diversidad y la inclusión.
        </p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <Clock className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Horario de atención</h3>
        </div>
        <dl className={`${BODY} space-y-2`}>
          <div>
            <dt className="font-semibold text-[#1A2332] hc-text">Lunes a jueves</dt>
            <dd>08:45 a 17:30 horas.</dd>
          </div>
          <div>
            <dt className="font-semibold text-[#1A2332] hc-text">Viernes</dt>
            <dd>08:45 a 16:30 horas.</dd>
          </div>
        </dl>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <MapPin className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Dirección</h3>
        </div>
        <p className={BODY}>Sagitario 1655, Conchalí.</p>
        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 font-semibold text-[#72019c] hover:underline">
          <Navigation className="w-4 h-4" aria-hidden="true" /> Cómo llegar
        </a>
      </article>
    </section>

    {/* Áreas */}
    <section aria-labelledby="is-areas" className="scroll-mt-24">
      <SectionTitle icon={Info} id="is-areas">Oficina de Inclusión Social: áreas de atención</SectionTitle>
      <p className={`${BODY} mb-6 max-w-3xl`}>
        La oficina promueve el respeto a los derechos humanos y la Ley 20.609 contra la discriminación, valorando la diversidad y la inclusión. Su trabajo se organiza en tres áreas: migración, asuntos indígenas y diversidad sexual.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {AREAS.map((area) => (
          <article key={area.title} className={`${CARD} p-6`}>
            <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#F3E5F9] text-[#72019c]">
              <area.icon className="w-6 h-6" aria-hidden="true" />
            </span>
            <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mb-2">{area.title}</h3>
            <p className={BODY}>{area.description}</p>
          </article>
        ))}
      </div>
    </section>

    {/* Talleres */}
    <section aria-labelledby="is-talleres" className="scroll-mt-24">
      <SectionTitle icon={Presentation} id="is-talleres">Talleres de sensibilización</SectionTitle>
      <article className={`${CARD} overflow-hidden grid grid-cols-1 lg:grid-cols-[1fr_1.2fr]`}>
        <div className="p-6 sm:p-8 flex flex-col justify-center">
          <p className={BODY}>
            Se realizan talleres sobre no discriminación, respeto e inclusión dirigidos a funcionarios, comunidades educativas, organizaciones y público general que los solicite.
          </p>
        </div>
        <figure className="relative min-h-[280px]">
          <img
            src={tallerImage}
            alt="Funcionaria dirigiendo un taller de sensibilización con un grupo de personas sentadas en círculo"
            className="absolute inset-0 h-full w-full object-cover object-[40%_center]"
            loading="lazy"
          />
        </figure>
      </article>
    </section>
  </div>
);
