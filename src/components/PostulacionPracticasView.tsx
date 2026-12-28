import React, { useState } from 'react';
import { Briefcase, Check, Copy, FileText, Mail, Phone, UserRound } from 'lucide-react';
import portadaImage from '../assets/images/practicas-portada.jpg';
import { ColorStrip } from './ColorStrip';

const APPLY_EMAIL = 'reclutamientodepersonal@conchali.cl';
const APPLY_MAILTO = `mailto:${APPLY_EMAIL}`;

const STEPS = [
  { icon: FileText, title: 'Adjunta tu currículum', text: 'Incluye tu currículum actualizado como archivo adjunto en el correo.' },
  { icon: Briefcase, title: 'Indica el cargo', text: 'Escribe en el asunto o en el mensaje el cargo al que postulas.' },
  { icon: Phone, title: 'Incluye tu teléfono', text: 'Agrega un teléfono de contacto para que podamos comunicarnos contigo.' },
];

const CARD = 'bg-white hc-card rounded-2xl border border-[#DDE3EA] shadow-sm';
const H2 = 'font-display font-bold text-2xl text-[#72019c] hc-text';
const BODY = 'text-[15px] text-[#4A5568] hc-muted leading-relaxed';

function goTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export const PostulacionPracticasView: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(APPLY_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-12">
      {/* Portada */}
      <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Postulación a Prácticas">
        <img
          src={portadaImage}
          alt="Una funcionaria municipal orienta a un joven frente al lienzo de Postulación a Prácticas, delante de la Municipalidad de Conchalí"
          className="w-full h-[400px] sm:h-[540px] object-cover object-[center_0%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2a003d]/95 via-[#4b0069]/55 to-transparent" aria-hidden="true" />
        <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
        <div className="absolute inset-x-0 bottom-[14px] p-5 sm:p-8 text-white">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/80 mb-2">Servicios Sociales · Laboral · Reclutamiento de Personal</p>
          <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-3">¡Trabaja con nosotros!</h2>
          <p className="flex items-start gap-2 text-sm sm:text-base text-white/90 mb-5">
            <Briefcase className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            Municipalidad de Conchalí · Postulación por correo electrónico
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={APPLY_MAILTO}
              className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#72019c] hover:bg-[#F4F6F9]"
            >
              <Mail className="w-4 h-4" aria-hidden="true" /> Enviar currículum
            </a>
            <button
              type="button"
              onClick={() => goTo('pp-como')}
              className="inline-flex items-center gap-2 rounded-lg border border-white/80 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/15 cursor-pointer"
            >
              <UserRound className="w-4 h-4" aria-hidden="true" /> Cómo postular
            </button>
          </div>
        </div>
      </section>

      {/* Pasos */}
      <section aria-labelledby="pp-como" className="scroll-mt-24">
        <div className="flex items-center gap-3 mb-6">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#72019c] text-white">
            <UserRound className="w-5 h-5" aria-hidden="true" />
          </span>
          <h2 id="pp-como" className={H2}>Cómo postular</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <article key={title} className={`${CARD} p-6 flex gap-4`}>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3E5F9] font-display font-bold text-[#72019c]">
                {i + 1}
              </span>
              <div>
                <h3 className="flex items-center gap-2 font-display font-bold text-lg text-[#72019c] hc-text mb-1">
                  <Icon className="w-5 h-5" aria-hidden="true" /> {title}
                </h3>
                <p className={BODY}>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Envío */}
      <section aria-labelledby="pp-enviar" className="scroll-mt-24">
        <div className="flex items-center gap-3 mb-6">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#72019c] text-white">
            <Mail className="w-5 h-5" aria-hidden="true" />
          </span>
          <h2 id="pp-enviar" className={H2}>Envía tu currículum</h2>
        </div>
        <article className={`${CARD} p-6 sm:p-8 space-y-5`}>
          <p className={BODY}>
            Presiona el botón para abrir tu correo con el destinatario ya escrito. Si no se abre, copia la dirección y envía tu currículum desde tu correo habitual.
          </p>
          <p className="font-display font-bold text-xl text-[#1A2332] hc-text break-all">{APPLY_EMAIL}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href={APPLY_MAILTO}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#72019c] px-5 py-2.5 font-semibold text-white hc-btn-primary"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              Enviar currículum
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border-2 border-[#237A3B] bg-transparent px-5 py-2.5 font-semibold text-[#237A3B] transition-colors hover:border-[#72019c] hover:bg-[#72019c]/10 hover:text-[#72019c] cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
              {copied ? 'Dirección copiada' : 'Copiar dirección'}
            </button>
          </div>
          <p className="sr-only" role="status" aria-live="polite">{copied ? 'Dirección de correo copiada' : ''}</p>
        </article>
      </section>
    </div>
  );
};
