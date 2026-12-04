import React from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

export const SubsidioAguaPotableView: React.FC = () => (
  <div className="max-w-[1000px] mx-auto px-4 lg:px-6 py-8 lg:py-12">
    <article className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-7">
      <p className="text-sm font-semibold text-[#72019c] mb-2">
        Apoyo social · Servicios básicos
      </p>
      <h2 className="font-display font-bold text-2xl text-[#72019c] hc-text mb-4">
        Subsidio Agua Potable
      </h2>
      <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        Es un apoyo económico para familias en situación de vulnerabilidad que permite cubrir, mediante el municipio, una parte de la cuenta de agua potable, alcantarillado y tratamiento de aguas servidas. El subsidio cubre entre el 25% y el 85%, según el nivel socioeconómico de las familias.
      </p>

      <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mt-6 mb-3">
        Requisitos y antecedentes
      </h3>
      <ul className="list-disc pl-5 space-y-2 text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        <li>Ser residente.</li>
        <li>Estar al día en los pagos con la Empresa de Servicios Sanitarios o con los Servicios de Agua Potable.</li>
      </ul>

      <a
        href="https://www.chileatiende.gob.cl/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 mt-6 rounded-lg bg-[#72019c] px-4 py-2.5 font-semibold text-white hc-btn-primary"
      >
        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
        Consultar en ChileAtiende
        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
      </a>
    </article>
  </div>
);
