import React from 'react';
import { CheckCircle2, ExternalLink, Info, ListChecks, Percent, ShieldCheck, Droplets } from 'lucide-react';
import portadaImage from '../assets/images/subsidio-portada.jpg';
import atencionImage from '../assets/images/subsidio-atencion.jpg';
import { ColorStrip } from './ColorStrip';

const CHILEATIENDE_URL = 'https://www.chileatiende.gob.cl/';

const REQUIREMENTS = [
  'Ser residente.',
  'Estar al día en los pagos con la Empresa de Servicios Sanitarios o con los Servicios de Agua Potable.',
];

const SECTIONS = [
  { id: 'sa-que-es', label: '¿Qué es?' },
  { id: 'sa-requisitos', label: 'Requisitos y antecedentes' },
];

const CARD = 'bg-white hc-card rounded-2xl border border-[#DDE3EA] shadow-sm';
const H2 = 'font-display font-bold text-2xl text-[#72019c] hc-text';
const BODY = 'text-[15px] text-[#4A5568] hc-muted leading-relaxed';
const LINK = 'font-semibold text-[#72019c] hover:underline';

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

export const SubsidioAguaPotableView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-12">
    {/* Portada */}
    <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Subsidio Agua Potable">
      <img
        src={portadaImage}
        alt="Una vecina muestra su cuenta de agua con el sello de Subsidio Agua Potable frente a la Municipalidad de Conchalí"
        className="w-full h-[400px] sm:h-[540px] object-cover object-[center_10%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a003d]/95 via-[#4b0069]/55 to-transparent" aria-hidden="true" />
      <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
      <div className="absolute inset-x-0 bottom-[14px] p-5 sm:p-8 text-white">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/80 mb-2">Apoyo social · Servicios básicos</p>
        <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-3">Subsidio Agua Potable</h2>
        <p className="flex items-start gap-2 text-sm sm:text-base text-white/90 mb-5">
          <Percent className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          Cubre entre el 25% y el 85% de la cuenta de agua, según el nivel socioeconómico de la familia
        </p>
        <div className="flex flex-wrap gap-3">
          <a href={CHILEATIENDE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#72019c] hover:bg-[#F4F6F9]">
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" /> Consultar en ChileAtiende
          </a>
          <button
            type="button"
            onClick={() => goTo('sa-requisitos')}
            className="inline-flex items-center gap-2 rounded-lg border border-white/70 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/15 cursor-pointer"
          >
            <ListChecks className="w-4 h-4" aria-hidden="true" /> Ver requisitos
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
          <Percent className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Cobertura</h3>
        </div>
        <p className={BODY}>El subsidio cubre entre el 25% y el 85%, según el nivel socioeconómico de las familias.</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <Droplets className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Qué cubre</h3>
        </div>
        <p className={BODY}>Una parte de la cuenta de agua potable, alcantarillado y tratamiento de aguas servidas.</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <ShieldCheck className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Más información</h3>
        </div>
        <p className={`${BODY} mb-3`}>Revisa el detalle oficial del beneficio en ChileAtiende.</p>
        <a href={CHILEATIENDE_URL} target="_blank" rel="noopener noreferrer" className={`${LINK} inline-flex items-center gap-2`}>
          Consultar en ChileAtiende
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </article>
    </section>

    {/* Qué es */}
    <section aria-labelledby="sa-que-es" className="scroll-mt-24">
      <SectionTitle icon={Info} id="sa-que-es">¿Qué es el Subsidio Agua Potable?</SectionTitle>
      <article className={`${CARD} overflow-hidden grid grid-cols-1 lg:grid-cols-[1fr_1.2fr]`}>
        <div className="p-6 sm:p-8 flex flex-col justify-center">
          <p className={BODY}>
            Es un apoyo económico para familias en situación de vulnerabilidad que permite cubrir, mediante el municipio, una parte de la cuenta de agua potable, alcantarillado y tratamiento de aguas servidas. El subsidio cubre entre el 25% y el 85%, según el nivel socioeconómico de las familias.
          </p>
        </div>
        <figure className="relative min-h-[300px]">
          <img
            src={atencionImage}
            alt="Una funcionaria municipal atiende a una vecina en el mesón revisando sus documentos"
            className="absolute inset-0 h-full w-full object-cover object-[40%_center]"
            loading="lazy"
          />
        </figure>
      </article>
    </section>

    {/* Requisitos */}
    <section aria-labelledby="sa-requisitos" className="scroll-mt-24">
      <SectionTitle icon={ListChecks} id="sa-requisitos">Requisitos y antecedentes</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {REQUIREMENTS.map((req, i) => (
          <article key={req} className={`${CARD} p-6`}>
            <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#F3E5F9] text-lg font-bold text-[#72019c]">
              {i + 1}
            </span>
            <p className={BODY}>{req}</p>
          </article>
        ))}
      </div>
      <a
        href={CHILEATIENDE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#72019c] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5a017c]"
      >
        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
        Consultar en ChileAtiende
        <ExternalLink className="w-4 h-4" aria-hidden="true" />
      </a>
    </section>
  </div>
);
