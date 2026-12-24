import React from 'react';
import {
  Check,
  Clock,
  ExternalLink,
  FileText,
  Info,
  ListChecks,
  Mail,
  MapPin,
  Navigation,
  Phone,
  School,
  Wallet,
} from 'lucide-react';
import portadaImage from '../assets/images/programa-4a7-portada.jpg';
import salaImage from '../assets/images/programa-4a7-sala.jpg';
import { ColorStrip } from './ColorStrip';

const PROGRAM_URL = 'https://www.sernameg.gob.cl/programa-4-a-7/';
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Av.+Independencia+3891,+Conchal%C3%AD,+Chile';

const CONTACTS = [
  { label: 'Prevención en Violencia Contra las Mujeres (VCM)', phone: '227 972 124 (126)' },
  { label: 'Programa Mujeres Jefas de Hogar (PMJH)', phone: '227 972 125' },
  { label: 'Encargada del Área y orientación en violencia de pareja', phone: '228 286 281' },
  { label: 'Profesional de apoyo del Área de la Mujer e informaciones', phone: '227 972 131' },
];

const REQUIREMENTS = [
  'Ser mujer de 18 a 65 años y ser madre, tía, abuela, madrina o hija de un niño o niña participante.',
  'Ser económicamente activa o encontrarse estudiando.',
  'Tener a cargo a un niño o niña de 6 a 13 años.',
  'Residir en la comuna de Conchalí.',
  'Pertenecer al 60% más vulnerable de la población.',
];

const DOCUMENTS = [
  'Fotocopia de la cédula de identidad de la mujer y del niño o niña.',
  'Certificado de residencia.',
  'Cartola del Registro Social de Hogares (RSH).',
  'Contrato de trabajo o certificado de estudios.',
];

const SECTIONS = [
  { id: 'p47-que-es', label: '¿Qué es?' },
  { id: 'p47-requisitos', label: 'Requisitos' },
  { id: 'p47-tramite', label: 'Trámite y postulación' },
  { id: 'p47-contacto', label: 'Contacto' },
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

export const Programa4a7View: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-12">
    {/* Portada */}
    <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Programa 4 a 7">
      <img
        src={portadaImage}
        alt="Una madre abraza a sus dos hijos frente a la Municipalidad de Conchalí"
        className="w-full h-[400px] sm:h-[540px] object-cover object-[center_25%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a003d]/95 via-[#4b0069]/55 to-transparent" aria-hidden="true" />
      <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
      <div className="absolute inset-x-0 bottom-[14px] p-5 sm:p-8 text-white">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/80 mb-2">Servicios Sociales · Área de la Mujer</p>
        <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-3">Programa 4 a 7</h2>
        <p className="flex items-start gap-2 text-sm sm:text-base text-white/90 mb-5">
          <School className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          4 a 7 trabaja tranquila · Cuidado de niñas y niños de 6 a 13 años después de la jornada escolar · Gratis
        </p>
        <div className="flex flex-wrap gap-3">
          <a href={PROGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#72019c] hover:bg-[#F4F6F9]">
            <ExternalLink className="w-4 h-4" aria-hidden="true" /> Más información en SernamEG
          </a>
          <button
            type="button"
            onClick={() => goTo('p47-requisitos')}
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
          <School className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Dónde funciona</h3>
        </div>
        <p className={BODY}>Establecimiento educacional Horacio Johnson, calle Del Granito N° 1249.</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <MapPin className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Dónde postular</h3>
        </div>
        <p className={BODY}>Espacio Mujer Conchalí, Av. Independencia N° 3891, o en los establecimientos donde se ejecuta el programa.</p>
      </article>
    </section>

    {/* Qué es */}
    <section aria-labelledby="p47-que-es" className="scroll-mt-24">
      <SectionTitle icon={Info} id="p47-que-es">4 a 7 trabaja tranquila</SectionTitle>
      <article className={`${CARD} overflow-hidden grid grid-cols-1 lg:grid-cols-[1fr_1.2fr]`}>
        <div className="p-6 sm:p-8 flex flex-col justify-center">
          <p className={BODY}>
            El programa apoya a las mujeres en su vida laboral y formativa mediante el cuidado de niñas y niños de 6 a 13 años, después de la jornada escolar. En el establecimiento educacional Horacio Johnson, ubicado en calle Del Granito N° 1249, monitores realizan actividades recreativas, educativas y culturales. También se ofrecen talleres formativos para apoderados.
          </p>
          <a href={PROGRAM_URL} target="_blank" rel="noopener noreferrer" className={`${LINK} mt-5 inline-flex items-center gap-2`}>
            Conoce el programa en SernamEG
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
        <figure className="relative min-h-[300px]">
          <img
            src={salaImage}
            alt="Monitoras realizan actividades de dibujo y lectura con niñas y niños en una sala de clases"
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
        </figure>
      </article>
    </section>

    {/* Requisitos */}
    <section aria-labelledby="p47-requisitos" className="scroll-mt-24">
      <SectionTitle icon={ListChecks} id="p47-requisitos">Requisitos y antecedentes</SectionTitle>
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
    <section aria-labelledby="p47-tramite" className="scroll-mt-24">
      <SectionTitle icon={FileText} id="p47-tramite">Trámite y postulación</SectionTitle>
      <article className={`${CARD} p-6 sm:p-8`}>
        <p className={BODY}>
          El trámite en línea no aplica. Para postular, presenta los antecedentes en Espacio Mujer o en los establecimientos educacionales donde se ejecuta el programa:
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
          <span><strong className="text-[#1A2332] hc-text">Lugar:</strong> Espacio Mujer Conchalí, Av. Independencia N° 3891, Conchalí.</span>
        </p>
      </article>
    </section>

    {/* Contacto */}
    <section aria-labelledby="p47-contacto" className="scroll-mt-24">
      <SectionTitle icon={Phone} id="p47-contacto">Contacto Área de la Mujer</SectionTitle>
      <article className={`${CARD} p-6 sm:p-8`}>
        <div className={`${BODY} space-y-3`}>
          <p className="flex items-start gap-2">
            <Clock className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
            <span><strong className="text-[#1A2332] hc-text">Atención:</strong> lunes a viernes de 08:45 a 14:00 horas. Para orientaciones y urgencias del Programa VCM, la atención se extiende hasta las 18:00 horas.</span>
          </p>
          <p className="flex items-start gap-2">
            <Mail className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
            <span><strong className="text-[#1A2332] hc-text">Correo:</strong> <a className={LINK} href="mailto:casadelamujer@conchali.cl">casadelamujer@conchali.cl</a></span>
          </p>
          <p className="flex items-start gap-2">
            <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
            <span><strong className="text-[#1A2332] hc-text">Dirección:</strong> Av. Independencia 3891, Conchalí, Región Metropolitana.</span>
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CONTACTS.map((contact) => (
            <div key={contact.label} className="rounded-xl border border-[#DDE3EA] bg-[#F4F6F9] hc-surface p-4">
              <p className="text-sm font-semibold text-[#1A2332] hc-text">{contact.label}</p>
              <a href={`tel:${contact.phone.replace(/[^\d]/g, '').slice(0, 9)}`} className={`${LINK} mt-1 inline-flex items-center gap-2`}>
                <Phone className="w-4 h-4" aria-hidden="true" /> {contact.phone}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href={PROGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-[#72019c] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5a017c]">
            Información complementaria en SernamEG
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-[#72019c] px-4 py-2.5 text-sm font-semibold text-[#72019c] hover:bg-[#F4F6F9]">
            <Navigation className="w-4 h-4" aria-hidden="true" /> Cómo llegar
          </a>
        </div>
      </article>
    </section>
  </div>
);
