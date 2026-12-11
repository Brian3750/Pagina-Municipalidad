import React from 'react';
import { ChevronDown, Download, ExternalLink, FileText } from 'lucide-react';

const COMPLAINT_FORM_PDF = new URL(
  '../assets/documents/ley-karin/modelo-de-acta-de-denuncia.pdf',
  import.meta.url,
).href;

const YOUTUBE_VIDEO = 'https://www.youtube.com/embed/x_UrIwYk6do';
const YOUTUBE_VIDEO_LINK = 'https://youtu.be/x_UrIwYk6do?si=rOhdwvZ-8vRo_BPO';
const INSTAGRAM_POST = 'https://www.instagram.com/p/C-GHX5AskhP/';

const ACCORDION_CLASS =
  'group bg-white hc-card rounded-xl border border-[#DDE3EA] overflow-hidden';
const ACCORDION_SUMMARY_CLASS =
  'list-none cursor-pointer p-5 flex items-center justify-between gap-3 font-semibold text-[#72019c] hc-text';
const BODY_CLASS = 'px-5 pb-5 text-[15px] text-[#4A5568] hc-muted leading-relaxed';

export const LeyKarinInfoView: React.FC = () => (
  <div className="space-y-6">
    <section className="space-y-3">
      <details className={ACCORDION_CLASS}>
        <summary className={ACCORDION_SUMMARY_CLASS}>
          Ley Karin
          <ChevronDown
            className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <div className={`${BODY_CLASS} space-y-3`}>
          <p>
            La Ley N° 21.643 modifica el Código del Trabajo en materia de prevención,
            investigación y sanción del acoso laboral, sexual y violencia en el trabajo.
          </p>
          <p>
            Establece diversas disposiciones que modifican e incorporan definiciones legales,
            añade medidas de prevención y resguardo en la materia y perfecciona los
            procedimientos de investigación, implementando y adecuando la normativa nacional
            a los parámetros establecidos en el recientemente ratificado Convenio N° 190,
            sobre la Violencia y el Acoso, de la Organización Internacional del Trabajo (OIT).
          </p>
        </div>
      </details>

      <details className={ACCORDION_CLASS}>
        <summary className={ACCORDION_SUMMARY_CLASS}>
          Objetivo
          <ChevronDown
            className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <div className={BODY_CLASS}>
          El objetivo de este protocolo es fortalecer entornos laborales seguros y libres de
          violencia, potenciando el buen trato y previniendo situaciones de acoso sexual,
          laboral y de agresiones en el trabajo.
        </div>
      </details>

      <details className={ACCORDION_CLASS}>
        <summary className={ACCORDION_SUMMARY_CLASS}>
          Conductas que pueden generar acoso o violencia en el trabajo
          <ChevronDown
            className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <div className={`${BODY_CLASS} space-y-3`}>
          <details className="group rounded-lg border border-[#DDE3EA]">
            <summary className="list-none cursor-pointer p-4 flex items-center justify-between gap-3 font-semibold text-[#72019c] hc-text">
              Acoso Sexual
              <ChevronDown
                className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="px-4 pb-4 space-y-3">
              <p>
                Conducta indebida realizada por una persona al hacer requerimientos de
                carácter sexual no consentidos por la otra persona. Esto incluye insinuaciones
                sexuales, solicitudes de favores sexuales o conductas verbales de la misma
                índole. También puede implicar acercamientos físicos no deseados tales como
                caricias, abrazos, besos o intentos de realizarlos.
              </p>
              <p>
                Ejemplos incluyen comentarios sexuales inapropiados, ofrecer recompensas por
                favores, envío de contenido sexual explícito, entre otros. También incluye
                comentarios sobre el físico de una mujer o de personas de las diversidades.
              </p>
            </div>
          </details>

          <details className="group rounded-lg border border-[#DDE3EA]">
            <summary className="list-none cursor-pointer p-4 flex items-center justify-between gap-3 font-semibold text-[#72019c] hc-text">
              Violencia por terceros
              <ChevronDown
                className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="px-4 pb-4">
              Conductas que afecten a trabajadores y trabajadoras durante la prestación de
              servicios, por parte de clientes, proveedores, usuarios, visitas, entre otros.
              Esto puede incluir gritos, amenazas, palabras ofensivas, golpes y otros actos de
              violencia física o verbal.
            </p>
          </details>

          <details className="group rounded-lg border border-[#DDE3EA]">
            <summary className="list-none cursor-pointer p-4 flex items-center justify-between gap-3 font-semibold text-[#72019c] hc-text">
              Conducta anticívica
              <ChevronDown
                className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="px-4 pb-4">
              Incluye comportamientos groseros o descorteses que, aunque no tengan la intención
              de dañar, no respetan los estándares de respeto mutuo. Estos comportamientos
              suelen surgir por descuido de las normas sociales. Estas conductas pueden
              perpetuarse y generar hostilidad o violencia en el trabajo.
            </p>
          </details>

          <details className="group rounded-lg border border-[#DDE3EA]">
            <summary className="list-none cursor-pointer p-4 flex items-center justify-between gap-3 font-semibold text-[#72019c] hc-text">
              Sexismo
              <ChevronDown
                className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="px-4 pb-4">
              Cualquier expresión, ya sea acto, palabra, imagen o gesto, basada en la idea de
              que algunas personas son inferiores por razón de su sexo o género, tales como
              comentarios denigrantes hacia mujeres o diversidades de género, humor y chistes
              discriminatorios, además de ninguneo o comentarios sobre el físico de una mujer
              o de personas de las diversidades.
            </p>
          </details>
        </div>
      </details>
    </section>

    <section className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-6 space-y-4">
      <div>
        <h2 className="font-display font-bold text-xl text-[#72019c] hc-text">
          Videos informativos
        </h2>
        <p className="mt-1 text-[15px] text-[#4A5568] hc-muted">
          Revisa el contenido relacionado con la Ley Karin.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-2">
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
        </div>

        <div className="space-y-2">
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
        </div>
      </div>
    </section>

    <section className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-start gap-3">
        <FileText className="w-6 h-6 text-[#72019c] shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <h2 className="font-semibold text-[#1A2332] hc-text">
            Modelo de acta de denuncia
          </h2>
          <p className="text-sm text-[#4A5568] hc-muted">
            Descarga el PDF para completarlo y presentarlo junto con la denuncia.
          </p>
        </div>
      </div>
      <a
        href={COMPLAINT_FORM_PDF}
        download="modelo-de-acta-de-denuncia.pdf"
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#72019c] px-4 py-2.5 font-semibold text-white hc-btn-primary"
      >
        <Download className="w-4 h-4" aria-hidden="true" />
        Descargar PDF
      </a>
    </section>
  </div>
);
