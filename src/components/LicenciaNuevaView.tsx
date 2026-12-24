import React from 'react';
import {
  ArrowUpRight,
  BadgeDollarSign,
  CalendarClock,
  CarFront,
  CheckCircle2,
  ClipboardList,
  Info,
  MapPin,
} from 'lucide-react';
import portadaImage from '../assets/images/licencia-nueva-portada.jpg';
import atencionImage from '../assets/images/licencia-nueva-atencion.jpg';
import { ColorStrip } from './ColorStrip';

const ONLINE_APPOINTMENT_URL =
  'https://appl.smc.cl/LC/SolicitaHoras/login.aspx?ReturnUrl=%2fLC%2fSolicitaHoras%2fSistema%2ffrmDatosPersonales.aspx';

const REQUISITOS = [
  'Tener mínimo 18 años de edad (17 años en casos especiales para clase B) y mínimo 20 años para clase profesional.',
  'Ser egresado de enseñanza básica. Para licencias clase D y E, se exige saber leer y escribir.',
  'Poseer cédula nacional de identidad o de extranjería vigente, con letras o dígito verificador.',
  'Acreditar mediante declaración jurada que no es consumidor de drogas, estupefacientes o sustancias sicotrópicas prohibidas que alteren o modifiquen la plenitud de las capacidades físicas o psíquicas, conforme a la Ley 20.000 y su reglamento.',
  'Tener residencia en Conchalí. Para acreditar domicilio, presentar un estado de cuenta (luz, agua, gas, teléfono, casa comercial, etc.) que indique el nombre y dirección del postulante.',
];

const ETAPAS = [
  'Obtener previamente una hora en línea.',
  'Presentarse en la Dirección de Tránsito, Av. Independencia 3499, con la cédula de identidad física (no fotocopia).',
];

const SECTIONS = [
  { id: 'ln-descripcion', label: '¿Cómo funciona?' },
  { id: 'ln-requisitos', label: 'Requisitos y antecedentes' },
  { id: 'ln-etapas', label: 'Etapas y lugar' },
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

export const LicenciaNuevaView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-12">
    {/* Portada */}
    <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Obtener licencia nueva">
      <img
        src={portadaImage}
        alt="Una funcionaria de la Dirección de Tránsito atiende a un joven frente al lienzo de Obtener Licencia Nueva, delante de la Municipalidad de Conchalí"
        className="w-full h-[400px] sm:h-[540px] object-cover object-[center_30%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a003d]/95 via-[#4b0069]/55 to-transparent" aria-hidden="true" />
      <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
      <div className="absolute inset-x-0 bottom-[14px] p-5 sm:p-8 text-white">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/80 mb-2">Trámites en Línea · Licencias de Conducir · Dirección de Tránsito</p>
        <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-3">Obtener licencia nueva</h2>
        <p className="flex items-start gap-2 text-sm sm:text-base text-white/90 mb-5">
          <CarFront className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          Primera Licencia de Conducir · Hora en línea · 65% UTM
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={ONLINE_APPOINTMENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#72019c] hover:bg-[#F4F6F9]"
          >
            Solicitar hora en línea <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => goTo('ln-requisitos')}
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
        <p className={BODY}>Valor primera licencia: 65% UTM.</p>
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
        <p className={BODY}>Dirección de Tránsito de la Municipalidad de Conchalí, Av. Independencia 3499.</p>
      </article>
    </section>

    {/* Descripción */}
    <section aria-labelledby="ln-descripcion" className="scroll-mt-24">
      <SectionTitle icon={Info} id="ln-descripcion">¿Cómo funciona el trámite?</SectionTitle>
      <article className={`${CARD} overflow-hidden grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]`}>
        <div className="p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <p className={BODY}>
            Para obtener una Licencia de Conducir por primera vez o renovar una licencia otorgada por otro municipio, debe presentarse en la Dirección de Tránsito de lunes a viernes para agendar hora, de 8:30 a 14:00 hrs. Debe acreditar la idoneidad moral, física y psíquica mediante los respectivos exámenes médicos. Posteriormente, se rinde el examen teórico. El examen práctico se realiza después de aprobar los demás exámenes, en una hora acordada con el postulante.
          </p>
          <p className={BODY}>
            Verifique que no se encuentre en el Registro de Pasajeros Infractores (Transantiago). Para solicitar duplicado de licencia o cambio de domicilio no requiere cupo.
          </p>
        </div>
        <figure className="relative min-h-[320px]">
          <img
            src={atencionImage}
            alt="Un postulante realiza el examen psicométrico supervisado por una funcionaria de la Dirección de Tránsito"
            className="absolute inset-0 h-full w-full object-cover object-center"
            loading="lazy"
          />
        </figure>
      </article>
    </section>

    {/* Requisitos */}
    <section aria-labelledby="ln-requisitos" className="scroll-mt-24">
      <SectionTitle icon={ClipboardList} id="ln-requisitos">Requisitos y antecedentes</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {REQUISITOS.map((req, i) => (
          <article key={req} className={`${CARD} p-6 flex gap-4 ${i === REQUISITOS.length - 1 && REQUISITOS.length % 2 === 1 ? 'md:col-span-2' : ''}`}>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3E5F9] font-display font-bold text-[#72019c]">
              {i + 1}
            </span>
            <p className={BODY}>{req}</p>
          </article>
        ))}
      </div>
    </section>

    {/* Etapas y lugar */}
    <section aria-labelledby="ln-etapas" className="scroll-mt-24">
      <SectionTitle icon={CheckCircle2} id="ln-etapas">Trámites a realizar, valor y lugar</SectionTitle>
      <article className={`${CARD} p-6 sm:p-8 space-y-5`}>
        <ol className={`${BODY} list-decimal pl-5 space-y-2`}>
          {ETAPAS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <ul className={`${BODY} space-y-2`}>
          <li><strong className="text-[#1A2332] hc-text">Valor:</strong> Valor primera licencia: 65% UTM.</li>
          <li className="flex items-start gap-2">
            <CalendarClock className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
            <span><strong className="text-[#1A2332] hc-text">Horario de atención:</strong> Lunes a viernes, de 08:30 a 14:00 hrs.</span>
          </li>
          <li className="flex items-start gap-2">
            <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
            <span><strong className="text-[#1A2332] hc-text">Lugar donde se realiza:</strong> Dirección de Tránsito de la Municipalidad de Conchalí, Av. Independencia 3499.</span>
          </li>
        </ul>
        <a
          href={ONLINE_APPOINTMENT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-[#72019c] px-4 py-2.5 font-semibold text-white hc-btn-primary"
        >
          Solicitar hora en línea
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </article>
    </section>
  </div>
);
