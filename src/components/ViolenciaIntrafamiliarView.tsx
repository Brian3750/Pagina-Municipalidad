import React from 'react';
import {
  AlertTriangle,
  Clock,
  ExternalLink,
  HeartHandshake,
  Info,
  Lock,
  Mail,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import portadaImage from '../assets/images/vif-portada.jpg';
import atencionImage from '../assets/images/vif-atencion.jpg';
import { ColorStrip } from './ColorStrip';

const SERNAMEG_URL = 'https://www.sernameg.gob.cl/';
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Av.+Independencia+3891,+Conchal%C3%AD,+Chile';

const SUPPORT = [
  { title: 'Contención', text: 'Un espacio seguro para ser escuchada.' },
  { title: 'Orientación', text: 'Profesionales orientan el proceso de acuerdo con cada caso.' },
  { title: 'Derivación', text: 'Apoyo para abordar tu situación junto a otras instituciones.' },
];

const VIOLENCE_TYPES = ['Física', 'Psicológica', 'Verbal', 'Económica', 'Sexual'];

const SECTIONS = [
  { id: 'vif-acompanamiento', label: 'Orientación y acompañamiento' },
  { id: 'vif-contacto', label: 'Contacto' },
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

export const ViolenciaIntrafamiliarView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-12">
    {/* Portada */}
    <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Violencia Intrafamiliar">
      <img
        src={portadaImage}
        alt="Una profesional de la Municipalidad acompaña y consuela a una mujer frente al lienzo Violencia Intrafamiliar: no estás sola"
        className="w-full h-[400px] sm:h-[540px] object-cover object-[center_30%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a003d]/95 via-[#4b0069]/55 to-transparent" aria-hidden="true" />
      <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
      <div className="absolute inset-x-0 bottom-[14px] p-5 sm:p-8 text-white">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/80 mb-2">Área de la Mujer · Atención vigente durante todo el año</p>
        <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-3">Violencia Intrafamiliar</h2>
        <p className="flex items-start gap-2 text-sm sm:text-base text-white/90 mb-5">
          <HeartHandshake className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          No estás sola: te escuchamos, te orientamos y te acompañamos. La información es absolutamente confidencial.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="tel:227972124" className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#72019c] hover:bg-[#F4F6F9]">
            <Phone className="w-4 h-4" aria-hidden="true" /> Llamar 227 972 124
          </a>
          <button
            type="button"
            onClick={() => goTo('vif-acompanamiento')}
            className="inline-flex items-center gap-2 rounded-lg border border-white/70 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/15 cursor-pointer"
          >
            <Info className="w-4 h-4" aria-hidden="true" /> Cómo te acompañamos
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

    {/* Emergencia */}
    <section role="note" aria-label="Si estás en peligro" className="rounded-2xl border border-[#E6B8B8] bg-[#FDF2F2] p-5 sm:p-6 flex items-start gap-3">
      <AlertTriangle className="w-6 h-6 shrink-0 text-[#B42318]" aria-hidden="true" />
      <div>
        <h3 className="font-display font-bold text-lg text-[#7A1B12]">Si estás en peligro ahora, llama a Carabineros al 133</h3>
        <p className="text-[15px] text-[#7A1B12] leading-relaxed mt-1">
          Para orientación sobre violencia contra las mujeres, también puedes llamar al Fono 1455 de SernamEG.
        </p>
      </div>
    </section>

    {/* Resumen */}
    <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <Lock className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Confidencial</h3>
        </div>
        <p className={BODY}>La información entregada es absolutamente confidencial.</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <ShieldCheck className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Tú decides</h3>
        </div>
        <p className={BODY}>El camino de reparación lo define exclusivamente cada mujer; los servicios son opcionales y no obligatorios.</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <Clock className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Atención</h3>
        </div>
        <p className={BODY}>Lunes a viernes de 08:45 a 14:00 horas. Para orientaciones y urgencias, la atención se extiende hasta las 18:00 horas.</p>
      </article>
    </section>

    {/* Acompañamiento */}
    <section aria-labelledby="vif-acompanamiento" className="scroll-mt-24">
      <SectionTitle icon={HeartHandshake} id="vif-acompanamiento">Orientación y acompañamiento</SectionTitle>
      <article className={`${CARD} overflow-hidden grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]`}>
        <div className="p-6 sm:p-8 space-y-4">
          <p className={BODY}>
            Se ofrece a mujeres que viven o vivieron violencia física, psicológica, verbal, económica o sexual un espacio de contención, orientación y derivación para apoyar el abordaje de su situación. Profesionales realizan las atenciones necesarias y orientan el proceso de acuerdo con cada caso.
          </p>
          <p className={BODY}>
            Las mujeres pueden acercarse por iniciativa propia, ser derivadas desde distintas instituciones o tomar contacto telefónicamente como primer acercamiento.
          </p>
          <p className={BODY}>
            La información entregada es absolutamente confidencial. El camino de reparación lo define exclusivamente cada mujer; los servicios son opcionales y no obligatorios.
          </p>
          <ul className="flex flex-wrap gap-2 pt-1" aria-label="Tipos de violencia que se atienden">
            {VIOLENCE_TYPES.map((type) => (
              <li key={type} className="rounded-full bg-[#F3E5F9] px-3 py-1 text-sm font-semibold text-[#72019c]">{type}</li>
            ))}
          </ul>
        </div>
        <figure className="relative min-h-[320px]">
          <img
            src={atencionImage}
            alt="Una profesional conversa con una mujer en una sala de atención tranquila"
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
        </figure>
      </article>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5">
        {SUPPORT.map((item, i) => (
          <article key={item.title} className={`${CARD} p-6`}>
            <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#F3E5F9] text-lg font-bold text-[#72019c]">
              {i + 1}
            </span>
            <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mb-1">{item.title}</h3>
            <p className={BODY}>{item.text}</p>
          </article>
        ))}
      </div>
    </section>

    {/* Contacto */}
    <section aria-labelledby="vif-contacto" className="scroll-mt-24">
      <SectionTitle icon={Phone} id="vif-contacto">Contacto Área de la Mujer</SectionTitle>
      <article className={`${CARD} p-6 sm:p-8`}>
        <div className={`${BODY} space-y-3`}>
          <p className="flex items-start gap-2">
            <Phone className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
            <span>
              <strong className="text-[#1A2332] hc-text">Prevención en Violencia Contra las Mujeres (VCM):</strong>{' '}
              <a className={LINK} href="tel:227972124">227 972 124</a> (126)
            </span>
          </p>
          <p className="flex items-start gap-2">
            <Phone className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
            <span>
              <strong className="text-[#1A2332] hc-text">Encargada del Área y orientación en violencia de pareja:</strong>{' '}
              <a className={LINK} href="tel:228286281">228 286 281</a>
            </span>
          </p>
          <p className="flex items-start gap-2">
            <Mail className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
            <span><strong className="text-[#1A2332] hc-text">Correo:</strong> <a className={LINK} href="mailto:casadelamujer@conchali.cl">casadelamujer@conchali.cl</a></span>
          </p>
          <p className="flex items-start gap-2">
            <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
            <span><strong className="text-[#1A2332] hc-text">Dirección:</strong> Espacio Mujer, Av. Independencia 3891, Conchalí.</span>
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={SERNAMEG_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-[#72019c] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5a017c]">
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
