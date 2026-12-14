import React from 'react';
import { ArrowLeft, ChevronDown, Clock, Download, ExternalLink, FileText, Mail, MapPin, Phone } from 'lucide-react';
import type { PageId } from '../types/portal';

const DECLARATION_PDF = new URL(
  '../assets/documents/tramites/declaracion-jurada-ley-18440-conchali.pdf',
  import.meta.url,
).href;

const SOAP_URL =
  'https://www.comparaonline.cl/seguro-obligatorio-soap?gclid=CjwKCAiAo4OQBhBBEiwA5KWu_0A4UdTH0Sda0pMT0XsUwgdyOCO7_VZYXGyRuABMxwyfSeEQhmJX1xoCNK0QAvD_BwE';
const CIRCULATION_PAYMENT_URL = 'https://portalpagos.smc.cl/CONCHALI/PV/Inicio';

interface PermitProcedure {
  title: string;
  description?: string;
  requirements?: string[];
  costs?: string[];
  notes?: string[];
}

const FIRST_PERMIT_PROCEDURES: PermitProcedure[] = [
  {
    title: 'Automóviles, camionetas, station wagon y furgones',
    requirements: [
      'Inscripción en el Registro Civil, servicio en el que se obtienen las placas patentes.',
      'Factura o documentación de Aduana, si es una importación directa.',
      'Seguro Obligatorio con vigencia al año siguiente de la obtención del Permiso de Circulación.',
      'Certificado de Homologación, entregado por la automotora al momento de la compra del vehículo.',
    ],
    costs: [
      'El primer permiso se calcula sobre el valor neto y la fecha de factura, pagando proporcionalmente por los meses que restan del año calendario.',
      'El segundo permiso, para vehículos facturados entre septiembre y diciembre del año anterior, se paga sobre el total de la factura (valor neto con IVA incluido), menos un descuento del 5%.',
      'El segundo permiso, para vehículos facturados antes de septiembre del año anterior, se paga de acuerdo con la tasación publicada anualmente por el Servicio de Impuestos Internos (SII) en el Diario Oficial.',
      'El tercer permiso y los posteriores se pagan de acuerdo con la tasación publicada anualmente por el SII en el Diario Oficial.',
    ],
    notes: [
      'El período de obtención del Permiso de Circulación se mantiene vigente durante todo el año, sujeto a multas y condiciones de pago disponibles.',
    ],
  },
  {
    title: 'Camiones, maquinarias agrícolas, tractocamiones, remolques y semirremolques',
    requirements: [
      'Inscripción en el Registro Civil, servicio en el que se obtienen las placas patentes.',
      'Factura o documentación de Aduana, si es una importación directa.',
      'Seguro Obligatorio con vigencia al año siguiente de la obtención del Permiso de Circulación.',
      'Certificado de Revisión Técnica y emisiones contaminantes.',
      'Certificado de cumplimiento de norma DS 211/91 o 54.',
    ],
    costs: [
      'De 2 a 5 toneladas: 1 UTM.',
      'De 5 a 10 toneladas: 2 UTM.',
      'Sobre 10 toneladas: 3 UTM.',
      'De 2 a 5 toneladas: ½ UTM.',
      'De 5 a 10 toneladas: 1 UTM.',
      'Sobre 10 toneladas: 1½ UTM.',
    ],
    notes: [
      'El valor anual se paga proporcionalmente.',
      'El período de obtención del Permiso de Circulación se mantiene vigente durante todo el año, sujeto a multas y condiciones de pago disponibles.',
    ],
  },
];

const PRIVATE_VEHICLE_REQUIREMENTS = [
  'El Permiso de Circulación del año anterior debe estar pagado en su totalidad. De lo contrario, se debe saldar lo adeudado en el municipio donde se realizó la tramitación, según el artículo 16 del DFL N° 3.063, Ley de Rentas Municipales.',
  'Seguro Obligatorio de Accidentes Personales (SOAP) vigente, bajo el artículo 20 de la Ley N° 18.490, con vencimiento a la fecha del Permiso de Circulación.',
  'Copia de la Revisión Técnica y Análisis de Gases vigente, emitida por la municipalidad.',
  'Certificado de domicilio, en caso de necesitar un cambio en el nombre o modificar alguna característica del vehículo. El padrón es emitido por el Registro Civil.',
  'Las multas de tránsito no pagadas que figuren en el Registro Civil se deben saldar al pagar el permiso, según el artículo 24 de la Ley N° 18.287 y el artículo 10 del Decreto N° 61 de 2008.',
];

const OTHER_COMMUNE_REQUIREMENTS = [
  'El Permiso de Circulación del año anterior debe estar pagado en su totalidad. De lo contrario, se debe saldar lo adeudado en el municipio donde se realizó la tramitación, según el artículo 16 del DFL N° 3.063, Ley de Rentas Municipales.',
  'Seguro Obligatorio de Accidentes Personales (SOAP) vigente, bajo el artículo 20 de la Ley N° 18.490, con vencimiento a la fecha del Permiso de Circulación.',
  'Copia de la Revisión Técnica y Análisis de Gases o copia de la Homologación vigente, emitida por la municipalidad.',
  'Certificado de domicilio, en caso de necesitar un cambio en el nombre o modificar alguna característica del vehículo. El padrón es emitido por el Registro Civil.',
  'Presentar factura si el vehículo es de fabricación del año y no pertenece a la Municipalidad de Conchalí.',
  'Las multas de tránsito no pagadas que figuren en el Registro Civil se deben saldar al pagar el permiso, según el artículo 24 de la Ley N° 18.287 y el artículo 10 del Decreto N° 61 de 2008.',
];

const PUBLIC_TRANSPORT_REQUIREMENTS = [
  'El Permiso de Circulación del año anterior debe estar pagado en su totalidad. De lo contrario, se debe saldar lo adeudado en el municipio donde se realizó la tramitación, según el artículo 16 del DFL N° 3.063, Ley de Rentas Municipales.',
  'Seguro Obligatorio de Accidentes Personales (SOAP) vigente, bajo el artículo 20 de la Ley N° 18.490, con vencimiento a la fecha del Permiso de Circulación.',
  'Copia de la Revisión Técnica y Análisis de Gases o copia de la Homologación vigente, emitida por la municipalidad.',
  'Certificado de domicilio, en caso de necesitar un cambio en el nombre o modificar alguna característica del vehículo. El padrón es emitido por el Registro Civil.',
  'Las multas de tránsito no pagadas que figuren en el Registro Civil se deben saldar al pagar el permiso, según el artículo 24 de la Ley N° 18.287 y el artículo 10 del Decreto N° 61 de 2008.',
  'Fotocopia del Certificado de revisión de Taxímetro, cuando corresponda.',
];

const HEAVY_VEHICLE_REQUIREMENTS = [
  'El Permiso de Circulación del año anterior debe estar pagado en su totalidad. De lo contrario, se debe saldar lo adeudado en el municipio donde se realizó la tramitación, según el artículo 16 del DFL N° 3.063, Ley de Rentas Municipales.',
  'Seguro Obligatorio de Accidentes Personales (SOAP) vigente, bajo el artículo 20 de la Ley N° 18.490, con vencimiento a la fecha del Permiso de Circulación.',
  'Copia de la Revisión Técnica y Análisis de Gases o copia de la Homologación vigente, emitida por la municipalidad.',
  'Certificado de domicilio, en caso de necesitar un cambio en el nombre o modificar alguna característica del vehículo. El padrón es emitido por el Registro Civil.',
  'Las multas de tránsito no pagadas que figuren en el Registro Civil se deben saldar al pagar el permiso, según el artículo 24 de la Ley N° 18.287 y el artículo 10 del Decreto N° 61 de 2008.',
];

const HEAVY_VEHICLE_COSTS = [
  'De 2 a 5 toneladas: 1 UTM.',
  'De 5 a 10 toneladas: 2 UTM.',
  'Sobre 10 toneladas: 3 UTM.',
  'De 2 a 5 toneladas: ½ UTM.',
  'De 5 a 10 toneladas: 1 UTM.',
  'Sobre 10 toneladas: 1½ UTM.',
  'El valor anual se paga proporcionalmente.',
];

const RENEWAL_PROCEDURES: PermitProcedure[] = [
  {
    title: 'Vehículos particulares',
    requirements: PRIVATE_VEHICLE_REQUIREMENTS,
    notes: [
      'El período habitual de renovación es marzo. También se puede obtener durante todo el año, con los recargos legales estipulados por la ley.',
    ],
  },
  {
    title: 'Permiso anterior emitido por otra comuna',
    requirements: OTHER_COMMUNE_REQUIREMENTS,
    costs: [
      'El valor a pagar por cada vehículo depende de la tasación fiscal que publica el Servicio de Impuestos Internos durante enero de cada año.',
    ],
    notes: [
      'El período habitual de renovación es marzo. También se puede obtener durante todo el año, con los recargos legales estipulados por la ley.',
      'En marzo se implementan módulos de atención en puntos estratégicos de la comuna y móviles de atención a empresas.',
    ],
  },
  {
    title: 'Taxi básico, colectivo, ejecutivo, microbuses y furgones escolares',
    requirements: PUBLIC_TRANSPORT_REQUIREMENTS,
    costs: ['Costo: 1 UTM.'],
    notes: [
      'El período habitual de renovación es mayo. También se puede obtener durante todo el año, con los recargos legales estipulados por la ley.',
      'El aviso de no circulación para taxis no puede exceder un año; debe renovarse antes del 31 de diciembre del año siguiente.',
      'Si el Permiso de Circulación como taxi no se renueva durante 2 años calendario consecutivos, caduca el derecho de taxi en cualquiera de sus modalidades.',
      'Sólo por renovación de material se puede ingresar un taxi nuevo en reemplazo de uno antiguo con Permiso de Circulación de taxi inscrito en el Ministerio de Transporte. La renovación se realiza en el municipio donde tenía el permiso el vehículo saliente.',
    ],
  },
  {
    title: 'Camiones, maquinarias agrícolas, tractocamiones, remolques y semirremolques',
    requirements: HEAVY_VEHICLE_REQUIREMENTS,
    costs: HEAVY_VEHICLE_COSTS,
    notes: [
      'El período habitual de renovación es septiembre. También se puede obtener durante todo el año, con los recargos legales estipulados por la ley.',
    ],
  },
];

const OTHER_PROCEDURES: PermitProcedure[] = [
  {
    title: 'Exención de pago de la Ley N° 18.440',
    description:
      'Exime del pago anual del Permiso de Circulación. El vehículo debe pertenecer al Registro Comunal de Conchalí y se debe completar el formulario cada año. El formulario se encuentra disponible en el Departamento de Permisos de Circulación.',
    notes: ['La Declaración vence el 30 de noviembre de cada año.'],
  },
  {
    title: 'Registro Municipal de Carros de Arrastre (REMUCAR)',
    requirements: [
      'Nombre y apellidos completos del propietario.',
      'Cédula de identidad del propietario.',
      'Tener domicilio en la comuna de Conchalí.',
      'Factura del carro de arrastre.',
      'Si el carro de arrastre es hechizo, presentar declaración jurada ante notario con sus características: modelo, color, capacidad de carga, número de ejes y ruedas por eje, y año de fabricación. Para cargas superiores a 750 kg se exige incorporar freno.',
    ],
    costs: ['Costo: 50% UTM.'],
  },
];

const LIST_CLASS = 'list-disc pl-5 space-y-2 text-[15px] text-[#4A5568] hc-muted leading-relaxed';

const ProcedureAccordion: React.FC<{ procedure: PermitProcedure }> = ({ procedure }) => (
  <details className="group bg-white hc-card rounded-xl border border-[#DDE3EA] overflow-hidden">
    <summary className="list-none cursor-pointer p-5 flex items-center justify-between gap-3 font-semibold text-[#72019c] hc-text">
      {procedure.title}
      <ChevronDown className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
    </summary>
    <div className="px-5 pb-5 space-y-4">
      {procedure.description && (
        <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed">{procedure.description}</p>
      )}
      {procedure.requirements && (
        <div>
          <h4 className="font-semibold text-[#1A2332] hc-text mb-2">Requisitos</h4>
          <ul className={LIST_CLASS}>
            {procedure.requirements.map((requirement) => <li key={requirement}>{requirement}</li>)}
          </ul>
        </div>
      )}
      {procedure.costs && (
        <div>
          <h4 className="font-semibold text-[#1A2332] hc-text mb-2">Valor</h4>
          <ul className={LIST_CLASS}>
            {procedure.costs.map((cost) => <li key={cost}>{cost}</li>)}
          </ul>
        </div>
      )}
      {procedure.notes && (
        <div>
          <h4 className="font-semibold text-[#1A2332] hc-text mb-2">Importante</h4>
          <ul className={LIST_CLASS}>
            {procedure.notes.map((note) => <li key={note}>{note}</li>)}
          </ul>
        </div>
      )}
    </div>
  </details>
);

interface PermisoCirculacionViewProps {
  onNavigate: (page: PageId) => void;
}

export const PermisoCirculacionView: React.FC<PermisoCirculacionViewProps> = ({ onNavigate }) => (
  <div>
    <header className="max-w-[960px] mx-4 sm:mx-auto mt-5 rounded-xl bg-[#72019c] text-white py-4">
      <div className="px-5 space-y-2">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#E4D6ED]">Trámites y Pagos Municipales</p>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-balance">
              Trámites y requisitos para la obtención de permisos de circulación
            </h1>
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
          El Permiso de Circulación es el impuesto anual que deben pagar todos los dueños de vehículos motorizados en nuestro país.
        </p>
      </div>
    </header>

    <main className="max-w-[1100px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-8">
      <section className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-8 space-y-4">
        <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed">
          En la Municipalidad de Conchalí buscamos facilitar este proceso y hacerlo más cómodo. Si cuenta con un certificado de homologación, comuníquese con Marcelo Ramirez Andrade, Encargado de Permiso de Circulación.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <p className="text-sm text-[#4A5568] hc-muted"><Clock className="inline w-4 h-4 mr-1 text-[#72019c]" aria-hidden="true" /><strong className="text-[#1A2332] hc-text">Atención:</strong><br />Lunes a viernes, 08:45 a 14:00 horas.</p>
          <p className="text-sm text-[#4A5568] hc-muted"><Phone className="inline w-4 h-4 mr-1 text-[#72019c]" aria-hidden="true" /><strong className="text-[#1A2332] hc-text">Teléfonos:</strong><br />+56 228 286 225</p>
          <p className="text-sm text-[#4A5568] hc-muted"><Mail className="inline w-4 h-4 mr-1 text-[#72019c]" aria-hidden="true" /><strong className="text-[#1A2332] hc-text">Email:</strong><br /><a className="text-[#72019c] underline" href="mailto:mramireza@conchali.cl">mramireza@conchali.cl</a></p>
          <p className="text-sm text-[#4A5568] hc-muted"><MapPin className="inline w-4 h-4 mr-1 text-[#72019c]" aria-hidden="true" /><strong className="text-[#1A2332] hc-text">Dirección:</strong><br />Av. Independencia 3499, Conchalí.</p>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl sm:text-2xl text-[#72019c] hc-text">
          Obtención del primer Permiso de Circulación
        </h2>
        {FIRST_PERMIT_PROCEDURES.map((procedure) => (
          <ProcedureAccordion key={procedure.title} procedure={procedure} />
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl sm:text-2xl text-[#72019c] hc-text">
          Renovación de permisos de circulación
        </h2>
        {RENEWAL_PROCEDURES.map((procedure) => (
          <ProcedureAccordion key={procedure.title} procedure={procedure} />
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl sm:text-2xl text-[#72019c] hc-text">
          Otros trámites
        </h2>
        {OTHER_PROCEDURES.map((procedure) => (
          <ProcedureAccordion key={procedure.title} procedure={procedure} />
        ))}
      </section>

      <section className="flex flex-col sm:flex-row flex-wrap gap-3">
        <a
          href={DECLARATION_PDF}
          download="declaracion-jurada-ley-18440-conchali.pdf"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#72019c] px-4 py-2.5 font-semibold text-white hc-btn-primary"
        >
          <FileText className="w-4 h-4" aria-hidden="true" />
          Descargar declaración jurada
          <Download className="w-4 h-4" aria-hidden="true" />
        </a>
        <a
          href={SOAP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#72019c] px-4 py-2.5 font-semibold text-[#72019c] hc-text"
        >
          Obtén tu SOAP aquí
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
        <a
          href={CIRCULATION_PAYMENT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#237A3B] px-4 py-2.5 font-semibold text-white hc-btn-primary"
        >
          Permiso de circulación aquí
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </section>
    </main>
  </div>
);
