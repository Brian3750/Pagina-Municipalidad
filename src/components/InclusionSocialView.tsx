import React from 'react';
import { Clock, HeartHandshake, MapPin, Users } from 'lucide-react';

const AREAS = [
  {
    title: 'Migración',
    description:
      'Orientación a personas migrantes en materias legales, educacionales, laborales, sociales, culturales y de salud, incluyendo iniciativas vinculadas al Sello Migrante.',
  },
  {
    title: 'Asuntos indígenas',
    description:
      'Orientación y apoyo a personas indígenas de la comuna, especialmente al pueblo Mapuche, en coordinación con CONADI.',
  },
  {
    title: 'Diversidad sexual',
    description:
      'Acompañamiento y orientación a personas de la diversidad sexual en materias sociales, legales, culturales y de salud.',
  },
];

const BODY_CLASS = 'text-[15px] text-[#4A5568] hc-muted leading-relaxed';
const CARD_CLASS = 'bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-6';

export const InclusionSocialView: React.FC = () => (
  <div className="max-w-[1100px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-6">
    <section className={CARD_CLASS}>
      <div className="flex items-center gap-3 mb-4">
        <HeartHandshake className="w-7 h-7 text-[#72019c]" aria-hidden="true" />
        <h2 className="font-display font-bold text-2xl text-[#72019c] hc-text">
          Oficina de Inclusión Social
        </h2>
      </div>
      <p className={BODY_CLASS}>
        La oficina promueve el respeto a los derechos humanos y la Ley 20.609 contra la discriminación, valorando la diversidad y la inclusión. Su trabajo se organiza en tres áreas: migración, asuntos indígenas y diversidad sexual.
      </p>
    </section>

    <section aria-label="Áreas de atención" className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {AREAS.map((area) => (
        <article key={area.title} className={CARD_CLASS}>
          <div className="flex items-center gap-2.5 mb-3">
            <Users className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
            <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">{area.title}</h3>
          </div>
          <p className={BODY_CLASS}>{area.description}</p>
        </article>
      ))}
    </section>

    <section className={CARD_CLASS}>
      <h2 className="font-display font-bold text-xl text-[#72019c] hc-text mb-3">
        Talleres de sensibilización
      </h2>
      <p className={BODY_CLASS}>
        Se realizan talleres sobre no discriminación, respeto e inclusión dirigidos a funcionarios, comunidades educativas, organizaciones y público general que los solicite.
      </p>
    </section>

    <section className={`${CARD_CLASS} grid grid-cols-1 sm:grid-cols-2 gap-5`}>
      <div className="flex items-start gap-3">
        <Clock className="w-5 h-5 mt-0.5 shrink-0 text-[#72019c]" aria-hidden="true" />
        <div>
          <h2 className="font-semibold text-[#1A2332] hc-text">Horario de atención</h2>
          <p className={BODY_CLASS}>Lunes a jueves: 08:45 a 17:30 horas.</p>
          <p className={BODY_CLASS}>Viernes: 08:45 a 16:30 horas.</p>
        </div>
      </div>
      <div className="flex items-start gap-3">
        <MapPin className="w-5 h-5 mt-0.5 shrink-0 text-[#72019c]" aria-hidden="true" />
        <div>
          <h2 className="font-semibold text-[#1A2332] hc-text">Dirección</h2>
          <p className={BODY_CLASS}>Sagitario 1655, Conchalí.</p>
        </div>
      </div>
    </section>
  </div>
);
