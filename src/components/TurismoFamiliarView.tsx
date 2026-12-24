import React from 'react';
import {
  Check,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  FileText,
  Info,
  ListChecks,
  MapPin,
  Navigation,
  Phone,
  Wallet,
} from 'lucide-react';
import portadaImage from '../assets/images/turismo-portada.jpg';
import busImage from '../assets/images/turismo-bus.jpg';
import { ColorStrip } from './ColorStrip';

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Los+Minerales+3478,+Conchal%C3%AD,+Chile';
const SERNATUR_URL = 'https://www.sernatur.cl/turismo-familiar/';

const REQUIREMENTS = [
  'Pertenecer a una familia chilena con niños y/o niñas menores de 12 años.',
  'Residir en la comuna de Conchalí.',
  'Estar inscrito de forma individualizada en el Registro Social de Hogares (RSH) y dentro del 60% de menores ingresos socioeconómicos del país.',
];

const DOCUMENTS = [
  'Fotocopia de la cédula de identidad o certificado de nacimiento de cada integrante de la familia.',
  'Cartola del RSH con los miembros del hogar individualizados.',
  'Carta de compromiso firmada entre SERNATUR y los jefes o jefas de hogar.',
];

const SECTIONS = [
  { id: 'tf-que-es', label: '¿Qué es?' },
  { id: 'tf-requisitos', label: 'Requisitos' },
  { id: 'tf-tramite', label: 'Trámite y etapas' },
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

export const TurismoFamiliarView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-12">
    {/* Portada */}
    <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Turismo Familiar">
      <img
        src={portadaImage}
        alt="Una familia baja de un bus de turismo frente al edificio de la Municipalidad de Conchalí"
        className="w-full h-[400px] sm:h-[540px] object-cover object-[center_22%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a003d]/95 via-[#4b0069]/55 to-transparent" aria-hidden="true" />
      <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
      <div className="absolute inset-x-0 bottom-[14px] p-5 sm:p-8 text-white">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/80 mb-2">Programa de Turismo Familiar · SERNATUR</p>
        <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-3">Turismo</h2>
        <p className="flex items-start gap-2 text-sm sm:text-base text-white/90 mb-5">
          <MapPin className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          Casa del Adulto Mayor, Los Minerales N° 3478, Conchalí · Trámite presencial
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="tel:+56228286100" className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#72019c] hover:bg-[#F4F6F9]">
            <Phone className="w-4 h-4" aria-hidden="true" /> Llamar +56 2 2828 6100
          </a>
          <a href={SERNATUR_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/70 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/15">
            <ExternalLink className="w-4 h-4" aria-hidden="true" /> Ver en SERNATUR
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
        <p className={BODY}>
          Una vez acordada la participación del grupo en un viaje, se realiza un copago cercano al 5% o 10% del paquete turístico.
        </p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <MapPin className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Lugar de atención</h3>
        </div>
        <p className={BODY}>Casa del Adulto Mayor, Los Minerales N° 3478, Conchalí.</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <ClipboardList className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Cómo postular</h3>
        </div>
        <p className={BODY}>
          El trámite es presencial. La oferta de paquetes turísticos se publica en las redes sociales del Municipio.
        </p>
      </article>
    </section>

    {/* Qué es */}
    <section aria-labelledby="tf-que-es" className="scroll-mt-24">
      <SectionTitle icon={Info} id="tf-que-es">¿Qué es el Turismo Familiar?</SectionTitle>
      <article className={`${CARD} overflow-hidden grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]`}>
        <div className="p-6 sm:p-8">
          <p className={BODY}>
            Es un programa mediante el cual SERNATUR subsidia, en promedio, el 80% del valor de paquetes turísticos de 3 días y 2 noches, para que familias chilenas puedan conocer diferentes destinos a no más de 200 kilómetros desde sus ciudades de origen.
          </p>
          <a
            href={SERNATUR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${LINK} mt-5 inline-flex items-center gap-2`}
          >
            Más información en Turismo Familiar - SERNATUR
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
        <figure className="relative min-h-[260px]">
          <img
            src={busImage}
            alt="Una funcionaria recibe con una lista a una familia que sube a un bus de turismo"
            className="absolute inset-0 h-full w-full object-cover object-[40%_center]"
            loading="lazy"
          />
        </figure>
      </article>
    </section>

    {/* Requisitos */}
    <section aria-labelledby="tf-requisitos" className="scroll-mt-24">
      <SectionTitle icon={ListChecks} id="tf-requisitos">Requisitos y antecedentes</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {REQUIREMENTS.map((req, i) => (
          <article key={req} className={`${CARD} p-6`}>
            <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#F3E5F9] text-lg font-bold text-[#72019c]">
              {i + 1}
            </span>
            <p className={BODY}>{req}</p>
          </article>
        ))}
      </div>
    </section>

    {/* Trámite */}
    <section aria-labelledby="tf-tramite" className="scroll-mt-24">
      <SectionTitle icon={FileText} id="tf-tramite">Trámite y etapas</SectionTitle>
      <article className={`${CARD} p-6 sm:p-8`}>
        <div className={`${BODY} space-y-3`}>
          <p>
            El trámite es presencial. La oferta de paquetes turísticos se publica en las redes sociales del Municipio; revisa allí los viajes disponibles.
          </p>
          <p>
            Si te interesa uno de los paquetes, dirígete a la Casa del Adulto Mayor de Conchalí, indica el viaje de interés y completa la solicitud entregando:
          </p>
        </div>
        <ul className={`${BODY} mt-4 space-y-2.5`}>
          {DOCUMENTS.map((doc) => (
            <li key={doc} className="flex items-start gap-2">
              <Check className="w-4 h-4 mt-1 shrink-0 text-[#1E7B34]" aria-hidden="true" />
              <span>{doc}</span>
            </li>
          ))}
        </ul>
        <a
          href={SERNATUR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#72019c] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5a017c]"
        >
          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
          Más información en Turismo Familiar - SERNATUR
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </article>
    </section>
  </div>
);
