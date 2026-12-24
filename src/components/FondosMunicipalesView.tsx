import React, { useState } from 'react';
import {
  CalendarDays,
  ChevronDown,
  Download,
  FileText,
  Info,
  Landmark,
  Users,
  Wallet,
} from 'lucide-react';
import portadaImage from '../assets/images/fondos-portada.jpg';
import trabajoImage from '../assets/images/fondos-trabajo.jpg';
import vecinosImage from '../assets/images/fondos-vecinos.jpg';
import { ColorStrip } from './ColorStrip';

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

const CARD = 'bg-white hc-card rounded-2xl border border-[#DDE3EA] shadow-sm';
const H2 = 'font-display font-bold text-2xl text-[#72019c] hc-text';
const BODY = 'text-[15px] text-[#4A5568] hc-muted leading-relaxed';
const LIST_CLASS = 'list-disc pl-5 space-y-1.5 text-[15px] text-[#4A5568] hc-muted';

function goTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function SectionTitle({ icon: Icon, id, children }: { icon: React.ElementType; id: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#72019c] text-white">
        <Icon className="w-5 h-5" aria-hidden="true" />
      </span>
      <h2 id={id} className={H2}>{children}</h2>
    </div>
  );
}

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
    <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-12">
      {/* Portada */}
      <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Fondos Participativos">
        <img
          src={portadaImage}
          alt="Funcionario municipal explica los fondos participativos a vecinos frente a la Municipalidad de Conchalí"
          className="w-full h-[400px] sm:h-[540px] object-cover object-[center_20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2a003d]/95 via-[#4b0069]/55 to-transparent" aria-hidden="true" />
        <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
        <div className="absolute inset-x-0 bottom-[14px] p-5 sm:p-8 text-white">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/80 mb-2">Invita Municipalidad de Conchalí · Alcance comunal</p>
          <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-3">Fondos Participativos</h2>
          <p className="flex items-start gap-2 text-sm sm:text-base text-white/90 mb-5">
            <Wallet className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            Tu idea, nuestra comuna · Montos de hasta $2.500.000 para proyectos de organizaciones comunitarias
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => goTo('fm-fondos')}
              className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#72019c] hover:bg-[#F4F6F9] cursor-pointer"
            >
              <Landmark className="w-4 h-4" aria-hidden="true" /> Ver los fondos
            </button>
            <button
              type="button"
              onClick={() => goTo('fm-fechas')}
              className="inline-flex items-center gap-2 rounded-lg border border-white/70 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/15 cursor-pointer"
            >
              <CalendarDays className="w-4 h-4" aria-hidden="true" /> Fechas importantes
            </button>
          </div>
        </div>
      </section>

      {/* Accesos rápidos */}
      <nav aria-label="Fondos disponibles" className="flex flex-wrap gap-2 -mt-6">
        {FUNDS.map((fund) => (
          <button
            key={fund.id}
            type="button"
            onClick={() => goTo(fund.id)}
            className="rounded-full border border-[#DDE3EA] hc-card bg-white px-4 py-2 text-sm font-semibold text-[#72019c] hover:bg-[#F4F6F9] cursor-pointer"
          >
            {fund.name.split(' ')[0]}
          </button>
        ))}
      </nav>

      {/* Resumen */}
      <section id="fm-fechas" className="grid grid-cols-1 md:grid-cols-3 gap-5 scroll-mt-24">
        <article className={`${CARD} p-6`}>
          <div className="flex items-center gap-3 mb-3">
            <CalendarDays className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
            <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Fechas</h3>
          </div>
          <ul className={`${BODY} space-y-1.5`}>
            <li><strong className="text-[#1A2332] hc-text">Inicio de postulación:</strong> 23 de marzo.</li>
            <li><strong className="text-[#1A2332] hc-text">Cierre:</strong> 13 o 17 de abril, según el fondo.</li>
            <li><strong className="text-[#1A2332] hc-text">Rendición:</strong> hasta el 30 de diciembre.</li>
          </ul>
        </article>

        <article className={`${CARD} p-6`}>
          <div className="flex items-center gap-3 mb-3">
            <Users className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
            <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Quién puede postular</h3>
          </div>
          <p className={BODY}>
            Juntas de vecinos, organizaciones funcionales, fundaciones y corporaciones de la comuna de Conchalí, según las bases de cada fondo.
          </p>
        </article>

        <article className={`${CARD} p-6`}>
          <div className="flex items-center gap-3 mb-3">
            <Wallet className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
            <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Financiamiento</h3>
          </div>
          <p className={BODY}>
            Entre $1.000.000 y $2.500.000 por proyecto, según el fondo. Revisa el monto de cada uno más abajo.
          </p>
        </article>
      </section>

      {/* Qué son */}
      <section aria-labelledby="fm-que-son" className="scroll-mt-24">
        <SectionTitle icon={Info} id="fm-que-son">¿Qué son los fondos participativos?</SectionTitle>
        <article className={`${CARD} overflow-hidden`}>
          <div className="p-6 sm:p-8">
            <p className={`${BODY} max-w-3xl`}>
              Son fondos concursables de la Municipalidad de Conchalí que financian proyectos de organizaciones comunitarias para fortalecer la participación ciudadana, el desarrollo comunitario y el trabajo en red, contribuyendo al bienestar y la calidad de vida de vecinos y vecinas.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2">
            <figure className="relative min-h-[260px] md:min-h-[320px]">
              <img
                src={trabajoImage}
                alt="Dirigentes y funcionarios revisan un plano y documentos en una mesa de trabajo comunitaria"
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10 text-sm font-semibold text-white">
                Trabajo con organizaciones
              </figcaption>
            </figure>
            <figure className="relative min-h-[260px] md:min-h-[320px]">
              <img
                src={vecinosImage}
                alt="Una funcionaria conversa con vecinos y vecinas en una plaza del barrio"
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10 text-sm font-semibold text-white">
                Vecinos y vecinas de Conchalí
              </figcaption>
            </figure>
          </div>
        </article>
      </section>

      {/* Fondos */}
      <section aria-labelledby="fm-fondos" className="scroll-mt-24">
        <SectionTitle icon={Landmark} id="fm-fondos">Fondos disponibles</SectionTitle>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
          {FUNDS.map((fund) => {
            const expanded = expandedFunds.includes(fund.id);
            const detailsId = `${fund.id}-details`;

            return (
              <article key={fund.id} id={fund.id} className={`${CARD} overflow-hidden scroll-mt-24`}>
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#72019c] hc-text">{fund.category}</p>
                  <h3 className="font-display font-bold text-xl text-[#1A2332] hc-text mt-1">{fund.name}</h3>
                  <p className={`${BODY} mt-3`}>{fund.description}</p>

                  <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-xl bg-[#F4F6F9] hc-surface border border-[#DDE3EA] p-3">
                      <dt className="font-semibold text-[#1A2332] hc-text">Monto</dt>
                      <dd className="text-[#4A5568] hc-muted">{fund.amount}</dd>
                    </div>
                    <div className="rounded-xl bg-[#F4F6F9] hc-surface border border-[#DDE3EA] p-3">
                      <dt className="font-semibold text-[#1A2332] hc-text">Cierre</dt>
                      <dd className="text-[#4A5568] hc-muted">{fund.closingDate}</dd>
                    </div>
                  </dl>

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
                  <div id={detailsId} className="border-t border-[#DDE3EA] bg-[#F4F6F9] hc-surface p-6 space-y-5">
                    <div>
                      <h4 className="font-semibold text-[#1A2332] hc-text mb-2">Beneficiarios/as</h4>
                      <ul className={LIST_CLASS}>
                        {fund.beneficiaries.map((beneficiary) => (
                          <li key={beneficiary}>{beneficiary}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-[#1A2332] hc-text mb-2">Fechas</h4>
                      <ul className={LIST_CLASS}>
                        <li>Inicio de postulación: 23 de marzo.</li>
                        <li>Cierre de postulación: {fund.closingDate}.</li>
                        <li>Rendición: hasta el 30 de diciembre.</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-[#1A2332] hc-text mb-2">Ámbitos</h4>
                      <ul className={LIST_CLASS}>
                        {fund.areas.map((area) => <li key={area}>{area}</li>)}
                      </ul>
                    </div>

                    <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-1">
                      <a
                        href={`${DOCUMENTS_PATH}/${encodeURIComponent(fund.decree)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#72019c] px-4 py-2.5 text-sm font-semibold text-[#72019c] hover:bg-white hc-card transition-colors"
                      >
                        <FileText className="w-4 h-4" aria-hidden="true" />
                        Ver decreto
                        <Download className="w-4 h-4" aria-hidden="true" />
                      </a>
                      <a
                        href={`${DOCUMENTS_PATH}/${encodeURIComponent(fund.form)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#72019c] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5a017c]"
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
    </div>
  );
};
