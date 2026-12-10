import React from 'react';
import { ArrowLeft, Clock, ExternalLink, MapPin } from 'lucide-react';
import type { PageId } from '../types/portal';

export type LicenseDetailId = 'nueva' | 'renovacion' | 'duplicado';

interface LicenseDetail {
  title: string;
  description: string;
  requirements: string[];
  onlineUrl?: string;
  steps: string[];
  cost: string;
  location: string;
  hours: string;
}

const ONLINE_APPOINTMENT_URL =
  'https://appl.smc.cl/LC/SolicitaHoras/login.aspx?ReturnUrl=%2fLC%2fSolicitaHoras%2fSistema%2ffrmDatosPersonales.aspx';

const LICENSE_DETAILS: Record<LicenseDetailId, LicenseDetail> = {
  nueva: {
    title: 'Obtener licencia nueva',
    description:
      'Para obtener una Licencia de Conducir por primera vez o renovar una licencia otorgada por otro municipio, debe presentarse en la Dirección de Tránsito de lunes a viernes para agendar hora, de 8:30 a 14:00 hrs. Debe acreditar la idoneidad moral, física y psíquica mediante los respectivos exámenes médicos. Posteriormente, se rinde el examen teórico. El examen práctico se realiza después de aprobar los demás exámenes, en una hora acordada con el postulante. Verifique que no se encuentre en el Registro de Pasajeros Infractores (Transantiago). Para solicitar duplicado de licencia o cambio de domicilio no requiere cupo.',
    requirements: [
      'Tener mínimo 18 años de edad (17 años en casos especiales para clase B) y mínimo 20 años para clase profesional.',
      'Ser egresado de enseñanza básica. Para licencias clase D y E, se exige saber leer y escribir.',
      'Poseer cédula nacional de identidad o de extranjería vigente, con letras o dígito verificador.',
      'Acreditar mediante declaración jurada que no es consumidor de drogas, estupefacientes o sustancias sicotrópicas prohibidas que alteren o modifiquen la plenitud de las capacidades físicas o psíquicas, conforme a la Ley 20.000 y su reglamento.',
      'Tener residencia en Conchalí. Para acreditar domicilio, presentar un estado de cuenta (luz, agua, gas, teléfono, casa comercial, etc.) que indique el nombre y dirección del postulante.',
    ],
    onlineUrl: ONLINE_APPOINTMENT_URL,
    steps: [
      'Obtener previamente una hora en línea.',
      'Presentarse en la Dirección de Tránsito, Av. Independencia 3499, con la cédula de identidad física (no fotocopia).',
    ],
    cost: 'Valor primera licencia: 65% UTM.',
    location: 'Dirección de Tránsito de la Municipalidad de Conchalí, Av. Independencia 3499.',
    hours: 'Lunes a viernes, de 08:30 a 14:00 hrs.',
  },
  renovacion: {
    title: 'Renovación de licencia',
    description:
      'Consiste en renovar la Licencia de Conducir cuando termina su período de vigencia: 6 años para licencias no profesionales y 4 años para licencias profesionales. Para renovar, debe aprobar los exámenes médicos, sensométrico y psicométrico.',
    requirements: [
      'Poseer cédula nacional de identidad o de extranjería vigente, con letras o dígito verificador.',
      'Presentar la Licencia de Conducir anterior.',
      'Acreditar mediante declaración jurada que no es consumidor de drogas, estupefacientes o sustancias sicotrópicas prohibidas que alteren o modifiquen la plenitud de las capacidades físicas o psíquicas, conforme a la Ley 20.000 y su reglamento. Esta declaración puede realizarse en la Dirección de Tránsito.',
      'Si la licencia pertenece a otra comuna, acreditar domicilio en Conchalí con un estado de cuenta (luz, agua, gas, teléfono, casa comercial, etc.) que indique el nombre y dirección del postulante.',
      'Presentar Declaración de Estado de Salud.',
    ],
    onlineUrl: ONLINE_APPOINTMENT_URL,
    steps: [
      'Agendar hora en la página web si pertenece a la comuna.',
      'Si pertenece a otra comuna, realizar el trámite presencialmente y acreditar domicilio para ser inscrito en la lista de espera.',
      'Descargar la Declaración del Estado de Salud o firmarla presencialmente en la Dirección de Tránsito.',
    ],
    cost: '60% de 1 UTM.',
    location: 'Dirección de Tránsito, Av. Independencia 3499, Conchalí.',
    hours: 'Lunes a viernes, de 08:30 a 14:00 hrs.',
  },
  duplicado: {
    title: 'Duplicado de licencia',
    description:
      'Se entrega una copia fiel de la Licencia de Conducir original por extravío o destrucción total o parcial. El solicitante debe tener residencia en la comuna.',
    requirements: [
      'Cédula de identidad.',
      'Bloqueo definitivo de la Licencia de Conducir en el Registro Civil.',
    ],
    steps: [
      'Realizar el trámite presencialmente con los documentos requeridos.',
      'El tiempo de entrega es de 2 a 4 días hábiles.',
    ],
    cost: '25% UTM.',
    location: 'Dirección de Tránsito, Av. Independencia N° 3499, Conchalí.',
    hours: 'Lunes a viernes, de 08:30 a 14:00 hrs.',
  },
};

interface LicenciaConducirDetalleViewProps {
  detailId: LicenseDetailId;
  onNavigate: (page: PageId) => void;
}

export const LicenciaConducirDetalleView: React.FC<LicenciaConducirDetalleViewProps> = ({
  detailId,
  onNavigate,
}) => {
  const detail = LICENSE_DETAILS[detailId];

  return (
    <div>
      <header className="max-w-[960px] mx-4 sm:mx-auto mt-5 rounded-xl bg-[#72019c] text-white py-4">
        <div className="px-5 space-y-2">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#E4D6ED]">Trámites en Línea · Licencias de Conducir</p>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-balance">{detail.title}</h1>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('inicio')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/85 hover:text-white whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Volver al Inicio</span>
            </button>
          </div>
          <p className="text-sm sm:text-base text-white/85 leading-relaxed">
            Información sobre requisitos, etapas, valor y atención.
          </p>
        </div>
      </header>

      <main className="max-w-[1000px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-6">
        <section className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-8">
          <p className="text-[15px] sm:text-base text-[#4A5568] hc-muted leading-relaxed">
            {detail.description}
          </p>
        </section>

        <section className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-8">
          <h2 className="font-display font-bold text-xl text-[#72019c] hc-text mb-4">
            Requisitos y Antecedentes
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-[15px] text-[#4A5568] hc-muted leading-relaxed">
            {detail.requirements.map((requirement) => <li key={requirement}>{requirement}</li>)}
          </ul>
        </section>

        <section className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-8 space-y-5">
          <div>
            <h2 className="font-display font-bold text-xl text-[#72019c] hc-text mb-2">
              Trámites en línea
            </h2>
            {detail.onlineUrl ? (
              <a
                href={detail.onlineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[15px] text-[#72019c] font-semibold underline break-all"
              >
                Solicitar hora en línea
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            ) : (
              <p className="text-[15px] text-[#4A5568] hc-muted">No Aplicable.</p>
            )}
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-[#72019c] hc-text mb-3">
              Trámites a Realizar o Etapas
            </h2>
            <ol className="list-decimal pl-5 space-y-2 text-[15px] text-[#4A5568] hc-muted leading-relaxed">
              {detail.steps.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </div>
        </section>

        <section className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-8 space-y-4">
          <p className="text-[15px] text-[#4A5568] hc-muted">
            <strong className="text-[#1A2332] hc-text">Valor:</strong> {detail.cost}
          </p>
          <p className="flex items-start gap-2 text-[15px] text-[#4A5568] hc-muted leading-relaxed">
            <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
            <span>
              <strong className="text-[#1A2332] hc-text">Lugar donde se Realiza:</strong> {detail.location}
            </span>
          </p>
          <p className="flex items-start gap-2 text-[15px] text-[#4A5568] hc-muted">
            <Clock className="w-4 h-4 mt-0.5 shrink-0 text-[#72019c]" aria-hidden="true" />
            <span>
              <strong className="text-[#1A2332] hc-text">Horario de atención:</strong> {detail.hours}
            </span>
          </p>
        </section>
      </main>
    </div>
  );
};
