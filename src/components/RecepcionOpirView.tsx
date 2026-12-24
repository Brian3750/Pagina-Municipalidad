import React from 'react';
import {
  ClipboardList,
  FileText,
  Info,
  Laptop,
  ListChecks,
  Mail,
  MapPin,
  MessageSquareText,
  Navigation,
  Users,
  Wallet,
} from 'lucide-react';
import portadaImage from '../assets/images/opir-portada.jpg';
import atencionImage from '../assets/images/opir-atencion.jpg';
import { ColorStrip } from './ColorStrip';

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Av.+Independencia+3499,+Conchal%C3%AD,+Chile';

const SECTIONS = [
  { id: 'opir-que-es', label: '¿Qué es?' },
  { id: 'opir-como', label: 'Cómo ingresarlo' },
  { id: 'opir-requisitos', label: 'Requisitos y etapas' },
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

export const RecepcionOpirView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-12">
    {/* Portada */}
    <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Recepción de parte, reclamo o sugerencia">
      <img
        src={portadaImage}
        alt="Una funcionaria municipal recibe un documento de un vecino frente al lienzo de Recepción de Parte, Reclamo o Sugerencia"
        className="w-full h-[400px] sm:h-[540px] object-cover object-[center_30%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a003d]/95 via-[#4b0069]/55 to-transparent" aria-hidden="true" />
      <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
      <div className="absolute inset-x-0 bottom-[14px] p-5 sm:p-8 text-white">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/80 mb-2">Oficina de Partes</p>
        <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-3">Recepción de parte, reclamo o sugerencia</h2>
        <p className="flex items-start gap-2 text-sm sm:text-base text-white/90 mb-5">
          <MessageSquareText className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          Tu opinión nos importa · Presencial o en línea · Gratis
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="mailto:opir@conchali.cl" className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#72019c] hover:bg-[#F4F6F9]">
            <Mail className="w-4 h-4" aria-hidden="true" /> Escribir a opir@conchali.cl
          </a>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/70 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/15">
            <Navigation className="w-4 h-4" aria-hidden="true" /> Cómo llegar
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
    <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <Wallet className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Valor</h3>
        </div>
        <p className={BODY}>Gratis.</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <Users className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Quién puede hacerlo</h3>
        </div>
        <p className={BODY}>Atención dirigida al público en general.</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <MapPin className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Dónde</h3>
        </div>
        <p className={`${BODY} mb-3`}>Presencial: Av. Independencia 3499, Conchalí.</p>
        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={`${LINK} inline-flex items-center gap-2`}>
          <Navigation className="w-4 h-4" aria-hidden="true" /> Cómo llegar
        </a>
      </article>
    </section>

    {/* Qué es / cómo */}
    <section aria-labelledby="opir-que-es" className="scroll-mt-24">
      <SectionTitle icon={Info} id="opir-que-es">Recepción de parte, reclamo o sugerencia</SectionTitle>
      <article className={`${CARD} overflow-hidden grid grid-cols-1 lg:grid-cols-[1fr_1.2fr]`}>
        <div className="p-6 sm:p-8 flex flex-col justify-center">
          <p className={BODY}>
            Canal de atención dirigido al público en general para ingresar consultas, partes, reclamos y sugerencias a la Municipalidad de Conchalí.
          </p>
        </div>
        <figure className="relative min-h-[320px]">
          <img
            src={atencionImage}
            alt="Una funcionaria atiende a una vecina en el mesón de la Oficina de Partes"
            className="absolute inset-0 h-full w-full object-cover object-[45%_center]"
            loading="lazy"
          />
        </figure>
      </article>
    </section>

    <section aria-labelledby="opir-como" className="scroll-mt-24">
      <SectionTitle icon={ClipboardList} id="opir-como">Cómo ingresarlo</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <article className={`${CARD} p-6`}>
          <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#F3E5F9] text-[#72019c]">
            <MapPin className="w-6 h-6" aria-hidden="true" />
          </span>
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mb-2">Presencial</h3>
          <p className={BODY}>Ingresa el formulario en Av. Independencia 3499, Conchalí.</p>
        </article>

        <article className={`${CARD} p-6`}>
          <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#F3E5F9] text-[#72019c]">
            <Laptop className="w-6 h-6" aria-hidden="true" />
          </span>
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mb-2">En línea</h3>
          <p className={BODY}>
            Completa el formulario digital y envíalo por correo electrónico a{' '}
            <a className={LINK} href="mailto:opir@conchali.cl">opir@conchali.cl</a>.
          </p>
        </article>
      </div>
    </section>

    {/* Requisitos y etapas */}
    <section aria-labelledby="opir-requisitos" className="scroll-mt-24">
      <SectionTitle icon={ListChecks} id="opir-requisitos">Requisitos y etapas</SectionTitle>
      <article className={`${CARD} p-6 sm:p-8 space-y-5`}>
        <div>
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mb-2 flex items-center gap-2">
            <FileText className="w-5 h-5" aria-hidden="true" /> Requisitos y antecedentes
          </h3>
          <p className={BODY}>La información proporcionada no especifica requisitos adicionales.</p>
        </div>
        <div>
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mb-2 flex items-center gap-2">
            <ClipboardList className="w-5 h-5" aria-hidden="true" /> Trámites a realizar o etapas
          </h3>
          <p className={BODY}>
            Ingresa el formulario de manera presencial o a través de la página web, completando el formulario digital.
          </p>
        </div>
      </article>
    </section>
  </div>
);
