import React from 'react';
import {
  Check,
  Clock,
  ExternalLink,
  Heart,
  Info,
  Landmark,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Users,
} from 'lucide-react';
import portadaImage from '../assets/images/adulto-mayor-portada.jpg';
import talleresImage from '../assets/images/adulto-mayor-talleres.jpg';
import busImage from '../assets/images/adulto-mayor-bus.jpg';
import { ColorStrip } from './ColorStrip';

const TEAM = [
  {
    name: 'Egor Jara Acuña',
    role: 'Coordinador Adulto Mayor, Turismo y Programa Vínculos',
    phones: ['+56 2 2828 6100'],
    emails: ['egor.jara@conchali.cl', 'turismo@conchali.cl'],
    address: 'Los Minerales 3478 (Casa del Adulto Mayor)',
  },
  {
    name: 'Pía Rojas Mesa',
    role: 'Apoyo Técnico Turismo y Adulto Mayor',
    phones: ['+56 2 2828 6557'],
    emails: ['pia.rojas@conchali.cl'],
    address: 'Los Minerales 3478 (Casa del Adulto Mayor)',
  },
  {
    name: 'Carla Pinto',
    role: 'Programa Vulneración de Derechos de Adulto Mayor',
    phones: ['+56 2 2828 6553'],
    emails: ['cpinto@conchali.cl'],
    address: 'Sagitario N° 1655 (Edificio DIDECO – Depto. Social)',
  },
];

const PROGRAMS = [
  'Red multidisciplinaria para adulto mayor',
  'Talleres',
  'Turismo Municipal',
  'Coordinación Bus Municipal',
  'Charlas',
  'Coordinación convenio SERNATUR',
  'Programa Vínculos',
  'Programa Más Adulto Mayor Autovalente',
  'Otras actividades',
];

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Los+Minerales+3478,+Conchal%C3%AD,+Chile';

const SECTIONS = [
  { id: 'am-que-es', label: '¿Qué es Adulto Mayor?' },
  { id: 'am-programas', label: 'Programas y servicios' },
  { id: 'am-pgu', label: 'PGU' },
  { id: 'am-equipo', label: 'Equipo de trabajo' },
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

export const AdultoMayorView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-12">
    {/* Portada */}
    <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Adulto Mayor">
      <img
        src={portadaImage}
        alt="Dos personas mayores frente al edificio de la Municipalidad de Conchalí"
        className="w-full h-[360px] sm:h-[460px] object-cover object-[center_62%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a003d]/95 via-[#4b0069]/55 to-transparent" aria-hidden="true" />
      <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
      <div className="absolute inset-x-0 bottom-[14px] p-5 sm:p-8 text-white">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/80 mb-2">Dirección de Desarrollo Comunitario · DIDECO</p>
        <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-3">Adulto Mayor</h2>
        <p className="flex items-start gap-2 text-sm sm:text-base text-white/90 mb-5">
          <MapPin className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          Casa del Adulto Mayor, Los Minerales 3478, Conchalí · Lunes a viernes, 08:30 a 14:00 horas
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="tel:+56228286100" className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#72019c] hover:bg-[#F4F6F9]">
            <Phone className="w-4 h-4" aria-hidden="true" /> Llamar +56 2 2828 6100
          </a>
          <a href="mailto:egor.jara@conchali.cl" className="inline-flex items-center gap-2 rounded-lg border border-white/70 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/15">
            <Mail className="w-4 h-4" aria-hidden="true" /> Escribir al equipo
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

    {/* Información de atención */}
    <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <Phone className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Contacto</h3>
        </div>
        <p className={`${BODY} mb-3`}>Consulta por teléfono o correo de lunes a viernes, entre las 08:30 y las 14:00 horas.</p>
        <a href="tel:+56228286100" className={`${LINK} block`}>+56 2 2828 6100</a>
        <a href="mailto:egor.jara@conchali.cl" className={`${LINK} block break-all mt-1`}>egor.jara@conchali.cl</a>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <Clock className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Horarios de atención</h3>
        </div>
        <dl className={`${BODY} space-y-2`}>
          <div>
            <dt className="font-semibold text-[#1A2332] hc-text">Público en general</dt>
            <dd>Lunes a viernes, de 08:30 a 14:00 horas.</dd>
          </div>
        </dl>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <MapPin className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Dónde atendemos</h3>
        </div>
        <ul className={`${BODY} space-y-2`}>
          <li><strong className="text-[#1A2332] hc-text">Casa del Adulto Mayor:</strong> Los Minerales 3478.</li>
          <li><strong className="text-[#1A2332] hc-text">Edificio DIDECO (Depto. Social):</strong> Sagitario N° 1655.</li>
        </ul>
      </article>
    </section>

    {/* Qué es */}
    <section aria-labelledby="am-que-es" className="scroll-mt-24">
      <SectionTitle icon={Info} id="am-que-es">¿Qué es Adulto Mayor?</SectionTitle>
      <article className={`${CARD} overflow-hidden grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]`}>
        <div className="p-6 sm:p-8">
          <p className={BODY}>
            Adulto Mayor es un área municipal dependiente de la Dirección de Desarrollo Comunitario, que trabaja con un equipo técnico profesional orientado a implementar programas y servicios dirigidos a las personas mayores, para dar respuesta a sus necesidades de manera oportuna y eficaz.
          </p>
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mt-6 mb-3">Objetivo</h3>
          <p className={BODY}>
            Promover el envejecimiento activo y el desarrollo de servicios y programas para las personas mayores, fortaleciendo la participación, el autocuidado y la autonomía de quienes residen en la comuna de Conchalí, desde una perspectiva integral y sustentable en el tiempo.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2">
          <figure className="relative min-h-[190px]">
            <img
              src={talleresImage}
              alt="Monitora dirigiendo un taller de actividad física con pelotas para un grupo de personas mayores sentadas en círculo"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-8 text-sm font-semibold text-white">
              Talleres y actividades
            </figcaption>
          </figure>
          <figure className="relative min-h-[190px]">
            <img
              src={busImage}
              alt="Personas mayores subiendo al bus municipal para una salida de turismo, acompañadas por una funcionaria"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-8 text-sm font-semibold text-white">
              Turismo y Bus Municipal
            </figcaption>
          </figure>
        </div>
      </article>
    </section>

    {/* Programas */}
    <section aria-labelledby="am-programas" className="scroll-mt-24">
      <SectionTitle icon={Heart} id="am-programas">Programas y servicios</SectionTitle>
      <article className={`${CARD} p-6 sm:p-8`}>
        <ul className={`${BODY} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3`}>
          {PROGRAMS.map((program) => (
            <li key={program} className="flex items-start gap-2">
              <Check className="w-4 h-4 mt-1 shrink-0 text-[#1E7B34]" aria-hidden="true" />
              <span>{program}</span>
            </li>
          ))}
        </ul>
      </article>
    </section>

    {/* PGU */}
    <section aria-labelledby="am-pgu" className="scroll-mt-24">
      <SectionTitle icon={Landmark} id="am-pgu">Pensión Garantizada Universal (PGU)</SectionTitle>
      <article className={`${CARD} p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4`}>
        <p className={BODY}>Consulta en ChileAtiende la información oficial sobre la Pensión Garantizada Universal.</p>
        <a
          href="https://www.chileatiende.gob.cl/fichas/102077"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#72019c] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5a017c]"
        >
          Ver información de la PGU
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </article>
    </section>

    {/* Equipo */}
    <section aria-labelledby="am-equipo" className="scroll-mt-24">
      <SectionTitle icon={Users} id="am-equipo">Equipo de trabajo</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {TEAM.map((m) => (
          <article key={m.name} className={`${CARD} p-6 text-center flex flex-col`}>
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#72019c] to-[#9b3cc4] text-2xl font-bold text-white" aria-hidden="true">
              {m.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
            </div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#72019c] hc-text">{m.role}</p>
            <h3 className="font-display font-bold text-lg text-[#1A2332] hc-text mt-1 mb-4">{m.name}</h3>
            <div className="space-y-2 text-sm">
              {m.phones.map((phone) => (
                <a key={phone} href={`tel:${phone.replace(/[^\d+]/g, '')}`} className={`${LINK} flex items-center justify-center gap-2`}>
                  <Phone className="w-4 h-4" aria-hidden="true" /> {phone}
                </a>
              ))}
              {m.emails.map((email) => (
                <a key={email} href={`mailto:${email}`} className={`${LINK} flex items-center justify-center gap-2 break-all`}>
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" /> {email}
                </a>
              ))}
            </div>
            <p className={`${BODY} mt-auto pt-4 flex items-start justify-center gap-2 text-sm`}>
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#72019c]" aria-hidden="true" />
              {m.address}
            </p>
          </article>
        ))}
      </div>
    </section>
  </div>
);
