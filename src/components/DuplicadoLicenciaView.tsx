import React from 'react';
import {
  BadgeDollarSign,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  Info,
  ListOrdered,
  MapPin,
} from 'lucide-react';
import portadaImage from '../assets/images/duplicado-portada.jpg';
import atencionImage from '../assets/images/duplicado-atencion.jpg';
import { ColorStrip } from './ColorStrip';

const REQUISITOS = [
  'Cédula de identidad.',
  'Bloqueo definitivo de la Licencia de Conducir en el Registro Civil.',
];

const ETAPAS = [
  'Realizar el trámite presencialmente con los documentos requeridos.',
  'El tiempo de entrega es de 2 a 4 días hábiles.',
];

const SECTIONS = [
  { id: 'dup-que-es', label: '¿En qué consiste?' },
  { id: 'dup-requisitos', label: 'Requisitos' },
  { id: 'dup-etapas', label: 'Etapas del trámite' },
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

export const DuplicadoLicenciaView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-12">
    {/* Portada */}
    <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Duplicado de Licencia">
      <img
        src={portadaImage}
        alt="Una funcionaria de la Dirección de Tránsito entrega una licencia a un vecino frente al lienzo de Duplicado de Licencia de Conducir, delante de la Municipalidad de Conchalí"
        className="w-full h-[400px] sm:h-[540px] object-cover object-[center_28%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a003d]/95 via-[#4b0069]/55 to-transparent" aria-hidden="true" />
      <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
      <div className="absolute inset-x-0 bottom-[14px] p-5 sm:p-8 text-white">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/80 mb-2">Trámites en Línea · Licencias de Conducir · Dirección de Tránsito</p>
        <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-3">Duplicado de Licencia</h2>
        <p className="flex items-start gap-2 text-sm sm:text-base text-white/90 mb-5">
          <CreditCard className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          Presencial · Entrega en 2 a 4 días hábiles · 25% UTM
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => goTo('dup-requisitos')}
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#72019c] hover:bg-[#F4F6F9] cursor-pointer"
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
        <p className={BODY}>25% UTM.</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <CalendarClock className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Horario de atención</h3>
        </div>
        <p className={BODY}>Lunes a viernes, de 08:30 a 14:00 hrs.</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <MapPin className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Lugar</h3>
        </div>
        <p className={BODY}>Dirección de Tránsito, Av. Independencia N° 3499, Conchalí.</p>
      </article>
    </section>

    {/* Qué es */}
    <section aria-labelledby="dup-que-es" className="scroll-mt-24">
      <SectionTitle icon={Info} id="dup-que-es">¿En qué consiste el duplicado de licencia?</SectionTitle>
      <article className={`${CARD} overflow-hidden grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]`}>
        <div className="p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <p className={BODY}>
            Se entrega una copia fiel de la Licencia de Conducir original por extravío o destrucción total o parcial.
          </p>
          <p className={BODY}>
            El solicitante debe tener residencia en la comuna.
          </p>
        </div>
        <figure className="relative min-h-[320px]">
          <img
            src={atencionImage}
            alt="Una funcionaria de la Dirección de Tránsito atiende a un vecino que presenta su documentación en el mesón"
            className="absolute inset-0 h-full w-full object-cover object-[35%_center]"
            loading="lazy"
          />
        </figure>
      </article>
    </section>

    {/* Requisitos */}
    <section aria-labelledby="dup-requisitos" className="scroll-mt-24">
      <SectionTitle icon={ClipboardList} id="dup-requisitos">Requisitos y antecedentes</SectionTitle>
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

    {/* Etapas */}
    <section aria-labelledby="dup-etapas" className="scroll-mt-24">
      <SectionTitle icon={ListOrdered} id="dup-etapas">Trámites a realizar o etapas</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {ETAPAS.map((step, i) => (
          <article key={step} className={`${CARD} p-6 flex gap-4`}>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#72019c] font-display font-bold text-white">
              {i + 1}
            </span>
            <p className={BODY}>{step}</p>
          </article>
        ))}
      </div>
      <p className={`${BODY} mt-5 flex items-start gap-2`}>
        <CheckCircle2 className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
        Trámites en línea: no aplicable.
      </p>
    </section>
  </div>
);
