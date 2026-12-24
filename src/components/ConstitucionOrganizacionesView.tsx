import React from 'react';
import {
  Building2,
  CalendarClock,
  ClipboardList,
  FileText,
  Info,
  ListChecks,
  MapPin,
  Navigation,
  Users,
  Wallet,
} from 'lucide-react';
import portadaImage from '../assets/images/organizaciones-portada.jpg';
import asambleaImage from '../assets/images/organizaciones-asamblea.jpg';
import { ColorStrip } from './ColorStrip';

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Av.+Independencia+3499,+Conchal%C3%AD,+Chile';

const REQUIREMENTS = [
  'Acta de la Asamblea Constitutiva celebrada ante un ministro de fe (notario, oficial del Registro Civil o funcionario municipal designado por el alcalde), donde conste la aprobación de los estatutos y la elección del directorio provisional.',
  'Nómina e individualización de las personas asistentes a la asamblea, libro de actas y libro de socios.',
  'Declaraciones juradas de las candidaturas al directorio provisional y de quienes integran la organización comunitaria.',
  'Cédula de identidad vigente.',
];

const STEPS = [
  'Ingresar el acta de la Asamblea Constitutiva junto con los estatutos, la nómina e individualización de asistentes y las declaraciones juradas de las candidaturas al directorio provisional.',
  'La Secretaría Municipal revisa los documentos y luego los remite al Departamento Jurídico para su revisión legal.',
  'El Departamento Jurídico dispone de 30 días desde la fecha de ingreso para formular observaciones, si corresponde.',
  'Las observaciones se notifican personalmente o por carta certificada al presidente del directorio provisional.',
  'Ingresar el acta de la asamblea con las observaciones subsanadas dentro de los 90 días siguientes a su notificación. Si no se subsanan dentro del plazo, caduca la personalidad jurídica.',
  'La Secretaría Municipal actualiza el registro y deja constancia de la subsanación de las observaciones.',
  'La Secretaría Municipal ingresa los documentos al Registro Civil, entidad que actualiza o modifica los datos o el directorio de la organización para que pueda obtenerse el certificado de vigencia.',
];

const SECTIONS = [
  { id: 'co-que-es', label: '¿Qué es?' },
  { id: 'co-requisitos', label: 'Requisitos' },
  { id: 'co-etapas', label: 'Etapas del trámite' },
  { id: 'co-info', label: 'Información complementaria' },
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

export const ConstitucionOrganizacionesView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-12">
    {/* Portada */}
    <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Constitución de Organizaciones">
      <img
        src={portadaImage}
        alt="Vecinos y vecinas sonríen con un cartel que dice Tu organización también construye Conchalí, frente a la Municipalidad"
        className="w-full h-[400px] sm:h-[540px] object-cover object-[center_35%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a003d]/95 via-[#4b0069]/55 to-transparent" aria-hidden="true" />
      <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
      <div className="absolute inset-x-0 bottom-[14px] p-5 sm:p-8 text-white">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/80 mb-2">Secretaría Municipal</p>
        <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-3">Constitución de Organizaciones</h2>
        <p className="flex items-start gap-2 text-sm sm:text-base text-white/90 mb-5">
          <Users className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          Organización vecinal, una comuna más fuerte · Personalidad jurídica para juntas de vecinos y organizaciones comunitarias · Gratis
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => goTo('co-requisitos')}
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#72019c] hover:bg-[#F4F6F9] cursor-pointer"
          >
            <ListChecks className="w-4 h-4" aria-hidden="true" /> Ver requisitos
          </button>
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
          <MapPin className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Lugar</h3>
        </div>
        <p className={`${BODY} mb-3`}>Secretaría Municipal, Av. Independencia 3499, Conchalí.</p>
        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={`${LINK} inline-flex items-center gap-2`}>
          <Navigation className="w-4 h-4" aria-hidden="true" /> Cómo llegar
        </a>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <CalendarClock className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Plazos clave</h3>
        </div>
        <p className={BODY}>
          El Departamento Jurídico revisa en 30 días. Las observaciones se subsanan dentro de los 90 días siguientes a su notificación.
        </p>
      </article>
    </section>

    {/* Qué es */}
    <section aria-labelledby="co-que-es" className="scroll-mt-24">
      <SectionTitle icon={Info} id="co-que-es">Constitución de Organizaciones</SectionTitle>
      <article className={`${CARD} overflow-hidden grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]`}>
        <div className="p-6 sm:p-8 flex flex-col justify-center space-y-5">
          <p className={BODY}>
            Servicio mediante el cual se puede obtener personalidad jurídica para una organización comunitaria, de dos tipos:
          </p>
          <div className="rounded-xl border border-[#DDE3EA] bg-[#F4F6F9] hc-surface p-4">
            <h3 className="font-display font-bold text-base text-[#72019c] hc-text mb-1 flex items-center gap-2">
              <Users className="w-4 h-4" aria-hidden="true" /> Organización funcional
            </h3>
            <p className={BODY}>Constituida por al menos 15 personas mayores de 15 años y domiciliadas en la comuna de Conchalí.</p>
          </div>
          <div className="rounded-xl border border-[#DDE3EA] bg-[#F4F6F9] hc-surface p-4">
            <h3 className="font-display font-bold text-base text-[#72019c] hc-text mb-1 flex items-center gap-2">
              <Building2 className="w-4 h-4" aria-hidden="true" /> Organización territorial (Junta de Vecinos)
            </h3>
            <p className={BODY}>Constituida por 200 vecinos y vecinas de al menos 14 años de edad que residan en la respectiva unidad vecinal.</p>
          </div>
        </div>
        <figure className="relative min-h-[360px]">
          <img
            src={asambleaImage}
            alt="Vecinos y vecinas esperan en una sala mientras una funcionaria municipal atiende en el escritorio la entrega de documentos de una organización"
            className="absolute inset-0 h-full w-full object-cover object-[55%_center]"
            loading="lazy"
          />
        </figure>
      </article>
    </section>

    {/* Requisitos */}
    <section aria-labelledby="co-requisitos" className="scroll-mt-24">
      <SectionTitle icon={ListChecks} id="co-requisitos">Requisitos y antecedentes</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {REQUIREMENTS.map((req, i) => (
          <article key={req} className={`${CARD} p-6 flex items-start gap-4`}>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F3E5F9] text-lg font-bold text-[#72019c]">
              {i + 1}
            </span>
            <p className={BODY}>{req}</p>
          </article>
        ))}
      </div>
      <p className={`${BODY} mt-5`}>
        <strong className="text-[#1A2332] hc-text">Trámite en línea:</strong> no aplicable.
      </p>
    </section>

    {/* Etapas */}
    <section aria-labelledby="co-etapas" className="scroll-mt-24">
      <SectionTitle icon={ClipboardList} id="co-etapas">Trámites a realizar o etapas</SectionTitle>
      <ol className="space-y-4">
        {STEPS.map((step, i) => (
          <li key={step} className={`${CARD} p-5 sm:p-6 flex items-start gap-4`}>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#72019c] text-lg font-bold text-white">
              {i + 1}
            </span>
            <p className={`${BODY} pt-1.5`}>{step}</p>
          </li>
        ))}
      </ol>
    </section>

    {/* Información complementaria */}
    <section aria-labelledby="co-info" className="scroll-mt-24">
      <SectionTitle icon={FileText} id="co-info">Información complementaria</SectionTitle>
      <article className={`${CARD} p-6 sm:p-8`}>
        <p className={BODY}>
          Decreto 58, que fija el texto refundido, coordinado y sistematizado de la Ley N° 19.418 sobre juntas de vecinos y demás organizaciones comunitarias.
        </p>
      </article>
    </section>
  </div>
);
