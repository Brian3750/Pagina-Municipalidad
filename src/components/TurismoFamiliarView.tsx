import React from 'react';
import { ArrowUpRight, CheckCircle2, MapPin } from 'lucide-react';

const CARD_CLASS = 'bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-6';
const BODY_CLASS = 'text-[15px] text-[#4A5568] hc-muted leading-relaxed';

export const TurismoFamiliarView: React.FC = () => (
  <div className="max-w-[1100px] mx-auto px-4 lg:px-6 py-8 lg:py-12">
    <article className={CARD_CLASS}>
      <p className="text-sm font-semibold text-[#72019c] mb-2">
        Programa de Turismo Familiar · SERNATUR
      </p>
      <h2 className="font-display font-bold text-2xl text-[#72019c] hc-text mb-4">
        Turismo
      </h2>
      <p className={BODY_CLASS}>
        Es un programa mediante el cual SERNATUR subsidia, en promedio, el 80% del valor de paquetes turísticos de 3 días y 2 noches, para que familias chilenas puedan conocer diferentes destinos a no más de 200 kilómetros desde sus ciudades de origen.
      </p>

      <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mt-6 mb-3">
        Requisitos y antecedentes
      </h3>
      <ol className={`${BODY_CLASS} list-decimal pl-5 space-y-2`}>
        <li>Pertenecer a una familia chilena con niños y/o niñas menores de 12 años.</li>
        <li>Residir en la comuna de Conchalí.</li>
        <li>Estar inscrito de forma individualizada en el Registro Social de Hogares (RSH) y dentro del 60% de menores ingresos socioeconómicos del país.</li>
      </ol>

      <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mt-6 mb-3">
        Trámite y etapas
      </h3>
      <div className={`${BODY_CLASS} space-y-3`}>
        <p>
          El trámite es presencial. La oferta de paquetes turísticos se publica en las redes sociales del Municipio; revisa allí los viajes disponibles.
        </p>
        <p>
          Si te interesa uno de los paquetes, dirígete a la Casa del Adulto Mayor de Conchalí, indica el viaje de interés y completa la solicitud entregando:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Fotocopia de la cédula de identidad o certificado de nacimiento de cada integrante de la familia.</li>
          <li>Cartola del RSH con los miembros del hogar individualizados.</li>
          <li>Carta de compromiso firmada entre SERNATUR y los jefes o jefas de hogar.</li>
        </ul>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-lg bg-[#F4F6F9] hc-surface border border-[#DDE3EA] p-4">
          <h3 className="font-semibold text-[#1A2332] hc-text mb-2">Valor</h3>
          <p className={BODY_CLASS}>
            Una vez acordada la participación del grupo en un viaje, se realiza un copago cercano al 5% o 10% del paquete turístico.
          </p>
        </div>
        <div className="rounded-lg bg-[#F4F6F9] hc-surface border border-[#DDE3EA] p-4">
          <h3 className="font-semibold text-[#1A2332] hc-text mb-2">Lugar de atención</h3>
          <p className={`${BODY_CLASS} flex items-start gap-2`}>
            <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
            Casa del Adulto Mayor, Los Minerales N° 3478, Conchalí.
          </p>
        </div>
      </div>

      <a
        href="https://www.sernatur.cl/turismo-familiar/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 mt-6 rounded-lg bg-[#72019c] px-4 py-2.5 font-semibold text-white hc-btn-primary"
      >
        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
        Más información en Turismo Familiar - SERNATUR
        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
      </a>
    </article>
  </div>
);
