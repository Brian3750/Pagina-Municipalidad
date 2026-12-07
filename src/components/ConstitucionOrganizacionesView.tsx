import React from 'react';
import { MapPin } from 'lucide-react';

const REQUIREMENTS = [
  'Acta de la Asamblea Constitutiva celebrada ante un ministro de fe (notario, oficial del Registro Civil o funcionario municipal designado por el alcalde), donde conste la aprobación de los estatutos y la elección del directorio provisional.',
  'Nómina e individualización de las personas asistentes a la asamblea, libro de actas y libro de socios.',
  'Declaraciones juradas de las candidaturas al directorio provisional y de quienes integran la organización comunitaria.',
  'Cédula de identidad vigente.',
];

const STEPS = [
  'Ingresar el acta de la Asamblea Constitutiva junto con los estatutos, la nómina e individualización de asistentes y las declaraciones juradas de las candidaturas al directorio provisional.',
  'La Secretaría Municipal revisa los documentos y luego los remite al Departamento Jurídico para su revisión legal.',
  'El Departamento Jurídico dispone de 30 días desde la fecha de ingreso para formular observaciones, si corresponde.',
  'Las observaciones se notifican personalmente o por carta certificada al presidente del directorio provisional.',
  'Ingresar el acta de la asamblea con las observaciones subsanadas dentro de los 90 días siguientes a su notificación. Si no se subsanan dentro del plazo, caduca la personalidad jurídica.',
  'La Secretaría Municipal actualiza el registro y deja constancia de la subsanación de las observaciones.',
  'La Secretaría Municipal ingresa los documentos al Registro Civil, entidad que actualiza o modifica los datos o el directorio de la organización para que pueda obtenerse el certificado de vigencia.',
];

export const ConstitucionOrganizacionesView: React.FC = () => (
  <div className="max-w-[1000px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-6">
    <article className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-8">
      <h2 className="font-display font-bold text-xl sm:text-2xl text-[#72019c] hc-text mb-4">
        Constitución de Organizaciones
      </h2>
      <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        Servicio mediante el cual se puede obtener personalidad jurídica para una organización comunitaria funcional, constituida por al menos 15 personas mayores de 15 años y domiciliadas en la comuna de Conchalí; o para una organización comunitaria de carácter territorial (Junta de Vecinos), constituida por 200 vecinos y vecinas de al menos 14 años de edad que residan en la respectiva unidad vecinal.
      </p>
    </article>

    <section className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-8">
      <h2 className="font-display font-bold text-xl text-[#72019c] hc-text mb-4">
        Requisitos y antecedentes
      </h2>
      <ol className="list-decimal pl-5 space-y-3 text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        {REQUIREMENTS.map((requirement) => <li key={requirement}>{requirement}</li>)}
      </ol>

      <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mt-7 mb-3">
        Trámite en línea
      </h3>
      <p className="text-[15px] text-[#4A5568] hc-muted">No aplicable.</p>

      <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mt-7 mb-3">
        Trámites a realizar o etapas
      </h3>
      <ol className="list-decimal pl-5 space-y-3 text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        {STEPS.map((step) => <li key={step}>{step}</li>)}
      </ol>
    </section>

    <section className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-8 space-y-4">
      <p className="text-[15px] text-[#4A5568] hc-muted">
        <strong className="text-[#1A2332] hc-text">Valor:</strong> Gratis.
      </p>
      <p className="flex items-start gap-2 text-[15px] text-[#4A5568] hc-muted">
        <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
        <span><strong className="text-[#1A2332] hc-text">Lugar:</strong> Secretaría Municipal, Av. Independencia 3499, Conchalí.</span>
      </p>
      <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        <strong className="text-[#1A2332] hc-text">Información complementaria:</strong> Decreto 58, que fija el texto refundido, coordinado y sistematizado de la Ley N° 19.418 sobre juntas de vecinos y demás organizaciones comunitarias.
      </p>
    </section>
  </div>
);
