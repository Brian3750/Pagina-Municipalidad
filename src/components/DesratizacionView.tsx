import React from 'react';
import {
  CalendarClock,
  ClipboardList,
  FileText,
  Info,
  ListChecks,
  Mail,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import portadaImage from '../assets/images/desratizacion-portada.jpg';
import visitaImage from '../assets/images/desratizacion-visita.jpg';
import { ColorStrip } from './ColorStrip';

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Av.+Independencia+3499,+Conchal%C3%AD,+Chile';

const REQUIREMENTS = [
  'Residir en la comuna de Conchalí.',
  'El servicio está destinado a residencias de la comuna.',
  'No incluye el retiro de vectores muertos.',
];

const SECTIONS = [
  { id: 'des-que-es', label: '¿En qué consiste?' },
  { id: 'des-requisitos', label: 'Requisitos y alcance' },
  { id: 'des-solicitar', label: 'Cómo solicitarlo' },
  { id: 'des-contacto', label: 'Consultas' },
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

export const DesratizacionView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-12">
    {/* Portada */}
    <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Servicio de desratización">
      <img
        src={portadaImage}
        alt="Un funcionario municipal instala una caja de control de roedores frente a la Municipalidad de Conchalí, junto a un lienzo del Servicio de Desratización"
        className="w-full h-[400px] sm:h-[540px] object-cover object-[center_35%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a003d]/95 via-[#4b0069]/55 to-transparent" aria-hidden="true" />
      <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
      <div className="absolute inset-x-0 bottom-[14px] p-5 sm:p-8 text-white">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/80 mb-2">Zoonosis e Higiene Ambiental · DIMAO</p>
        <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-3">Servicio de Desratización</h2>
        <p className="flex items-start gap-2 text-sm sm:text-base text-white/90 mb-5">
          <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          Por una comuna más saludable · Control de ratas y ratones en viviendas de Conchalí
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="tel:+56228286422" className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#72019c] hover:bg-[#F4F6F9]">
            <Phone className="w-4 h-4" aria-hidden="true" /> Llamar 2 2828 6422
          </a>
          <button
            type="button"
            onClick={() => goTo('des-solicitar')}
            className="inline-flex items-center gap-2 rounded-lg border border-white/70 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/15 cursor-pointer"
          >
            <ClipboardList className="w-4 h-4" aria-hidden="true" /> Cómo solicitarlo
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
          <CalendarClock className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Plazo de ejecución</h3>
        </div>
        <p className={BODY}>10 días corridos, desde el pago del servicio o desde la aprobación de la exención de pago.</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <Wallet className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Costo</h3>
        </div>
        <p className={BODY}>Según la Ordenanza Municipal: XX% UTM. Se puede solicitar exención de pago, previa evaluación social.</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <MapPin className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Dónde solicitarlo</h3>
        </div>
        <p className={`${BODY} mb-3`}>Oficina de Partes, Av. Independencia 3499, Conchalí.</p>
        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={`${LINK} inline-flex items-center gap-2`}>
          <Navigation className="w-4 h-4" aria-hidden="true" /> Cómo llegar
        </a>
      </article>
    </section>

    {/* Qué es */}
    <section aria-labelledby="des-que-es" className="scroll-mt-24">
      <SectionTitle icon={Info} id="des-que-es">Servicio de desratización</SectionTitle>
      <article className={`${CARD} overflow-hidden grid grid-cols-1 lg:grid-cols-[1fr_1.2fr]`}>
        <div className="p-6 sm:p-8 flex flex-col justify-center">
          <p className={BODY}>
            La desratización comprende medidas y técnicas para controlar, ahuyentar o eliminar ratas y ratones en un área determinada, como una vivienda, negocio u otra instalación. El servicio está destinado a residencias de la comuna y puede solicitarse durante todo el año; no se ejecuta en feriados ni domingos.
          </p>
        </div>
        <figure className="relative min-h-[320px]">
          <img
            src={visitaImage}
            alt="Un funcionario municipal instala una caja de control de roedores en el patio de una vivienda, mientras el vecino lo acompaña"
            className="absolute inset-0 h-full w-full object-cover object-[45%_center]"
            loading="lazy"
          />
        </figure>
      </article>
    </section>

    {/* Requisitos */}
    <section aria-labelledby="des-requisitos" className="scroll-mt-24">
      <SectionTitle icon={ListChecks} id="des-requisitos">Requisitos y alcance</SectionTitle>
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

    {/* Cómo solicitarlo */}
    <section aria-labelledby="des-solicitar" className="scroll-mt-24">
      <SectionTitle icon={FileText} id="des-solicitar">Cómo solicitarlo</SectionTitle>
      <article className={`${CARD} p-6 sm:p-8`}>
        <p className={BODY}>
          Ingresar la solicitud a través de la Oficina de Partes, ubicada en Av. Independencia 3499, Conchalí.
        </p>
        <p className={`${BODY} mt-3`}>
          El plazo de ejecución es de 10 días corridos y comienza desde el pago del servicio o desde la aprobación de la exención de pago.
        </p>
      </article>
    </section>

    {/* Contacto */}
    <section aria-labelledby="des-contacto" className="scroll-mt-24">
      <SectionTitle icon={Phone} id="des-contacto">Consultas y lugar de atención</SectionTitle>
      <article className={`${CARD} p-6 sm:p-8`}>
        <div className={`${BODY} space-y-3`}>
          <p className="flex items-start gap-2">
            <Mail className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
            <span>
              <a className={LINK} href="mailto:dimao@conchali.cl">dimao@conchali.cl</a>
              {' · '}
              <a className={LINK} href="mailto:zoonosis@conchali.cl">zoonosis@conchali.cl</a>
            </span>
          </p>
          <p className="flex items-start gap-2">
            <Phone className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
            <a className={LINK} href="tel:+56228286422">2 2828 6422</a>
          </p>
          <p className="flex items-start gap-2">
            <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
            <span>
              <strong className="text-[#1A2332] hc-text">Departamento prestador:</strong> Departamento de Zoonosis e Higiene Ambiental (DIMAO). Dirección: La Palmilla 3673, Conchalí.
            </span>
          </p>
        </div>
      </article>
    </section>
  </div>
);
