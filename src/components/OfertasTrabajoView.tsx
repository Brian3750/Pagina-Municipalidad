import React from 'react';
import {
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Car,
  FileText,
  GraduationCap,
  Info,
  ListChecks,
  School,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react';
import portadaImage from '../assets/images/ofertas-portada.jpg';
import atencionImage from '../assets/images/ofertas-atencion.jpg';
import { ColorStrip } from './ColorStrip';

const jobSheets = [
  {
    label: 'Educación Básica Completa',
    icon: BookOpen,
    url: 'https://docs.google.com/spreadsheets/d/1cvHIxw2puXJP6k0PWuP_yQ1SvcwLAZKlGLpY3qYyBM4/edit?gid=0#gid=0',
  },
  {
    label: 'Educación Media Completa',
    icon: School,
    url: 'https://docs.google.com/spreadsheets/d/1U1oQ2WsONk41tHqsSquEAjeSM1VBYo-UYpFsLs7greo/edit?gid=0#gid=0',
  },
  {
    label: 'Técnico Educación Media',
    icon: Wrench,
    url: 'https://docs.google.com/spreadsheets/d/1tZSuH89X2t3ENVCgBKpUFUMbRSnmCb72awiDpi9POIk/edit?gid=0#gid=0',
  },
  {
    label: 'Licencia de Conducir',
    icon: Car,
    url: 'https://docs.google.com/spreadsheets/d/1DejbSO1ar4icNRYcR8sfIYS9WmjbOJ5SUiiTljtHQp8/edit?gid=0#gid=0',
  },
  {
    label: 'Técnico Nivel Superior',
    icon: GraduationCap,
    url: 'https://docs.google.com/spreadsheets/d/1n6nzFdnyXgEfEanSAHPUNl6zPp-vY0Duw0homKmDpMs/edit?gid=0#gid=0',
  },
  {
    label: 'Profesional',
    icon: BriefcaseBusiness,
    url: 'https://docs.google.com/spreadsheets/d/1Tz0XfRH8LCz_wZAlwXBy-FP54kLe-z_VNtY6QwjkEPk/edit?gid=0#gid=0',
  },
];

const SECTIONS = [
  { id: 'ot-que-es', label: 'Oportunidades laborales' },
  { id: 'ot-perfiles', label: 'Ofertas por perfil' },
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

export const OfertasTrabajoView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-12">
    {/* Portada */}
    <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Ofertas de Trabajo">
      <img
        src={portadaImage}
        alt="Una funcionaria de la OMIL orienta a una vecina frente al lienzo de Ofertas de Trabajo, delante de la Municipalidad de Conchalí"
        className="w-full h-[400px] sm:h-[540px] object-cover object-[center_25%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a003d]/95 via-[#4b0069]/55 to-transparent" aria-hidden="true" />
      <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
      <div className="absolute inset-x-0 bottom-[14px] p-5 sm:p-8 text-white">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/80 mb-2">Servicios Sociales · Laboral · OMIL Conchalí</p>
        <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-3">Ofertas de Trabajo</h2>
        <p className="flex items-start gap-2 text-sm sm:text-base text-white/90 mb-5">
          <BriefcaseBusiness className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          Tu futuro laboral importa · Empleo · Presencial y en línea · Gratis
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => goTo('ot-perfiles')}
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#72019c] hover:bg-[#F4F6F9] cursor-pointer"
          >
            <ListChecks className="w-4 h-4" aria-hidden="true" /> Ver ofertas por perfil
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
          <Users className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Convocatorias abiertas</h3>
        </div>
        <p className={BODY}>Dirigidas a cualquier persona que cumpla con las condiciones establecidas en cada cargo.</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <FileText className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Información clara</h3>
        </div>
        <p className={BODY}>Cada vacante indica los requisitos, competencias y documentos necesarios para postular.</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <ShieldCheck className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Empleos formales</h3>
        </div>
        <p className={BODY}>Se facilita el acceso a empleos formales y transparentes para la comunidad.</p>
      </article>
    </section>

    {/* Qué es */}
    <section aria-labelledby="ot-que-es" className="scroll-mt-24">
      <SectionTitle icon={Info} id="ot-que-es">Descubre oportunidades laborales</SectionTitle>
      <article className={`${CARD} overflow-hidden grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]`}>
        <div className="p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <p className="font-display font-bold text-lg text-[#72019c] hc-text">
            Descubre oportunidades laborales que se ajusten a tu perfil y da el siguiente paso en tu desarrollo profesional.
          </p>
          <p className={BODY}>
            Cada vacante disponible está diseñada para distintos perfiles, con información clara sobre los requisitos, competencias y documentos necesarios para postular.
          </p>
          <p className={BODY}>
            El objetivo de este espacio es acercar las oportunidades a nuestra comunidad, facilitando el acceso a empleos formales y transparentes. Todas las convocatorias son abiertas y están dirigidas a cualquier persona que cumpla con las condiciones establecidas en cada cargo.
          </p>
        </div>
        <figure className="relative min-h-[340px]">
          <img
            src={atencionImage}
            alt="Una funcionaria de la OMIL revisa un formulario con un usuario que busca trabajo"
            className="absolute inset-0 h-full w-full object-cover object-[45%_center]"
            loading="lazy"
          />
        </figure>
      </article>
    </section>

    {/* Ofertas por perfil */}
    <section aria-labelledby="ot-perfiles" className="scroll-mt-24">
      <SectionTitle icon={ListChecks} id="ot-perfiles">Ofertas laborales por perfil</SectionTitle>
      <p className={`${BODY} mb-6`}>
        Revisa las vacantes y sus requisitos según tu nivel de estudios o licencia.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {jobSheets.map((sheet) => (
          <a
            key={sheet.label}
            href={sheet.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${CARD} group flex items-center gap-4 p-5 hover:border-[#72019c] hover:shadow-md transition`}
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F3E5F9] text-[#72019c]">
              <sheet.icon className="w-6 h-6" aria-hidden="true" />
            </span>
            <span className="flex-1 font-display font-bold text-base text-[#1A2332] hc-text">{sheet.label}</span>
            <ArrowUpRight className="w-5 h-5 shrink-0 text-[#72019c] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  </div>
);
