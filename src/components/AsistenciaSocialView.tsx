import React from 'react';
import { ArrowUpRight, GraduationCap, HeartHandshake, MapPin } from 'lucide-react';

const CARD_CLASS = 'bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-6';
const BODY_CLASS = 'text-[15px] text-[#4A5568] hc-muted leading-relaxed';
const HEADING_CLASS = 'font-display font-bold text-xl text-[#72019c] hc-text';

export type AssistanceSocialBenefit =
  | 'pension-invalidez'
  | 'suf'
  | 'beca-escolar'
  | 'beca-educacion-superior';

interface AsistenciaSocialViewProps {
  benefit?: AssistanceSocialBenefit;
}

const BenefitDetails: React.FC<{
  title: string;
  children: React.ReactNode;
}> = ({ title, children }) => (
  <section className={CARD_CLASS}>
    <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mb-3">{title}</h3>
    <div className={BODY_CLASS}>{children}</div>
  </section>
);

export const AsistenciaSocialView: React.FC<AsistenciaSocialViewProps> = ({ benefit }) => {
  const showPension = !benefit || benefit === 'pension-invalidez';
  const showSuf = !benefit || benefit === 'suf';
  const scholarships = [
    { id: 'beca-escolar' as const, title: 'Beca Escolar' },
    { id: 'beca-educacion-superior' as const, title: 'Beca Educación Superior' },
  ].filter((scholarship) => !benefit || scholarship.id === benefit);

  return (
  <div className="max-w-[1100px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-8">
    <section>
      <div className="flex items-center gap-3 mb-5">
        <HeartHandshake className="w-7 h-7 text-[#72019c]" aria-hidden="true" />
        <div>
          <p className="text-sm font-semibold text-[#72019c]">DIDECO · Departamento de Asistencia Social</p>
          <h2 className={HEADING_CLASS}>Beneficios y apoyos sociales</h2>
        </div>
      </div>

      <div className="space-y-5">
        {showPension && <BenefitDetails title="Pensión Básica por Invalidez (PBSI)">
          <p>
            Beneficio cuyo monto mensual corresponde a $214.296 y varía anualmente. Pueden acceder personas de 18 a 64 años que cuenten con una declaración de invalidez y no tengan derecho a una pensión de algún régimen previsional, como titulares o beneficiarias de una pensión de sobrevivencia.
          </p>
          <h4 className="font-semibold text-[#1A2332] hc-text mt-4 mb-2">Requisitos</h4>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Integrar un grupo familiar perteneciente al 80% más vulnerable de la población, de acuerdo con el puntaje de focalización.</li>
            <li>Acreditar cinco años continuos o discontinuos de residencia en Chile durante los seis años inmediatamente anteriores a la solicitud.</li>
          </ul>
          <h4 className="font-semibold text-[#1A2332] hc-text mt-4 mb-2">Trámite, valor y lugar</h4>
          <p>
            Trámite presencial en la Dirección de Desarrollo Comunitario (DIDECO), Departamento de Asistencia Social. Se debe agendar una entrevista con una asistente social.
          </p>
          <p className="mt-2"><strong className="text-[#1A2332] hc-text">Atención:</strong> 08:30 a 14:00 horas.</p>
          <p><strong className="text-[#1A2332] hc-text">Valor:</strong> gratuito.</p>
          <p className="mt-2 flex items-start gap-2">
            <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
            DIDECO, Departamento de Asistencia Social, Sagitario 1655, Conchalí.
          </p>
          <a
            href="https://www.chileatiende.gob.cl/fichas/5178-pension-basica-solidaria-de-invalidez-pbsi"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 mt-4 font-semibold text-[#72019c] hover:underline"
          >
            Revisar información y trámite en ChileAtiende
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </BenefitDetails>}

        {showSuf && <BenefitDetails title="Subsidio Único Familiar (SUF)">
          <p>
            Subsidio dirigido a personas que no están en condiciones de mantener a sus cargas y se encuentran dentro del 60% de vulnerabilidad en el Registro Social de Hogares (RSH). El beneficio mensual se mantiene mientras se cumplan los requisitos.
          </p>
          <h4 className="font-semibold text-[#1A2332] hc-text mt-4 mb-2">Requisitos y antecedentes</h4>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Para niños y niñas menores de 6 años: certificado de nacimiento y fotocopia del carnet de Control Niño Sano.</li>
            <li>Para personas mayores de 6 y menores de 18 años: certificado de alumno regular. Para acreditar discapacidad intelectual, se requiere declaración de la Comisión de Medicina Preventiva e Invalidez.</li>
            <li>Para embarazadas: certificado que acredite el quinto mes de embarazo, emitido por un médico o matrona de los servicios de salud o de instituciones autorizadas.</li>
            <li>Documentos que acrediten la calidad de persona guardadora o cuidadora de un niño, niña o adolescente, cuando corresponda.</li>
          </ul>
          <h4 className="font-semibold text-[#1A2332] hc-text mt-4 mb-2">Trámite, resultados y lugar</h4>
          <p>
            Se puede realizar de forma presencial, de lunes a viernes, entre las 08:00 y las 14:00 horas. Los resultados se informan mediante decreto al final de cada mes; posteriormente, el Ministerio de Desarrollo Social entrega el beneficio a las personas seleccionadas.
          </p>
          <p className="mt-2"><strong className="text-[#1A2332] hc-text">Valor:</strong> gratuito.</p>
          <p className="mt-2 flex items-start gap-2">
            <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
            DIDECO, Departamento de Asistencia Social, Sagitario 1655, Conchalí.
          </p>
          <a
            href="https://www.chileatiende.gob.cl/fichas/33112-subsidio-familiar-suf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 mt-4 font-semibold text-[#72019c] hover:underline"
          >
            Revisar información y trámite en ChileAtiende
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <p className="mt-4"><strong className="text-[#1A2332] hc-text">Información complementaria:</strong> Reforma de Pensiones.</p>
        </BenefitDetails>}
      </div>
    </section>

    {scholarships.length > 0 && <section aria-labelledby="becas-heading">
      <div className="flex items-center gap-3 mb-5">
        <GraduationCap className="w-7 h-7 text-[#72019c]" aria-hidden="true" />
        <div>
          <p className="text-sm font-semibold text-[#72019c]">Apoyo a la educación</p>
          <h2 id="becas-heading" className={HEADING_CLASS}>
            {benefit ? scholarships[0].title : 'Becas'}
          </h2>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {scholarships.map((scholarship) => (
          <article key={scholarship.id} className={CARD_CLASS}>
            <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">{scholarship.title}</h3>
            <p className={`${BODY_CLASS} mt-2`}>
              Los requisitos, plazos y antecedentes de postulación se incorporarán cuando esté disponible la información.
            </p>
          </article>
        ))}
      </div>
    </section>}
  </div>
  );
};
