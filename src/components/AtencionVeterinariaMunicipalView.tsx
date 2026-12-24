import React from 'react';
import {
  Check,
  ClipboardList,
  FileText,
  ListChecks,
  MapPin,
  Navigation,
  PawPrint,
  Stethoscope,
  Wallet,
} from 'lucide-react';
import portadaImage from '../assets/images/veterinaria-portada.jpg';
import atencionImage from '../assets/images/veterinaria-atencion.jpg';
import { ColorStrip } from './ColorStrip';

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=La+Palmilla+3673,+Conchal%C3%AD,+Chile';

const SERVICES = [
  'Consultas y tratamientos para perros y gatos.',
  'Vacunas: óctuple, antirrábica y triple felina.',
  'Esterilización de machos y hembras.',
  'Implantación de microchip.',
  'Eutanasia.',
];

const REQUIREMENTS = [
  'Nombre y apellidos de la persona solicitante.',
  'Dirección y comprobante de residencia en la comuna.',
  'La solicitud debe indicar claramente el requerimiento y contar con la firma de la persona solicitante.',
  'Para realizar el trámite, la persona solicitante debe ser dueña de la mascota.',
];

const STEPS = [
  'Presentar el formulario de solicitud de atención de OPIR en Zoonosis.',
  'La solicitud se agenda de forma presencial o se envía una carta certificada por correo electrónico, indicando el resultado de la evaluación del requerimiento.',
];

const SECTIONS = [
  { id: 'vet-servicios', label: 'Servicios veterinarios' },
  { id: 'vet-requisitos', label: 'Requisitos' },
  { id: 'vet-tramite', label: 'Trámite y etapas' },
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

export const AtencionVeterinariaMunicipalView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-12">
    {/* Portada */}
    <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Atención Veterinaria Municipal">
      <img
        src={portadaImage}
        alt="Una veterinaria municipal sostiene a un perro y un gato frente a la Municipalidad de Conchalí, junto a un lienzo de Atención Veterinaria"
        className="w-full h-[400px] sm:h-[540px] object-cover object-[center_30%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a003d]/95 via-[#4b0069]/55 to-transparent" aria-hidden="true" />
      <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
      <div className="absolute inset-x-0 bottom-[14px] p-5 sm:p-8 text-white">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/80 mb-2">Veterinaria Municipal</p>
        <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-3">Atención Veterinaria</h2>
        <p className="flex items-start gap-2 text-sm sm:text-base text-white/90 mb-5">
          <PawPrint className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          Cuidamos a tus mascotas · Zoonosis de DIMAO, La Palmilla 3673, Conchalí
        </p>
        <div className="flex flex-wrap gap-3">
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#72019c] hover:bg-[#F4F6F9]">
            <Navigation className="w-4 h-4" aria-hidden="true" /> Cómo llegar
          </a>
          <button
            type="button"
            onClick={() => goTo('vet-tramite')}
            className="inline-flex items-center gap-2 rounded-lg border border-white/70 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/15 cursor-pointer"
          >
            <ClipboardList className="w-4 h-4" aria-hidden="true" /> Ver el trámite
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
          <Wallet className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Valor</h3>
        </div>
        <p className={BODY}>Conforme a lo establecido en la Ordenanza Municipal.</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <FileText className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Ingreso de solicitud</h3>
        </div>
        <p className={BODY}>Av. Independencia 3499, Conchalí, o a través de OPIR. El trámite en línea no aplica.</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <MapPin className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Atención presencial</h3>
        </div>
        <p className={`${BODY} mb-3`}>Zoonosis de DIMAO, La Palmilla 3673, Conchalí.</p>
        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={`${LINK} inline-flex items-center gap-2`}>
          <Navigation className="w-4 h-4" aria-hidden="true" /> Cómo llegar
        </a>
      </article>
    </section>

    {/* Servicios */}
    <section aria-labelledby="vet-servicios" className="scroll-mt-24">
      <SectionTitle icon={Stethoscope} id="vet-servicios">Servicios veterinarios</SectionTitle>
      <article className={`${CARD} overflow-hidden grid grid-cols-1 lg:grid-cols-[1fr_1.2fr]`}>
        <ul className="p-6 sm:p-8 space-y-3 self-center">
          {SERVICES.map((service) => (
            <li key={service} className={`${BODY} flex items-start gap-3`}>
              <PawPrint className="w-5 h-5 mt-0.5 shrink-0 text-[#72019c]" aria-hidden="true" />
              <span>{service}</span>
            </li>
          ))}
        </ul>
        <figure className="relative min-h-[320px]">
          <img
            src={atencionImage}
            alt="Una veterinaria examina a un perro sobre la camilla mientras su dueño lo acompaña"
            className="absolute inset-0 h-full w-full object-cover object-[45%_center]"
            loading="lazy"
          />
        </figure>
      </article>
    </section>

    {/* Requisitos */}
    <section aria-labelledby="vet-requisitos" className="scroll-mt-24">
      <SectionTitle icon={ListChecks} id="vet-requisitos">Requisitos y antecedentes</SectionTitle>
      <p className={`${BODY} mb-5`}>Ingresar o enviar la solicitud a través de OPIR, señalando:</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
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
    <section aria-labelledby="vet-tramite" className="scroll-mt-24">
      <SectionTitle icon={ClipboardList} id="vet-tramite">Trámites a realizar o etapas</SectionTitle>
      <ol className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {STEPS.map((step, i) => (
          <li key={step} className={`${CARD} p-6 flex items-start gap-4`}>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#72019c] text-lg font-bold text-white">
              {i + 1}
            </span>
            <p className={BODY}>{step}</p>
          </li>
        ))}
      </ol>
      <p className={`${BODY} mt-5 flex items-start gap-2`}>
        <Check className="w-4 h-4 mt-1 shrink-0 text-[#1E7B34]" aria-hidden="true" />
        Trámite en línea: no aplicable.
      </p>
    </section>
  </div>
);
