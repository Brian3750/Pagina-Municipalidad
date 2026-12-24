import React from 'react';
import {
  BookOpen,
  ChevronDown,
  Download,
  ExternalLink,
  FileText,
  Info,
  PlayCircle,
  ShieldCheck,
  Target,
  TriangleAlert,
} from 'lucide-react';
import portadaImage from '../assets/images/karin-portada.jpg';
import atencionImage from '../assets/images/karin-atencion.jpg';
import { ColorStrip } from './ColorStrip';

const COMPLAINT_FORM_PDF = new URL(
  '../assets/documents/ley-karin/modelo-de-acta-de-denuncia.pdf',
  import.meta.url,
).href;

const YOUTUBE_VIDEO = 'https://www.youtube.com/embed/x_UrIwYk6do';
const YOUTUBE_VIDEO_LINK = 'https://youtu.be/x_UrIwYk6do?si=rOhdwvZ-8vRo_BPO';
const INSTAGRAM_POST = 'https://www.instagram.com/p/C-GHX5AskhP/';

const SECTIONS = [
  { id: 'lk-que-es', label: '¿Qué es la Ley Karin?' },
  { id: 'lk-conductas', label: 'Conductas' },
  { id: 'lk-videos', label: 'Videos informativos' },
  { id: 'lk-acta', label: 'Modelo de acta de denuncia' },
];

const CONDUCTAS = [
  {
    title: 'Acoso Sexual',
    paragraphs: [
      'Conducta indebida realizada por una persona al hacer requerimientos de carácter sexual no consentidos por la otra persona. Esto incluye insinuaciones sexuales, solicitudes de favores sexuales o conductas verbales de la misma índole. También puede implicar acercamientos físicos no deseados tales como caricias, abrazos, besos o intentos de realizarlos.',
      'Ejemplos incluyen comentarios sexuales inapropiados, ofrecer recompensas por favores, envío de contenido sexual explícito, entre otros. También incluye comentarios sobre el físico de una mujer o de personas de las diversidades.',
    ],
  },
  {
    title: 'Violencia por terceros',
    paragraphs: [
      'Conductas que afecten a trabajadores y trabajadoras durante la prestación de servicios, por parte de clientes, proveedores, usuarios, visitas, entre otros. Esto puede incluir gritos, amenazas, palabras ofensivas, golpes y otros actos de violencia física o verbal.',
    ],
  },
  {
    title: 'Conducta anticívica',
    paragraphs: [
      'Incluye comportamientos groseros o descorteses que, aunque no tengan la intención de dañar, no respetan los estándares de respeto mutuo. Estos comportamientos suelen surgir por descuido de las normas sociales. Estas conductas pueden perpetuarse y generar hostilidad o violencia en el trabajo.',
    ],
  },
  {
    title: 'Sexismo',
    paragraphs: [
      'Cualquier expresión, ya sea acto, palabra, imagen o gesto, basada en la idea de que algunas personas son inferiores por razón de su sexo o género, tales como comentarios denigrantes hacia mujeres o diversidades de género, humor y chistes discriminatorios, además de ninguneo o comentarios sobre el físico de una mujer o de personas de las diversidades.',
    ],
  },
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

export const LeyKarinInfoView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-12">
    {/* Portada */}
    <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Ley Karin">
      <img
        src={portadaImage}
        alt="Una funcionaria municipal entrega información a una vecina frente al lienzo de Ley Karin, delante de la Municipalidad de Conchalí"
        className="w-full h-[400px] sm:h-[540px] object-cover object-[center_30%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a003d]/95 via-[#4b0069]/55 to-transparent" aria-hidden="true" />
      <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
      <div className="absolute inset-x-0 bottom-[14px] p-5 sm:p-8 text-white">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/80 mb-2">Integridad y Probidad · Ley N° 21.643</p>
        <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-3">Canal Reservado de Denuncia Ley Karin</h2>
        <p className="flex items-start gap-2 text-sm sm:text-base text-white/90 mb-5">
          <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          Prevención, investigación y sanción del acoso laboral, sexual y violencia en el trabajo
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={COMPLAINT_FORM_PDF}
            download="modelo-de-acta-de-denuncia.pdf"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#72019c] hover:bg-[#F4F6F9]"
          >
            <Download className="w-4 h-4" aria-hidden="true" /> Descargar modelo de acta
          </a>
          <button
            type="button"
            onClick={() => goTo('lk-conductas')}
            className="inline-flex items-center gap-2 rounded-lg border border-white/80 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/15 cursor-pointer"
          >
            <TriangleAlert className="w-4 h-4" aria-hidden="true" /> Ver conductas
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

    {/* Confidencialidad */}
    <section className="rounded-2xl border-l-4 border-[#72019c] bg-[#F4F6F9] hc-surface p-5 sm:p-6 flex items-start gap-3 text-[15px] text-[#1A2332] hc-text leading-relaxed">
      <ShieldCheck className="w-6 h-6 shrink-0 text-[#72019c]" aria-hidden="true" />
      <p>
        <strong>Garantía de confidencialidad:</strong> Todas las presentaciones recibidas en este canal son derivadas directamente al Comité de Integridad y Contraloría Municipal, resguardando la identidad de la persona denunciante y activando medidas de protección inmediatas.
      </p>
    </section>

    {/* Qué es */}
    <section aria-labelledby="lk-que-es" className="scroll-mt-24">
      <SectionTitle icon={Info} id="lk-que-es">¿Qué es la Ley Karin?</SectionTitle>
      <article className={`${CARD} overflow-hidden grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]`}>
        <div className="p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <p className={BODY}>
            La Ley N° 21.643 modifica el Código del Trabajo en materia de prevención, investigación y sanción del acoso laboral, sexual y violencia en el trabajo.
          </p>
          <p className={BODY}>
            Establece diversas disposiciones que modifican e incorporan definiciones legales, añade medidas de prevención y resguardo en la materia y perfecciona los procedimientos de investigación, implementando y adecuando la normativa nacional a los parámetros establecidos en el recientemente ratificado Convenio N° 190, sobre la Violencia y el Acoso, de la Organización Internacional del Trabajo (OIT).
          </p>
        </div>
        <figure className="relative min-h-[360px]">
          <img
            src={atencionImage}
            alt="Una funcionaria municipal entrega material informativo de la Ley Karin a una vecina en el mesón de atención"
            className="absolute inset-0 h-full w-full object-cover object-[35%_center]"
            loading="lazy"
          />
        </figure>
      </article>

      <article className={`${CARD} p-6 sm:p-8 mt-5 flex items-start gap-4`}>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F3E5F9] text-[#72019c]">
          <Target className="w-5 h-5" aria-hidden="true" />
        </span>
        <div>
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mb-2">Objetivo</h3>
          <p className={BODY}>
            El objetivo de este protocolo es fortalecer entornos laborales seguros y libres de violencia, potenciando el buen trato y previniendo situaciones de acoso sexual, laboral y de agresiones en el trabajo.
          </p>
        </div>
      </article>
    </section>

    {/* Conductas */}
    <section aria-labelledby="lk-conductas" className="scroll-mt-24">
      <SectionTitle icon={BookOpen} id="lk-conductas">Conductas que pueden generar acoso o violencia en el trabajo</SectionTitle>
      <div className="space-y-4">
        {CONDUCTAS.map((c) => (
          <details key={c.title} className={`group ${CARD} overflow-hidden`}>
            <summary className="list-none cursor-pointer p-5 sm:p-6 flex items-center justify-between gap-3 font-display font-bold text-lg text-[#72019c] hc-text">
              {c.title}
              <ChevronDown className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <div className="px-5 sm:px-6 pb-6 space-y-3">
              {c.paragraphs.map((t) => <p key={t} className={BODY}>{t}</p>)}
            </div>
          </details>
        ))}
      </div>
    </section>

    {/* Videos */}
    <section aria-labelledby="lk-videos" className="scroll-mt-24">
      <SectionTitle icon={PlayCircle} id="lk-videos">Videos informativos</SectionTitle>
      <p className={`${BODY} mb-5`}>Revisa el contenido relacionado con la Ley Karin.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <article className={`${CARD} p-5 space-y-3`}>
          <h3 className="font-semibold text-[#1A2332] hc-text">Instagram</h3>
          <div className="aspect-[4/5] overflow-hidden rounded-lg border border-[#DDE3EA]">
            <iframe
              src={`${INSTAGRAM_POST}embed/`}
              title="Video de Instagram sobre la Ley Karin"
              loading="lazy"
              allowFullScreen
              className="h-full w-full"
            />
          </div>
          <a
            href={INSTAGRAM_POST}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#72019c] hover:underline"
          >
            Ver publicación en Instagram
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </article>

        <article className={`${CARD} p-5 space-y-3`}>
          <h3 className="font-semibold text-[#1A2332] hc-text">YouTube</h3>
          <div className="aspect-[4/5] overflow-hidden rounded-lg border border-[#DDE3EA]">
            <iframe
              src={YOUTUBE_VIDEO}
              title="Video del alcalde sobre la Ley Karin"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="h-full w-full"
            />
          </div>
          <a
            href={YOUTUBE_VIDEO_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#72019c] hover:underline"
          >
            Ver video en YouTube
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </article>
      </div>
    </section>

    {/* Acta */}
    <section aria-labelledby="lk-acta" className="scroll-mt-24">
      <SectionTitle icon={FileText} id="lk-acta">Modelo de acta de denuncia</SectionTitle>
      <article className={`${CARD} p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
        <p className={BODY}>Descarga el PDF para completarlo y presentarlo junto con la denuncia.</p>
        <a
          href={COMPLAINT_FORM_PDF}
          download="modelo-de-acta-de-denuncia.pdf"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#72019c] px-4 py-2.5 font-semibold text-white hc-btn-primary"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          Descargar PDF
        </a>
      </article>
    </section>
  </div>
);
