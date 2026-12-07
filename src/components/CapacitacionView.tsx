import React from 'react';
import { ArrowUpRight, GraduationCap, MapPin } from 'lucide-react';

export const CapacitacionView: React.FC = () => (
  <div className="max-w-[1000px] mx-auto px-4 lg:px-6 py-8 lg:py-12">
    <article className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-8">
      <div className="flex items-center gap-3 mb-4">
        <GraduationCap className="w-7 h-7 shrink-0 text-[#72019c]" aria-hidden="true" />
        <h2 className="font-display font-bold text-xl sm:text-2xl text-[#72019c] hc-text">
          Capacitación laboral gratuita
        </h2>
      </div>
      <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        En Conchalí contamos con una amplia oferta de cursos y talleres gratuitos de capacitación en oficios laborales, brindados por entidades privadas y por SENCE, a través de la oficina OMIL (Oficina Municipal de Información Laboral), situada en la Casa de la Mujer. En este espacio se orienta a vecinos, vecinas y microempresarios residentes en la comuna sobre becas laborales y otras consultas de trabajo otorgadas por SENCE (Servicio Nacional de Capacitación y Empleo).
      </p>

      <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mt-6 mb-3">
        Requisitos y antecedentes
      </h3>
      <ul className="list-disc pl-5 space-y-2 text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        <li>Ser mayor de 18 años.</li>
        <li>Encontrarse cesante al momento de la postulación o estar empleado con riesgo de perder el empleo.</li>
        <li>Tener un ingreso bruto máximo promedio de $1.200.000 durante los últimos 12 meses, continuos o discontinuos.</li>
      </ul>

      <div className="mt-6 space-y-3 text-[15px] text-[#4A5568] hc-muted">
        <p><strong className="text-[#1A2332] hc-text">Valor:</strong> Gratis.</p>
        <p className="flex items-start gap-2">
          <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
          <span><strong className="text-[#1A2332] hc-text">Lugar:</strong> OMIL y Departamento Laboral, Espacio Mujer, Av. Independencia N° 3891, Conchalí.</span>
        </p>
      </div>

      <a
        href="https://eligetucurso.sence.cl/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 mt-6 rounded-lg bg-[#72019c] px-4 py-2.5 font-semibold text-white hc-btn-primary"
      >
        Trámites en línea · Elige tu curso SENCE
        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
      </a>
    </article>
  </div>
);
