import React from 'react';
import { GraduationCap } from 'lucide-react';

export const PostulacionPracticasView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12">
    <section className="bg-white hc-card rounded-2xl border border-[#DDE3EA] shadow-sm p-8 sm:p-12 flex flex-col items-center text-center gap-4">
      <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#72019c] text-white">
        <GraduationCap className="w-7 h-7" aria-hidden="true" />
      </span>
      <h2 className="font-display font-bold text-2xl text-[#72019c] hc-text">Postulación a Prácticas</h2>
      <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed max-w-xl">
        La información sobre requisitos, plazos y forma de postulación se incorporará próximamente.
      </p>
    </section>
  </div>
);
