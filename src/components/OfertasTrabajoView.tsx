import React from 'react';
import { ArrowUpRight, BriefcaseBusiness } from 'lucide-react';

const jobSheets = [
  {
    label: 'Educación Básica Completa',
    url: 'https://docs.google.com/spreadsheets/d/1cvHIxw2puXJP6k0PWuP_yQ1SvcwLAZKlGLpY3qYyBM4/edit?gid=0#gid=0',
  },
  {
    label: 'Educación Media Completa',
    url: 'https://docs.google.com/spreadsheets/d/1U1oQ2WsONk41tHqsSquEAjeSM1VBYo-UYpFsLs7greo/edit?gid=0#gid=0',
  },
  {
    label: 'Técnico Educación Media',
    url: 'https://docs.google.com/spreadsheets/d/1tZSuH89X2t3ENVCgBKpUFUMbRSnmCb72awiDpi9POIk/edit?gid=0#gid=0',
  },
  {
    label: 'Licencia de Conducir',
    url: 'https://docs.google.com/spreadsheets/d/1DejbSO1ar4icNRYcR8sfIYS9WmjbOJ5SUiiTljtHQp8/edit?gid=0#gid=0',
  },
  {
    label: 'Técnico Nivel Superior',
    url: 'https://docs.google.com/spreadsheets/d/1n6nzFdnyXgEfEanSAHPUNl6zPp-vY0Duw0homKmDpMs/edit?gid=0#gid=0',
  },
  {
    label: 'Profesional',
    url: 'https://docs.google.com/spreadsheets/d/1Tz0XfRH8LCz_wZAlwXBy-FP54kLe-z_VNtY6QwjkEPk/edit?gid=0#gid=0',
  },
];

export const OfertasTrabajoView: React.FC = () => (
  <div className="max-w-[1100px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-6">
    <article className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-8">
      <div className="flex items-start gap-3 mb-4">
        <BriefcaseBusiness className="w-7 h-7 shrink-0 text-[#72019c]" aria-hidden="true" />
        <h2 className="font-display font-bold text-xl sm:text-2xl text-[#72019c] hc-text">
          Descubre oportunidades laborales que se ajusten a tu perfil y da el siguiente paso en tu desarrollo profesional
        </h2>
      </div>
      <div className="space-y-4 text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        <p>
          Cada vacante disponible está diseñada para distintos perfiles, con información clara sobre los requisitos, competencias y documentos necesarios para postular.
        </p>
        <p>
          El objetivo de este espacio es acercar las oportunidades a nuestra comunidad, facilitando el acceso a empleos formales y transparentes. Todas las convocatorias son abiertas y están dirigidas a cualquier persona que cumpla con las condiciones establecidas en cada cargo.
        </p>
      </div>
    </article>

    <section aria-labelledby="job-sheets-heading" className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-8">
      <h2 id="job-sheets-heading" className="font-display font-bold text-xl text-[#72019c] hc-text mb-2">
        Ofertas laborales por perfil
      </h2>
      <p className="text-[15px] text-[#4A5568] hc-muted mb-5">
        Revisa las vacantes y sus requisitos según tu nivel de estudios o licencia.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {jobSheets.map((sheet) => (
          <a
            key={sheet.label}
            href={sheet.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-lg border border-[#DDE3EA] p-4 text-sm font-semibold text-[#72019c] hc-link hover:bg-[#F4F6F9] transition-colors"
          >
            <span>{sheet.label}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>

  </div>
);
