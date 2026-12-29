import React from 'react';
import {
  AlertCircle,
  CalendarDays,
  Clock,
  Download,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Users,
  Vote,
} from 'lucide-react';
import portadaImage from '../assets/images/elecciones-cosoc-portada.png';
import votacionImage from '../assets/images/elecciones-cosoc-votacion.png';
import { ColorStrip } from './ColorStrip';

const ESTAMENTOS_PRIMER_PROCESO = [
  { estamento: 'Estamento Organizaciones Territoriales', horario: '09:00 hrs.' },
  { estamento: 'Estamento Organizaciones Funcionales', horario: '11:00 hrs.' },
  { estamento: 'Estamento Organizaciones de Interés Público de la comuna', horario: '13:00 hrs.' },
  { estamento: 'Estamento Asociaciones Gremiales de la comuna', horario: '15:30 hrs.' },
  { estamento: 'Estamento Organizaciones Sindicales de la comuna', horario: '16:00 hrs.' },
  {
    estamento: 'Estamento Entidades Relevantes para el Desarrollo Económico, Social y Cultural de la comuna',
    horario: '16:30 hrs.',
  },
];

const PROCESOS_ADICIONALES = [
  {
    proceso: 'Segundo Proceso',
    fecha: 'Martes 26 de enero de 2027',
    horarios: [
      { estamento: 'Estamento Organizaciones Territoriales', horario: '10:00 hrs.' },
      { estamento: 'Estamento Organizaciones Funcionales', horario: '12:00 hrs.' },
    ],
  },
  {
    proceso: 'Tercer Proceso',
    fecha: 'Sábado 30 de enero de 2027',
    horarios: [
      { estamento: 'Estamento Organizaciones Territoriales', horario: '09:00 hrs.' },
      { estamento: 'Estamento Organizaciones Funcionales', horario: '11:00 hrs.' },
    ],
  },
];

const DOCUMENTOS_COSOC = [
  {
    title: 'Padrón de Organizaciones Territoriales al 23-12-2026',
    category: 'Padrón Electoral',
    description: 'Nómina oficial de organizaciones comunitarias territoriales habilitadas.',
    url: '/documents/cosoc/PADRON-ORGANIZACIONES-TERRITORIALES-AL-23-12-2026.pdf',
    fileName: 'PADRON-ORGANIZACIONES-TERRITORIALES-AL-23-12-2026.pdf',
  },
  {
    title: 'Padrón de Organizaciones Funcionales al 23-12-2026',
    category: 'Padrón Electoral',
    description: 'Nómina oficial de organizaciones comunitarias funcionales habilitadas.',
    url: '/documents/cosoc/PADRON-ORGANIZACIONES-FUNCIONALES-AL-23-12-2026.pdf',
    fileName: 'PADRON-ORGANIZACIONES-FUNCIONALES-AL-23-12-2026.pdf',
  },
  {
    title: 'Padrón de Organizaciones de Interés Público',
    category: 'Padrón Electoral',
    description: 'Nómina oficial de organizaciones de interés público de la comuna de Conchalí.',
    url: '/documents/cosoc/PADRON-DE-ORGANIZACIONES-DE-INTERES-PUBLICO.pdf',
    fileName: 'PADRON-DE-ORGANIZACIONES-DE-INTERES-PUBLICO.pdf',
  },
  {
    title: 'Decreto Exento N° 1717 — Convocatoria a Elecciones',
    category: 'Normativa',
    description: 'Decreto exento del 22 de diciembre de 2026 que convoca a elecciones del COSOC, período 2027 – 2031.',
    url: '/documents/cosoc/Decreto-Exento-1717-22-12-2026.pdf',
    fileName: 'Decreto-Exento-1717-22-12-2026.pdf',
  },
  {
    title: 'Decreto N° 1254 — Reglamento COSOC',
    category: 'Reglamento',
    description: 'Texto del Reglamento del Consejo Comunal de Organizaciones de la Sociedad Civil.',
    url: '/documents/cosoc/Decreto-1254-Reglamento.pdf',
    fileName: 'Decreto-1254-Reglamento.pdf',
  },
  {
    title: 'Decreto Exento N° 1135 — Modificación Reglamento',
    category: 'Normativa',
    description: 'Decreto exento que aprueba modificación al Reglamento del COSOC.',
    url: '/documents/cosoc/Decreto-Exento-1135-Modificacion-Reglamento-2.pdf',
    fileName: 'Decreto-Exento-1135-Modificacion-Reglamento-2.pdf',
  },
  {
    title: 'Decreto Exento N° 2081 — Modificación Reglamento',
    category: 'Normativa',
    description: 'Decreto exento con actualización y modificación al Reglamento del COSOC.',
    url: '/documents/cosoc/Decreto-Exento-2081-Modificacion-Reglamento.pdf',
    fileName: 'Decreto-Exento-2081-Modificacion-Reglamento.pdf',
  },
];

function goTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export const EleccionesCosocView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-10">
    {/* Portada */}
    <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Elecciones COSOC 2027 – 2031">
      <img
        src={portadaImage}
        alt="Elecciones COSOC Conchalí 2027 – 2031 frente a la Municipalidad de Conchalí"
        className="w-full h-[380px] sm:h-[460px] object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a003d]/95 via-[#4b0069]/55 to-transparent" aria-hidden="true" />
      <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
      <div className="absolute inset-x-0 bottom-[14px] p-5 sm:p-8 text-white">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/85 mb-2">
          Convoca a Elecciones · Período 2027 – 2031
        </p>
        <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-3 max-w-4xl">
          Consejo Comunal de Organizaciones de la Sociedad Civil (COSOC)
        </h2>
        <p className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-white/90 mb-5">
          <span className="inline-flex items-center gap-2">
            <CalendarDays className="w-4 h-4" aria-hidden="true" /> Sábado 23 de enero de 2027
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin className="w-4 h-4" aria-hidden="true" /> Salón Cañadilla · Edificio Consistorial (Av. Independencia 3499)
          </span>
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => goTo('cosoc-horarios')}
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#72019c] hover:bg-[#F4F6F9] cursor-pointer"
          >
            <Clock className="w-4 h-4" aria-hidden="true" /> Horarios por estamento
          </button>
          <button
            type="button"
            onClick={() => goTo('cosoc-documentos')}
            className="inline-flex items-center gap-2 rounded-lg border border-white/80 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/15 cursor-pointer"
          >
            <FileText className="w-4 h-4" aria-hidden="true" /> Padrones y reglamentos (PDF)
          </button>
        </div>
      </div>
    </section>

    {/* Convocatoria Oficial */}
    <section className="rounded-2xl border border-[#DDE3EA] hc-card bg-white shadow-sm overflow-hidden">
      <header className="bg-[#72019c] text-white px-6 py-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Vote className="w-6 h-6 shrink-0" aria-hidden="true" />
          <div>
            <p className="text-xs uppercase tracking-wider opacity-85">Ilustre Municipalidad de Conchalí</p>
            <h3 className="font-display font-bold text-xl">Convocatoria a Elecciones COSOC 2027 – 2031</h3>
          </div>
        </div>
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#E6F4EA] text-[#1E7B34]">
          Proceso Electoral 2027 – 2031
        </span>
      </header>

      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        <div className="lg:col-span-7 space-y-5 text-[15px] sm:text-base text-[#1A2332] hc-text leading-relaxed">
          <p>
            Se convoca a las <strong>Organizaciones Comunitarias de Carácter Territorial</strong>, a las{' '}
            <strong>Organizaciones Comunitarias de Carácter Funcional</strong>, a las{' '}
            <strong>Organizaciones de Interés Público de la Comuna de Conchalí</strong>, a las{' '}
            <strong>Asociaciones Gremiales de la comuna</strong>, a{' '}
            <strong>Organizaciones Sindicales de la comuna</strong>, y a las{' '}
            <strong>Entidades Relevantes para el Desarrollo Económico, Social y Cultural de la comuna</strong>{' '}
            aprobadas por el Concejo Municipal, que estén vigentes, a participar del proceso para la elección de los
            consejeros que integrarán el Consejo Comunal de Organizaciones de la Sociedad Civil de la Comuna de Conchalí
            período <strong>2027 – 2031</strong>.
          </p>

          <div className="rounded-xl bg-[#F4F6F9] hc-card border border-[#DDE3EA] p-4 sm:p-5 flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#72019c] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-[15px] text-[#1A2332] hc-text">
              <strong>FÍJESE</strong> como fecha de las elecciones para las organizaciones convocadas, el día{' '}
              <strong>23 de enero de 2027</strong>, en el <strong>Salón Cañadilla del Edificio Consistorial</strong>{' '}
              ubicado en <strong>Avenida Independencia 3499</strong>.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <img
            src={votacionImage}
            alt="Acreditación y participación de vecinas y vecinos en la elección del COSOC de Conchalí"
            className="w-full aspect-[16/10] lg:aspect-[4/3] object-cover rounded-xl border border-[#DDE3EA] shadow-sm"
          />
        </div>
      </div>
    </section>

    {/* Horarios Primer Proceso */}
    <section id="cosoc-horarios" className="scroll-mt-24 space-y-6">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#72019c] text-white">
          <Clock className="w-5 h-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-display font-bold text-2xl text-[#72019c] hc-text">
            Horarios de Elección · 23 de enero de 2027
          </h2>
          <p className="text-sm text-[#4A5568] hc-muted">
            Salón Cañadilla del Edificio Consistorial, Av. Independencia 3499
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {ESTAMENTOS_PRIMER_PROCESO.map((item) => (
          <article
            key={item.estamento}
            className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 flex flex-col justify-between hover:border-[#72019c] transition-colors"
          >
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-lg bg-[#F2ECF6] text-[#72019c] shrink-0">
                <Users className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-base text-[#1A2332] hc-text leading-snug">
                {item.estamento}
              </h3>
            </div>
            <div className="mt-4 pt-3 border-t border-[#DDE3EA] flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#4A5568] hc-muted">
                Horario
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F5EC] px-3 py-1 text-sm font-bold text-[#195F31]">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                {item.horario}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>

    {/* Segundo y Tercer Proceso */}
    <section className="rounded-2xl border border-[#DDE3EA] hc-card bg-[#F4F6F9] p-6 sm:p-8 space-y-6">
      <div className="space-y-3">
        <h2 className="font-display font-bold text-xl sm:text-2xl text-[#72019c] hc-text">
          Segundo y Tercer Proceso de Elecciones
        </h2>
        <p className="text-[15px] text-[#1A2332] hc-text leading-relaxed">
          Si no concurre el quorum previsto en el <strong>artículo 19 del Reglamento del Consejo Comunal de
          Organizaciones de la Sociedad Civil de la Comuna de Conchalí</strong>, esto es, el{' '}
          <strong>50% de organizaciones habilitadas para votar según padrón</strong>, con el solo mérito de la
          certificación del Secretario Municipal de dicha circunstancia, entiéndase convocado el segundo y tercer
          proceso de elecciones para los estamentos de <strong>Organizaciones Territoriales y Funcionales</strong>,
          según corresponda, en las siguientes fechas y horarios:
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {PROCESOS_ADICIONALES.map((proc) => (
          <article
            key={proc.proceso}
            className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-6 space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">{proc.proceso}</h3>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2ECF6] px-3 py-1 text-xs font-bold text-[#72019c]">
                <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
                {proc.fecha}
              </span>
            </div>
            <ul className="space-y-2.5">
              {proc.horarios.map((h) => (
                <li
                  key={h.estamento}
                  className="flex items-center justify-between gap-3 rounded-lg bg-[#F4F6F9] px-4 py-3 text-sm"
                >
                  <span className="font-medium text-[#1A2332] hc-text">{h.estamento}</span>
                  <span className="font-bold text-[#237A3B] shrink-0">{h.horario}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>

    {/* Observaciones al Padrón */}
    <section
      aria-label="Observaciones al padrón"
      className="rounded-2xl border-2 border-[#72019c]/30 bg-[#F2ECF6]/60 hc-card p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-4"
    >
      <div className="p-3 rounded-xl bg-[#72019c] text-white shrink-0">
        <AlertCircle className="w-6 h-6" aria-hidden="true" />
      </div>
      <div className="space-y-2">
        <h2 className="font-display font-bold text-xl text-[#72019c] hc-text">
          Observaciones al Padrón Electoral
        </h2>
        <p className="text-[15px] text-[#1A2332] hc-text leading-relaxed">
          El padrón de los estamentos publicados puede ser observado hasta el{' '}
          <strong>30 de diciembre de 2026</strong>, mediante carta ingresada por{' '}
          <strong>Oficina de Partes, Información y Reclamos (OPIR)</strong> (Av. Independencia 3499, lunes a viernes
          de 08:30 a 14:00 hrs.) o al correo electrónico{' '}
          <a
            href="mailto:opir@conchali.cl"
            className="inline-flex items-center gap-1 font-bold text-[#72019c] underline hover:text-[#237A3B]"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            opir@conchali.cl
          </a>
          .
        </p>
      </div>
    </section>

    {/* Documentos y Padrones Descargables */}
    <section id="cosoc-documentos" className="scroll-mt-24 space-y-6">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#237A3B] text-white">
          <FileText className="w-5 h-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-display font-bold text-2xl text-[#72019c] hc-text">
            Padrones y Reglamentos Oficiales
          </h2>
          <p className="text-sm text-[#4A5568] hc-muted">
            Descarga o revisa en línea los padrones electorales y decretos reglamentarios del proceso.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {DOCUMENTOS_COSOC.map((doc) => (
          <article
            key={doc.fileName}
            className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 flex flex-col justify-between gap-4 hover:border-[#72019c] transition-colors"
          >
            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-lg bg-[#F2ECF6] text-[#72019c] shrink-0">
                <FileText className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <span className="inline-block text-xs font-semibold text-[#237A3B] mb-1">
                  {doc.category}
                </span>
                <h3 className="font-display font-bold text-base text-[#72019c] hc-text leading-snug">
                  {doc.title}
                </h3>
                <p className="text-sm text-[#4A5568] hc-muted mt-1 leading-relaxed">
                  {doc.description}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-[#DDE3EA]">
              <a
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#72019c] px-4 py-2 text-sm font-semibold text-white hover:bg-[#5A0179] transition-colors hc-btn-primary"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                Ver PDF
              </a>
              <a
                href={doc.url}
                download={doc.fileName}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDE3EA] px-4 py-2 text-sm font-semibold text-[#1A2332] hc-text hover:border-[#72019c] hover:text-[#72019c] transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                Descargar
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  </div>
);
