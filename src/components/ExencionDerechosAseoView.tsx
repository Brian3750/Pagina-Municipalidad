import React from 'react';
import { ChevronDown } from 'lucide-react';

interface ExemptionCategory {
  title: string;
  description?: string;
  documents: string[];
  note?: string;
}

const EXEMPTION_CATEGORIES: ExemptionCategory[] = [
  {
    title: 'RSH hasta el 80% de vulnerabilidad (letra A)',
    documents: [
      'Cédula de identidad por ambos lados.',
      'Copia del Registro Social de Hogares (RSH) del año en curso, con una antigüedad no superior a 2 meses.',
      'Declaración jurada simple letra A.',
      'Rol predial con escritura de la propiedad o certificado de avalúo fiscal detallado.',
    ],
  },
  {
    title: 'Enfermedades catastróficas (letra B)',
    documents: [
      'Cédula de identidad por ambos lados.',
      'Certificado de residencia emitido por la Junta de Vecinos (o una cuenta a su nombre) o RSH.',
      'Certificado médico emitido por una institución de salud pública o privada. No se aceptan recetas médicas.',
      'Informe social emitido por la municipalidad o por un trabajador social de una institución médica pública o privada.',
      'Rol predial con escritura de la propiedad o certificado de avalúo fiscal detallado.',
      'Declaración jurada simple letra B.',
    ],
  },
  {
    title: 'Jefes de hogar jubilados, pensionados o montepiados (letra C)',
    description:
      'Propietarios, usufructuarios, arrendatarios o meros tenedores de inmuebles que acrediten, mediante declaración jurada simple, esta condición y que sus ingresos sean iguales o inferiores a dos ingresos mínimos mensuales para trabajadores menores de 18 años y mayores de 65 años.',
    documents: [
      'Cédula de identidad por ambos lados.',
      'Certificado de residencia emitido por la Junta de Vecinos (o una cuenta a su nombre).',
      'Última liquidación de pago (mes anterior al momento de presentar la solicitud).',
      'Rol predial con escritura de la propiedad o certificado de avalúo fiscal detallado.',
      'Declaración jurada simple letra C.',
    ],
    note:
      'Si cobra jubilación o pensión por Servipag, debe adjuntar certificado de liquidación de pensión de la AFP u otra entidad bancaria responsable del pago.',
  },
  {
    title: 'Cesantes (letra D)',
    documents: [
      'Cédula de identidad por ambos lados.',
      'Certificado de residencia emitido por la Junta de Vecinos (o una cuenta a su nombre).',
      'Certificado de cobro del seguro de cesantía emitido por la AFC o certificado de las últimas 12 cotizaciones sin movimiento de AFP.',
      'Declaración jurada simple letra D.',
      'Rol predial con escritura de la propiedad o certificado de avalúo fiscal detallado.',
    ],
  },
];

export const ExencionDerechosAseoView: React.FC = () => (
  <main className="max-w-[1000px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-6">
    <section className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-8 space-y-4">
      <h2 className="font-display font-bold text-xl text-[#72019c] hc-text">
        Exención del derecho de aseo
      </h2>
      <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        Las propiedades que pagan el impuesto territorial (contribuciones) pagan en conjunto el derecho de aseo, en la Tesorería General de la República.
      </p>
      <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        La exención es una solicitud que pueden presentar las personas propietarias, arrendatarias o meras tenedoras de la vivienda, de acuerdo con lo establecido en la Ordenanza comunal para determinar la tarifa de aseo y sus exenciones.
      </p>
      <p className="rounded-lg bg-[#F4F6F9] hc-surface border-l-4 border-[#72019c] p-4 text-[15px] text-[#1A2332] hc-text leading-relaxed">
        El trámite es presencial y personal. Debe realizarse cada año entre el mes de mayo y el último día hábil de diciembre, en horario hábil.
      </p>
      <p className="font-semibold text-[#72019c] hc-text">
        Las viviendas cuyo avalúo fiscal sea inferior a 225 UTM no pagan el derecho de aseo municipal.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="font-display font-bold text-xl text-[#72019c] hc-text">
        Documentos que deben presentarse según la condición
      </h2>
      {EXEMPTION_CATEGORIES.map((category) => (
        <details
          key={category.title}
          className="group bg-white hc-card rounded-xl border border-[#DDE3EA] overflow-hidden"
        >
          <summary className="list-none cursor-pointer p-5 flex items-center justify-between gap-3 font-semibold text-[#72019c] hc-text">
            {category.title}
            <ChevronDown
              className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="px-5 pb-5 space-y-4">
            {category.description && (
              <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed">
                {category.description}
              </p>
            )}
            <ol className="list-decimal pl-5 space-y-2 text-[15px] text-[#4A5568] hc-muted leading-relaxed">
              {category.documents.map((document) => <li key={document}>{document}</li>)}
            </ol>
            {category.note && (
              <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed">
                <strong className="text-[#1A2332] hc-text">Importante:</strong> {category.note}
              </p>
            )}
          </div>
        </details>
      ))}
    </section>
  </main>
);
