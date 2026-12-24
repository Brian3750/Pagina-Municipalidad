import React from 'react';
import {
  Check,
  ExternalLink,
  FileText,
  Info,
  ListChecks,
  MapPin,
  Navigation,
  Phone,
  Users,
  Wallet,
} from 'lucide-react';
import portadaImage from '../assets/images/mjh-portada.jpg';
import tallerImage from '../assets/images/mjh-taller.jpg';
import { ColorStrip } from './ColorStrip';

const PROGRAM_URL = 'https://www.sernameg.gob.cl/programa-mujeres-jefas-de-hogar/';
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Av.+Independencia+3891,+Conchal%C3%AD,+Chile';

const REQUIREMENTS = [
  'Ser jefa de hogar o jefa de núcleo.',
  'Tener entre 18 y 65 años de edad.',
  'Ser económicamente activa: trabajar de manera dependiente o independiente, o estar buscando trabajo.',
  'Residir o trabajar en la comuna donde se implementa el programa.',
  'Pertenecer al 60% o menos en el Registro Social de Hogares (RSH).',
];

const DOCUMENTS = [
  'Fotocopia de la cédula de identidad o pasaporte.',
  'Certificado de residencia o una cuenta de servicios básicos, como agua o luz.',
  'Cartola del Registro Social de Hogares (RSH).',
];

const SECTIONS = [
  { id: 'mjh-que-es', label: '¿Qué es?' },
  { id: 'mjh-requisitos', label: 'Requisitos' },
  { id: 'mjh-tramite', label: 'Trámite y postulación' },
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

export const MujeresJefasHogarView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-12">
    {/* Portada */}
    <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Programa Mujeres Jefas de Hogar">
      <img
        src={portadaImage}
        alt="Una mujer sonríe con una carpeta de la Municipalidad frente al lienzo del Programa Mujeres Jefas de Hogar"
        className="w-full h-[400px] sm:h-[540px] object-cover object-[center_22%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a003d]/95 via-[#4b0069]/55 to-transparent" aria-hidden="true" />
      <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
      <div className="absolute inset-x-0 bottom-[14px] p-5 sm:p-8 text-white">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/80 mb-2">Servicios Sociales · Área de la Mujer</p>
        <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-3">Programa Mujeres Jefas de Hogar</h2>
        <p className="flex items-start gap-2 text-sm sm:text-base text-white/90 mb-5">
          <Users className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          Fortaleciendo la autonomía y el desarrollo laboral · Espacio Mujer, Av. Independencia 3891 · Gratis
        </p>
        <div className="flex flex-wrap gap-3">
          <a href={PROGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#72019c] hover:bg-[#F4F6F9]">
            <ExternalLink className="w-4 h-4" aria-hidden="true" /> Más información en SernamEG
          </a>
          <button
            type="button"
            onClick={() => goTo('mjh-requisitos')}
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
          <Wallet className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Valor</h3>
        </div>
        <p className={BODY}>Gratis.</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <MapPin className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Dónde postular</h3>
        </div>
        <p className={`${BODY} mb-3`}>Espacio Mujer, Av. Independencia 3891, Conchalí. El trámite es presencial.</p>
        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={`${LINK} inline-flex items-center gap-2`}>
          <Navigation className="w-4 h-4" aria-hidden="true" /> Cómo llegar
        </a>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <Phone className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Contacto</h3>
        </div>
        <p className={`${BODY} mb-3`}>Programa Mujeres Jefas de Hogar (PMJH).</p>
        <a href="tel:227972125" className={`${LINK} inline-flex items-center gap-2`}>
          <Phone className="w-4 h-4" aria-hidden="true" /> 227 972 125
        </a>
      </article>
    </section>

    {/* Qué es */}
    <section aria-labelledby="mjh-que-es" className="scroll-mt-24">
      <SectionTitle icon={Info} id="mjh-que-es">Fortaleciendo la autonomía y el desarrollo laboral</SectionTitle>
      <article className={`${CARD} overflow-hidden grid grid-cols-1 lg:grid-cols-[1fr_1.2fr]`}>
        <div className="p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <p className={BODY}>
            Si quieres mejorar tus condiciones para incorporarte y desempeñarte en el mundo del trabajo, acércate al Área de la Mujer. Al inscribirse, cada participante inicia su proceso con el Taller de Formación Laboral y continúa una trayectoria de acompañamiento que puede incluir capacitación e inserción laboral, nivelación de estudios y otros servicios relacionados.
          </p>
          <p className={BODY}>
            El Programa Mujeres Jefas de Hogar promueve y fortalece la inserción, permanencia y desarrollo laboral de mujeres trabajadoras con responsabilidades familiares, fomentando su autonomía y economía.
          </p>
          <a href={PROGRAM_URL} target="_blank" rel="noopener noreferrer" className={`${LINK} inline-flex items-center gap-2`}>
            Conoce el programa en SernamEG
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
        <figure className="relative min-h-[320px]">
          <img
            src={tallerImage}
            alt="Una monitora guía a un grupo de mujeres que trabajan en un taller de formación laboral"
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
        </figure>
      </article>
    </section>

    {/* Requisitos */}
    <section aria-labelledby="mjh-requisitos" className="scroll-mt-24">
      <SectionTitle icon={ListChecks} id="mjh-requisitos">Requisitos y antecedentes</SectionTitle>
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
    <section aria-labelledby="mjh-tramite" className="scroll-mt-24">
      <SectionTitle icon={FileText} id="mjh-tramite">Trámite y postulación</SectionTitle>
      <article className={`${CARD} p-6 sm:p-8`}>
        <p className={BODY}>
          El trámite en línea no aplica. Para postular, dirígete presencialmente a Espacio Mujer con los siguientes documentos:
        </p>
        <ul className={`${BODY} mt-4 space-y-2.5`}>
          {DOCUMENTS.map((doc) => (
            <li key={doc} className="flex items-start gap-2">
              <Check className="w-4 h-4 mt-1 shrink-0 text-[#1E7B34]" aria-hidden="true" />
              <span>{doc}</span>
            </li>
          ))}
        </ul>
        <p className={`${BODY} mt-5 flex items-start gap-2`}>
          <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
          <span><strong className="text-[#1A2332] hc-text">Lugar:</strong> Espacio Mujer, Av. Independencia 3891, Conchalí.</span>
        </p>
        <a
          href={PROGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#72019c] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5a017c]"
        >
          Información complementaria en SernamEG
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </article>
    </section>
  </div>
);
