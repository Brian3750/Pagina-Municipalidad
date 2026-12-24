import React from 'react';
import {
  ChevronDown,
  ClipboardList,
  Clock,
  CarFront,
  Download,
  ExternalLink,
  FileText,
  Info,
  Link2,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
} from 'lucide-react';
import portadaImage from '../assets/images/circulacion-portada.jpg';
import atencionImage from '../assets/images/circulacion-atencion.jpg';
import { ColorStrip } from './ColorStrip';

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

const SECTIONS = [
  { id: 'pc-que-es', label: 'Permiso de Circulación' },
  { id: 'pc-primer', label: 'Primer permiso' },
  { id: 'pc-renovacion', label: 'Renovación' },
  { id: 'pc-otros', label: 'Otros trámites' },
  { id: 'pc-enlaces', label: 'Documentos y pago' },
];

const CARD = 'bg-white hc-card rounded-2xl border border-[#DDE3EA] shadow-sm';
const H2 = 'font-display font-bold text-2xl text-[#72019c] hc-text';
const BODY = 'text-[15px] text-[#4A5568] hc-muted leading-relaxed';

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

const ProcedureAccordion: React.FC<{ procedure: PermitProcedure }> = ({ procedure }) => (
  <details className={`group ${CARD} overflow-hidden`}>
    <summary className="list-none cursor-pointer p-5 sm:p-6 flex items-center justify-between gap-3 font-display font-bold text-lg text-[#72019c] hc-text">
      {procedure.title}
      <ChevronDown className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
    </summary>
    <div className="px-5 sm:px-6 pb-6 space-y-4">
      {procedure.description && <p className={BODY}>{procedure.description}</p>}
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

export const PermisoCirculacionView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-12">
    {/* Portada */}
    <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Permisos de Circulación">
      <img
        src={portadaImage}
        alt="Una funcionaria de la Dirección de Tránsito atiende a un vecino frente al lienzo de Permiso de Circulación, delante de la Municipalidad de Conchalí"
        className="w-full h-[400px] sm:h-[540px] object-cover object-[center_30%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a003d]/95 via-[#4b0069]/55 to-transparent" aria-hidden="true" />
      <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
      <div className="absolute inset-x-0 bottom-[14px] p-5 sm:p-8 text-white">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/80 mb-2">Trámites y Pagos Municipales · Dirección de Tránsito</p>
        <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-3">Permisos de Circulación</h2>
        <p className="flex items-start gap-2 text-sm sm:text-base text-white/90 mb-5">
          <CarFront className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          Primer permiso · Renovación · Exención Ley 18.440 · REMUCAR
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={CIRCULATION_PAYMENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#72019c] hover:bg-[#F4F6F9]"
          >
            Permiso de circulación aquí <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => goTo('pc-primer')}
            className="inline-flex items-center gap-2 rounded-lg border border-white/80 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/15 cursor-pointer"
          >
            <ClipboardList className="w-4 h-4" aria-hidden="true" /> Ver requisitos
          </button>
        </div>
      </div>
    </section>

    {/* Accesos rápidos */}
    <nav aria-label="Secciones de la página" className="flex flex-wrap gap-2 -mt-6">
      {SECTIONS.map((s) => (
        <button
          key={s.id}
          type="button"
          onClick={() => goTo(s.id)}
          className="rounded-full border border-[#DDE3EA] hc-card bg-white px-4 py-2 text-sm font-semibold text-[#72019c] hover:bg-[#F4F6F9] cursor-pointer"
        >
          {s.label}
        </button>
      ))}
    </nav>

    {/* Resumen */}
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <Clock className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Atención</h3>
        </div>
        <p className={BODY}>Lunes a viernes, 08:45 a 14:00 horas.</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <Phone className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Teléfonos</h3>
        </div>
        <p className={BODY}>+56 228 286 225</p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <Mail className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Email</h3>
        </div>
        <p className={BODY}>
          <a className="text-[#72019c] underline break-all" href="mailto:mramireza@conchali.cl">mramireza@conchali.cl</a>
        </p>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <MapPin className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Dirección</h3>
        </div>
        <p className={BODY}>Av. Independencia 3499, Conchalí.</p>
      </article>
    </section>

    {/* Qué es */}
    <section aria-labelledby="pc-que-es" className="scroll-mt-24">
      <SectionTitle icon={Info} id="pc-que-es">Trámites y requisitos para la obtención de permisos de circulación</SectionTitle>
      <article className={`${CARD} overflow-hidden grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]`}>
        <div className="p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <p className="font-display font-bold text-lg text-[#72019c] hc-text">
            El Permiso de Circulación es el impuesto anual que deben pagar todos los dueños de vehículos motorizados en nuestro país.
          </p>
          <p className={BODY}>
            En la Municipalidad de Conchalí buscamos facilitar este proceso y hacerlo más cómodo. Si cuenta con un certificado de homologación, comuníquese con Marcelo Ramirez Andrade, Encargado de Permiso de Circulación.
          </p>
        </div>
        <figure className="relative min-h-[320px]">
          <img
            src={atencionImage}
            alt="Una funcionaria municipal revisa los documentos de un vecino en el mesón de atención de Permisos de Circulación"
            className="absolute inset-0 h-full w-full object-cover object-[40%_center]"
            loading="lazy"
          />
        </figure>
      </article>
    </section>

    {/* Primer permiso */}
    <section aria-labelledby="pc-primer" className="scroll-mt-24">
      <SectionTitle icon={CarFront} id="pc-primer">Obtención del primer Permiso de Circulación</SectionTitle>
      <div className="space-y-4">
        {FIRST_PERMIT_PROCEDURES.map((procedure) => (
          <ProcedureAccordion key={procedure.title} procedure={procedure} />
        ))}
      </div>
    </section>

    {/* Renovación */}
    <section aria-labelledby="pc-renovacion" className="scroll-mt-24">
      <SectionTitle icon={RefreshCw} id="pc-renovacion">Renovación de permisos de circulación</SectionTitle>
      <div className="space-y-4">
        {RENEWAL_PROCEDURES.map((procedure) => (
          <ProcedureAccordion key={procedure.title} procedure={procedure} />
        ))}
      </div>
    </section>

    {/* Otros trámites */}
    <section aria-labelledby="pc-otros" className="scroll-mt-24">
      <SectionTitle icon={FileText} id="pc-otros">Otros trámites</SectionTitle>
      <div className="space-y-4">
        {OTHER_PROCEDURES.map((procedure) => (
          <ProcedureAccordion key={procedure.title} procedure={procedure} />
        ))}
      </div>
    </section>

    {/* Enlaces */}
    <section aria-labelledby="pc-enlaces" className="scroll-mt-24">
      <SectionTitle icon={Link2} id="pc-enlaces">Documentos y pago</SectionTitle>
      <div className="flex flex-col sm:flex-row flex-wrap gap-3">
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
      </div>
    </section>
  </div>
);
