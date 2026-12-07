import React from 'react';
import { ArrowUpRight, HeartHandshake } from 'lucide-react';

export const ViolenciaIntrafamiliarView: React.FC = () => (
  <div className="max-w-[1000px] mx-auto px-4 lg:px-6 py-8 lg:py-12">
    <article className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-8">
      <div className="flex items-start gap-3 mb-5">
        <HeartHandshake className="w-7 h-7 shrink-0 text-[#72019c]" aria-hidden="true" />
        <div>
          <p className="text-sm font-semibold text-[#72019c]">Atención vigente durante todo el año</p>
          <h2 className="font-display font-bold text-xl sm:text-2xl text-[#72019c] hc-text">
            Orientación y acompañamiento
          </h2>
        </div>
      </div>
      <div className="space-y-4 text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        <p>
          Se ofrece a mujeres que viven o vivieron violencia física, psicológica, verbal, económica o sexual un espacio de contención, orientación y derivación para apoyar el abordaje de su situación. Profesionales realizan las atenciones necesarias y orientan el proceso de acuerdo con cada caso.
        </p>
        <p>
          Las mujeres pueden acercarse por iniciativa propia, ser derivadas desde distintas instituciones o tomar contacto telefónicamente como primer acercamiento.
        </p>
        <p>
          La información entregada es absolutamente confidencial. El camino de reparación lo define exclusivamente cada mujer; los servicios son opcionales y no obligatorios.
        </p>
      </div>
      <a
        href="https://www.sernameg.gob.cl/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 mt-6 font-semibold text-[#72019c] hover:underline"
      >
        Información complementaria en SernamEG
        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
      </a>
    </article>
  </div>
);
