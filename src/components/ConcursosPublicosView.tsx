import React from 'react';
import portadaImage from '../assets/images/concursos/concursos-portada.jpg';
import { Briefcase, CalendarDays, FileText, ExternalLink, Mail, MapPin, Clock } from 'lucide-react';
import { ColorStrip } from './ColorStrip';

const MEDICO_BASES_PDF = '/src/assets/documents/concursos/BASES-CONCURSO-MEDICO-PSICOTECNICO.pdf';
const MEDICO_AVISO = '/src/assets/images/concursos/medico-psicotecnico-aviso.png';
const PRLAC_AFICHE = '/src/assets/images/concursos/prlac-afiche.png';
const PRLAC_BASES_URL =
  'https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fconchali.cl%2Fdescargables%2FBASES_CARGO_PROGRAMA_RED_LOCAL_DE_APOYO_Y_CUIDADOS.doc&wdOrigin=BROWSELINK';

const MEDICO_ETAPAS = [
  { etapa: 'Retiro de bases del concurso', fecha: 'Desde el 07 de diciembre de 2026, en la OPIR de la Municipalidad de Conchalí (Av. Independencia 3499), de lunes a viernes de 8:30 a 14:00 hrs. También se pueden descargar desde esta página.' },
  { etapa: 'Período de postulación y recepción de antecedentes', fecha: '18, 21 y 22 de diciembre de 2026, en la Oficina de Partes de la Municipalidad, de 8:30 a 14:00 hrs, en sobre cerrado.' },
  { etapa: 'Evaluación de admisibilidad y de antecedentes académicos, laborales y curriculares (Fases 1, 2 y 3)', fecha: '23 de diciembre de 2026*' },
  { etapa: 'Pruebas de conocimiento y revisión de pruebas (Fase 4)', fecha: '24 de diciembre de 2026*' },
  { etapa: 'Evaluación psicolaboral (Fase 5)', fecha: '28 de diciembre de 2026*' },
  { etapa: 'Entrevista Comité de Selección (Fase 6)', fecha: '30 de diciembre de 2026*' },
  { etapa: 'Resolución del concurso', fecha: '31 de diciembre de 2026*' },
  { etapa: 'Aceptación del cargo', fecha: 'Entre el 04 y 05 de enero de 2027*' },
  { etapa: 'Ingreso al servicio', fecha: '06 de enero de 2027*' },
];

const PRLAC_FECHAS = [
  { label: 'Fecha de recepción', value: '14 de diciembre, 2026' },
  { label: 'Fecha de revisión', value: '15 de diciembre, 2026' },
  { label: 'Entrevista', value: '16 de diciembre, 2026' },
];

function goTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function StatusBadge({ endDate }: { endDate: string }) {
  const open = new Date() <= new Date(`${endDate}T23:59:59`);
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
        open ? 'bg-[#E6F4EA] text-[#1E7B34]' : 'bg-[#EEF1F5] text-[#4A5568]'
      }`}
    >
      {open ? 'Convocatoria vigente' : 'Plazos finalizados'}
    </span>
  );
}

export function ConcursosPublicosView() {
  return (
    <section className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-10">
      <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Concursos Públicos">
        <img
          src={portadaImage}
          alt="Postulantes entregando sus antecedentes a una funcionaria municipal en la sala de recepción de concursos públicos"
          className="w-full h-[340px] sm:h-[420px] object-cover object-[center_40%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2a003d]/95 via-[#4b0069]/55 to-transparent" aria-hidden="true" />
        <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
        <div className="absolute inset-x-0 bottom-[14px] p-5 sm:p-8 text-white">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/80 mb-2">Trabaja con nosotros</p>
          <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-3">Concursos Públicos</h2>
          <p className="max-w-2xl text-sm sm:text-base text-white/90 mb-3">
            Conoce los llamados a concurso de la Municipalidad de Conchalí, revisa sus fechas y descarga las bases.
          </p>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-white/90 mb-5">
            <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4" aria-hidden="true" /> Oficina de Partes, Av. Independencia 3499</span>
            <span className="inline-flex items-center gap-2"><Clock className="w-4 h-4" aria-hidden="true" /> Lunes a viernes, 8:30 a 14:00 hrs</span>
          </p>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => goTo('concurso-medico')} className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#72019c] hover:bg-[#F4F6F9] cursor-pointer">
              <Briefcase className="w-4 h-4" aria-hidden="true" /> Médico Gabinete Psicotécnico
            </button>
            <button type="button" onClick={() => goTo('concurso-prlac')} className="inline-flex items-center gap-2 rounded-lg border border-white/70 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/15 cursor-pointer">
              <Briefcase className="w-4 h-4" aria-hidden="true" /> Programa Red Local de Apoyos y Cuidados
            </button>
          </div>
        </div>
      </section>

      {/* Concurso 1: Médico Gabinete Psicotécnico */}
      <article id="concurso-medico" className="scroll-mt-24 rounded-2xl border border-[#DDE3EA] hc-card bg-white shadow-sm overflow-hidden">
        <header className="bg-[#72019c] text-white px-6 py-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Briefcase className="w-6 h-6" aria-hidden="true" />
            <div>
              <p className="text-xs uppercase tracking-wider opacity-80">Ilustre Municipalidad de Conchalí</p>
              <h3 className="font-display font-bold text-xl">Médico Gabinete Psicotécnico</h3>
            </div>
          </div>
          <StatusBadge endDate="2026-12-22" />
        </header>

        <div className="p-6 space-y-6">
          <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed">
            La Municipalidad de Conchalí llama a concurso para proveer cargo vacante en la Planta Municipal, en cumplimiento
            a las disposiciones contenidas en el Título II, Párrafo 1, artículos 15, 16, 17, 18, 19, 20 y 21 de la Ley N°18.883,
            Estatuto Administrativo para Funcionarios Municipales; de acuerdo a lo establecido en el DFL 269-19.321 de fecha
            08.08.1994, que fija la Planta de Personal de la I. Municipalidad de Conchalí; y el Reglamento de Concurso Público
            aprobado con Decreto N°1.437 de fecha 23.09.2016 y 947 del 22.08.2024 y sus modificaciones y el Reglamento
            Orgánico Interno aprobado mediante Decreto Exento N°774 de 01.07.2026. El ingreso a los cargos de Planta en calidad
            de Titular serán provistos por Concurso Público. Todas las personas que cumplan los requisitos correspondientes
            tendrán el derecho a postular en igualdad de condiciones. El Concurso consistirá en un procedimiento técnico y
            objetivo, el cual contemplará ciertos requisitos, fases y evaluaciones establecidas en las presentes Bases
            Administrativas, asegurando la correcta aplicación de ellas mismas, su imparcialidad y precisión.
          </p>

          <a href={MEDICO_AVISO} target="_blank" rel="noopener noreferrer" className="block max-w-[640px] mx-auto">
            <img
              src={MEDICO_AVISO}
              alt="Aviso: Concurso público para proveer cargo médico psicotécnico, Ilustre Municipalidad de Conchalí, con código, escalafón, requisitos y cronograma de etapas"
              className="w-full rounded-xl border border-[#DDE3EA]"
              loading="lazy"
            />
          </a>

          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-[#DDE3EA] rounded-lg overflow-hidden">
              <thead className="bg-[#F4F6F9] text-[#72019c]">
                <tr>
                  <th className="text-left px-3 py-2">Código</th>
                  <th className="text-left px-3 py-2">Escalafón</th>
                  <th className="text-left px-3 py-2">Vacantes</th>
                  <th className="text-left px-3 py-2">Requisitos</th>
                  <th className="text-left px-3 py-2">Función a desempeñar</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-[#DDE3EA] text-[#1A2332] hc-text">
                  <td className="px-3 py-3 font-bold">P.1</td>
                  <td className="px-3 py-3">Profesionales Ley 15.076 – 22 hrs/sem</td>
                  <td className="px-3 py-3">1</td>
                  <td className="px-3 py-3">Ley 15.076</td>
                  <td className="px-3 py-3">
                    Médico psicotécnico, quien cumplirá funciones en el Departamento de Licencias de Conducir de la Dirección
                    de Tránsito y Transporte Público.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div>
            <h4 className="flex items-center gap-2 font-display font-bold text-lg text-[#72019c] hc-text mb-3">
              <CalendarDays className="w-5 h-5" aria-hidden="true" /> Etapas y fechas
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-[#DDE3EA]">
                <thead className="bg-[#F4F6F9] text-[#72019c]">
                  <tr>
                    <th className="text-left px-3 py-2 w-2/5">Etapa</th>
                    <th className="text-left px-3 py-2">Fecha</th>
                  </tr>
                </thead>
                <tbody>
                  {MEDICO_ETAPAS.map((e) => (
                    <tr key={e.etapa} className="border-t border-[#DDE3EA] align-top text-[#1A2332] hc-text">
                      <td className="px-3 py-3 font-semibold">{e.etapa}</td>
                      <td className="px-3 py-3">{e.fecha}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs font-semibold text-[#4A5568] hc-muted">* Fechas sujetas a modificaciones.</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 text-sm text-[#1A2332] hc-text">
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5 text-[#72019c] shrink-0" aria-hidden="true" />
              Oficina de Partes, Av. Independencia 3499, Conchalí. Lunes a viernes, 8:30 a 14:00 hrs.
            </p>
            <p className="flex items-start gap-2">
              <Mail className="w-4 h-4 mt-0.5 text-[#72019c] shrink-0" aria-hidden="true" />
              <span>
                Consultas:{' '}
                <a className="underline text-[#72019c]" href="mailto:concurso.publico@conchali.cl">
                  concurso.publico@conchali.cl
                </a>
              </span>
            </p>
          </div>

          <a
            href={MEDICO_BASES_PDF}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#72019c] text-white font-semibold text-sm hover:bg-[#5a017c]"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            Descargar bases del concurso (PDF)
          </a>
        </div>
      </article>

      {/* Concurso 2: Programa Red Local de Apoyos y Cuidados */}
      <article id="concurso-prlac" className="scroll-mt-24 rounded-2xl border border-[#DDE3EA] hc-card bg-white shadow-sm overflow-hidden">
        <header className="bg-[#72019c] text-white px-6 py-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Briefcase className="w-6 h-6" aria-hidden="true" />
            <div>
              <p className="text-xs uppercase tracking-wider opacity-80">Ilustre Municipalidad de Conchalí</p>
              <h3 className="font-display font-bold text-xl">Profesionales Programa Red Local de Apoyos y Cuidados</h3>
            </div>
          </div>
          <StatusBadge endDate="2026-12-16" />
        </header>

        <div className="p-6 grid lg:grid-cols-[1fr_340px] gap-8 items-start">
          <div className="space-y-5">
            <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed">
              La Municipalidad de Conchalí, a través de su Dirección de Desarrollo Comunitario, llama a concurso público para
              proveer los cargos de conformación de los diferentes equipos de profesionales (Servicios de atención domiciliaria
              SAD, Servicios especializados SSEE e Intervención territorial), para la ejecución del Programa Red Local de
              Apoyos y Cuidados (PRLAC).
            </p>

            <ul className="grid sm:grid-cols-3 gap-3">
              {PRLAC_FECHAS.map((f) => (
                <li key={f.label} className="rounded-xl bg-[#F4F6F9] hc-card border border-[#DDE3EA] p-4">
                  <p className="text-xs font-semibold text-[#4A5568] hc-muted">{f.label}</p>
                  <p className="font-bold text-[#72019c] hc-text">{f.value}</p>
                </li>
              ))}
            </ul>

            <a
              href={PRLAC_BASES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#72019c] text-white font-semibold text-sm hover:bg-[#5a017c]"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              Ver bases del cargo (BASES_CARGO_PROGRAMA_RED_LOCAL_DE_APOYO_Y_CUIDADOS.doc)
            </a>
          </div>

          <img
            src={PRLAC_AFICHE}
            alt="Afiche: Selección de equipo de profesionales Programa Red Local de Apoyos y Cuidados Conchalí"
            className="w-full rounded-xl border border-[#DDE3EA]"
            loading="lazy"
          />
        </div>
      </article>
    </section>
  );
}
