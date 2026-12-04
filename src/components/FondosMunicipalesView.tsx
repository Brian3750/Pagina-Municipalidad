import React, { useState } from 'react';
import { ChevronDown, Download, FileText } from 'lucide-react';

const DOCUMENTS_PATH = '/src/assets/documents/fondos-municipales';

const FUNDS = [
  {
    id: 'fondeve',
    name: 'FONDEVE 2026–2028',
    description:
      'Fondo Participativo de la Municipalidad de Conchalí que financia proyectos de juntas de vecinos para fortalecer el tejido social, la participación ciudadana y el trabajo con la red local, contribuyendo al desarrollo comunitario y a mejorar la calidad de vida de vecinos y vecinas.',
    category: 'Participación ciudadana',
    beneficiaries: ['Juntas de Vecinos de la comuna de Conchalí'],
    closingDate: '13 de abril',
    amount: 'Hasta $2.500.000',
    areas: [
      'Medio Ambiente',
      'Cultura',
      'Deporte',
      'Inclusividad Social',
      'Prevención Situacional',
      'Infraestructura, equipamiento y/o mejoramiento de espacios',
    ],
    decree: 'DECRETO-EXENTO-332-FONDEVE.pdf',
    form: 'Formularios-Fondeve-2026.pdf',
  },
  {
    id: 'fidof',
    name: 'FIDOF 2026–2028',
    description:
      'Fondo concursable de la Municipalidad de Conchalí orientado a apoyar a organizaciones comunitarias, financiando iniciativas que promuevan la participación ciudadana, el desarrollo comunitario y el trabajo en red, contribuyendo al bienestar y la calidad de vida de los vecinos y vecinas.',
    category: 'Participación ciudadana',
    beneficiaries: ['Organizaciones funcionales', 'Fundaciones', 'Corporaciones'],
    closingDate: '17 de abril',
    amount: 'Entre $1.000.000 y $1.500.000',
    areas: ['Cultura', 'Deporte', 'Inclusividad Social', 'Adulto Mayor', 'Infraestructura y equipamiento'],
    decree: 'DECRETO-EXENTO-319-FIDOF.pdf',
    form: 'Formulario-FIDOF-2026-2028.pdf',
  },
  {
    id: 'fiseg',
    name: 'FISEG 2026–2028',
    description:
      'Fondo concursable de la Municipalidad de Conchalí destinado a apoyar a organizaciones comunitarias en proyectos para mejorar la seguridad en los barrios. Promueve la prevención del delito, la recuperación de espacios comunitarios y el fortalecimiento de la organización vecinal.',
    category: 'Seguridad Pública',
    beneficiaries: [
      'Organizaciones funcionales (comités de seguridad)',
      'Fundaciones',
      'Corporaciones',
    ],
    closingDate: '17 de abril',
    amount: 'Hasta $1.500.000',
    areas: ['Seguridad Ciudadana', 'Prevención Situacional'],
    decree: 'DECRETO-EXENTO-318-FISEG.pdf',
    form: 'Formulario-FISEG-2026.pdf',
  },
  {
    id: 'fopac',
    name: 'FOPAC 2026–2028',
    description:
      'Fondo concursable de la Municipalidad de Conchalí orientado a apoyar iniciativas comunitarias relacionadas con el medio ambiente y la tenencia responsable de mascotas y animales de compañía, promoviendo el cuidado, la protección, el bienestar animal, la educación y la convivencia.',
    category: 'Medio Ambiente y Tenencia Responsable de Mascotas',
    beneficiaries: [
      'Organizaciones funcionales (centros de padres)',
      'Fundaciones',
      'Corporaciones',
    ],
    closingDate: '13 de abril',
    amount: 'Hasta $2.500.000',
    areas: [
      'Medio Ambiente',
      'Cultura',
      'Deporte',
      'Inclusividad Social',
      'Prevención Situacional',
      'Infraestructura, equipamiento y/o mejoramiento de espacios',
    ],
    decree: 'DECRETO-EXENTO-317-FOPAC.pdf',
    form: 'FORMULARIOS-FOPAC-2026.pdf',
  },
];

const LIST_CLASS = 'list-disc pl-5 space-y-1.5 text-[15px] text-[#4A5568] hc-muted';

export const FondosMunicipalesView: React.FC = () => {
  const [expandedFunds, setExpandedFunds] = useState<string[]>([]);

  const toggleFund = (fundId: string) => {
    setExpandedFunds((current) =>
      current.includes(fundId)
        ? current.filter((id) => id !== fundId)
        : [...current, fundId],
    );
  };

  return (
    <section className="max-w-[1100px] mx-auto px-4 lg:px-6 py-8 lg:py-12">
      <div className="space-y-4">
        {FUNDS.map((fund) => {
          const expanded = expandedFunds.includes(fund.id);
          const detailsId = `${fund.id}-details`;

          return (
            <article
              key={fund.id}
              className="bg-white hc-card rounded-xl border border-[#DDE3EA] overflow-hidden"
            >
              <div className="p-5 sm:p-6">
                <p className="text-sm font-semibold text-[#72019c] mb-1">
                  Invita Municipalidad de Conchalí · Alcance comunal
                </p>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-[#72019c] hc-text">
                  {fund.name}
                </h2>
                <p className="mt-3 text-[15px] text-[#4A5568] hc-muted leading-relaxed">
                  {fund.description}
                </p>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={detailsId}
                  onClick={() => toggleFund(fund.id)}
                  className="inline-flex items-center gap-1.5 mt-4 font-semibold text-[#72019c] hover:underline cursor-pointer"
                >
                  {expanded ? 'Ver menos' : 'Ver más'}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {expanded && (
                <div
                  id={detailsId}
                  className="border-t border-[#DDE3EA] bg-[#F4F6F9] hc-surface p-5 sm:p-6 space-y-5"
                >
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[15px]">
                    <div>
                      <dt className="font-semibold text-[#1A2332] hc-text">Categoría</dt>
                      <dd className="text-[#4A5568] hc-muted">{fund.category}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#1A2332] hc-text">Monto de financiamiento</dt>
                      <dd className="text-[#4A5568] hc-muted">{fund.amount}</dd>
                    </div>
                  </dl>

                  <div>
                    <h3 className="font-semibold text-[#1A2332] hc-text mb-2">Beneficiarios/as</h3>
                    <ul className={LIST_CLASS}>
                      {fund.beneficiaries.map((beneficiary) => (
                        <li key={beneficiary}>{beneficiary}</li>
                      ))}
                      className="text-[#4A5568] hc-muted list-disc pl-5 space-y-1.5 text-[15px]" justify-content="flex-start" align-items="flex-start"
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#1A2332] hc-text mb-2">Fechas</h3>
                    <ul className={LIST_CLASS}>
                      <li>Inicio de postulación: 23 de marzo.</li>
                      <li>Cierre de postulación: {fund.closingDate}.</li>
                      <li>Rendición: hasta el 30 de diciembre.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#1A2332] hc-text mb-2">Ámbitos</h3>
                    <ul className={LIST_CLASS}>
                      {fund.areas.map((area) => <li key={area}>{area}</li>)}
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-1">
                    <a
                      href={`${DOCUMENTS_PATH}/${encodeURIComponent(fund.decree)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#72019c] px-4 py-2.5 font-semibold text-[#72019c] hover:bg-white hc-card transition-colors"
                    >
                      <FileText className="w-4 h-4" aria-hidden="true" />
                      Ver decreto
                      <Download className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <a
                      href={`${DOCUMENTS_PATH}/${encodeURIComponent(fund.form)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#72019c] px-4 py-2.5 font-semibold text-white hc-btn-primary"
                    >
                      <FileText className="w-4 h-4" aria-hidden="true" />
                      Descargar formulario
                      <Download className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};
