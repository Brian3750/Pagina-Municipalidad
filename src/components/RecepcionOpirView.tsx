import React from 'react';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';

export const RecepcionOpirView: React.FC = () => (
  <div className="max-w-[1000px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-6">
    <article className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-8">
      <h2 className="font-display font-bold text-xl sm:text-2xl text-[#72019c] hc-text mb-4">
        Recepción de parte, reclamo o sugerencia
      </h2>
      <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        Atención dirigida al público en general.
      </p>

      <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mt-6 mb-2">
        Requisitos y antecedentes
      </h3>
      <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        La información proporcionada no especifica requisitos adicionales.
      </p>

      <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mt-6 mb-2">
        Trámite en línea
      </h3>
      <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        Puedes enviar el formulario digital por correo electrónico a{' '}
        <a className="font-semibold text-[#72019c] hover:underline" href="mailto:opir@conchali.cl">
          opir@conchali.cl
        </a>.
      </p>

      <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mt-6 mb-2">
        Trámites a realizar o etapas
      </h3>
      <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        Ingresa el formulario de manera presencial o a través de la página web, completando el formulario digital.
      </p>

      <p className="mt-5 text-[15px] text-[#4A5568] hc-muted">
        <strong className="text-[#1A2332] hc-text">Valor:</strong> Gratis.
      </p>
    </article>

    <section className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-8 space-y-4">
      <h2 className="font-display font-bold text-xl text-[#72019c] hc-text">
        Dónde realizarlo
      </h2>
      <p className="flex items-start gap-2 text-[15px] text-[#4A5568] hc-muted">
        <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
        <span><strong className="text-[#1A2332] hc-text">Presencial:</strong> Av. Independencia 3499, Conchalí.</span>
      </p>
      <p className="flex items-start gap-2 text-[15px] text-[#4A5568] hc-muted">
        <Mail className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
        <span><strong className="text-[#1A2332] hc-text">Correo:</strong> <a className="text-[#72019c] hover:underline" href="mailto:opir@conchali.cl">opir@conchali.cl</a></span>
      </p>
      <a
        href="https://www.conchali.cl/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 font-semibold text-[#72019c] hover:underline"
      >
        Realizar el trámite en conchali.cl
        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
      </a>
    </section>
  </div>
);
