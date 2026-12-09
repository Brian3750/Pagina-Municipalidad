import React from 'react';
import { MapPin } from 'lucide-react';

const SERVICES = [
  'Consultas y tratamientos para perros y gatos.',
  'Vacunas: óctuple, antirrábica y triple felina.',
  'Esterilización de machos y hembras.',
  'Implantación de microchip.',
  'Eutanasia.',
];

const REQUIREMENTS = [
  'Nombre y apellidos de la persona solicitante.',
  'Dirección y comprobante de residencia en la comuna.',
  'La solicitud debe indicar claramente el requerimiento y contar con la firma de la persona solicitante.',
  'Para realizar el trámite, la persona solicitante debe ser dueña de la mascota.',
];

export const AtencionVeterinariaMunicipalView: React.FC = () => (
  <div className="max-w-[1000px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-6">
    <section className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-8">
      <h2 className="font-display font-bold text-xl text-[#72019c] hc-text mb-4">
        Servicios veterinarios
      </h2>
      <ul className="list-disc pl-5 space-y-2 text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        {SERVICES.map((service) => <li key={service}>{service}</li>)}
      </ul>
    </section>

    <section className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-8">
      <h2 className="font-display font-bold text-xl text-[#72019c] hc-text mb-4">
        Requisitos y antecedentes
      </h2>
      <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed mb-3">
        Ingresar o enviar la solicitud a través de OPIR, señalando:
      </p>
      <ul className="list-disc pl-5 space-y-2 text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        {REQUIREMENTS.map((requirement) => <li key={requirement}>{requirement}</li>)}
      </ul>

      <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mt-6 mb-2">
        Trámite en línea
      </h3>
      <p className="text-[15px] text-[#4A5568] hc-muted">No aplicable.</p>

      <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mt-6 mb-2">
        Trámites a realizar o etapas
      </h3>
      <ol className="list-decimal pl-5 space-y-2 text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        <li>Presentar el formulario de solicitud de atención de OPIR en Zoonosis.</li>
        <li>La solicitud se agenda de forma presencial o se envía una carta certificada por correo electrónico, indicando el resultado de la evaluación del requerimiento.</li>
      </ol>
    </section>

    <section className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-8 space-y-4">
      <p className="text-[15px] text-[#4A5568] hc-muted">
        <strong className="text-[#1A2332] hc-text">Valor:</strong> Conforme a lo establecido en la Ordenanza Municipal.
      </p>
      <p className="flex items-start gap-2 text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
        <span> 
          <strong className="text-[#1A2332] hc-text">Lugar:</strong> Ingreso de solicitud en Av. Independencia 3499, Conchalí. Atención presencial en Zoonosis de DIMAO, La Palmilla 3673, Conchalí.
        </span>
      </p>
    </section>
  </div>
);
