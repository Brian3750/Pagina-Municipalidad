import React from 'react';
import atencionImage from '../assets/images/juzgado-atencion.jpg';
import votoImage from '../assets/images/juzgado-voto-obligatorio.jpg';
import { Clock, ExternalLink, FileText, Mail, MapPin, Phone, Scale, UserRound } from 'lucide-react';

const NOTIFICATION_EMAILS = [
  'notificacionjm@conchali.cl',
  'notificacionec@conchali.cl',
  'notificacioncr@conchali.cl',
  'notificacioniv@conchali.cl',
  'notificacionvc@conchali.cl',
  'notificacionfm@conchali.cl',
  'notificacionnf@conchali.cl',
  'notificaciongr@conchali.cl',
  'notificacioncc@conchali.cl',
  'notificacionrr@conchali.cl',
];

const TAG_FORMS = [
  {
    title: 'Dejar sin efecto multa · Formulario N° 1',
    url: 'https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fconchali.cl%2Fwp-content%2Fuploads%2F2025%2F09%2FFORMULARIO-N%25C2%25B01-SIN-EFECTO-MULTA-TAG.docx&wdOrigin=BROWSELINK',
    requirements: [
      'Presentar la solicitud por escrito.',
      'Acompañar fotocopia de la cédula de identidad.',
      'Acompañar todos los antecedentes que avalen lo señalado.',
    ],
  },
  {
    title: 'Rebaja a la multa · Formulario N° 2',
    url: 'https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fconchali.cl%2Fwp-content%2Fuploads%2F2025%2F09%2FFORMULARIO-N%25C2%25B02-REBAJA-TAG.docx&wdOrigin=BROWSELINK',
    requirements: [
      'Presentar la solicitud por escrito.',
      'Acompañar fotocopia de la cédula de identidad.',
      'Acompañar certificado de pago detallado emitido por la autopista denunciante.',
      'Si la multa está en el RMNP, acompañar certificado de Registro de Multas de Tránsito no pagadas, emitido por el Servicio de Registro Civil e Identificación.',
    ],
  },
  {
    title: 'Prescripción de multa · Formulario N° 3',
    url: 'https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fconchali.cl%2Fwp-content%2Fuploads%2F2025%2F09%2FFORMULARIO-N%25C2%25B03-PRESCRIPCION-TAG.docx&wdOrigin=BROWSELINK',
    requirements: [
      'Presentar la solicitud por escrito.',
      'Acompañar fotocopia de la cédula de identidad.',
      'Acompañar certificado de Registro de Multas de Tránsito no pagadas, emitido por el Servicio de Registro Civil e Identificación.',
    ],
  },
];

const CARD_CLASS = 'bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-6';
const HEADING_CLASS = 'font-display font-bold text-xl text-[#72019c] hc-text';
const BODY_CLASS = 'text-[15px] text-[#4A5568] hc-muted leading-relaxed';

export const JuzgadoPoliciaLocalView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-8">
    <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <article className={CARD_CLASS}>
        <div className="flex items-center gap-3 mb-4">
          <Phone className="w-6 h-6 text-[#72019c]" aria-hidden="true" />
          <h2 className={HEADING_CLASS}>Mesa de ayuda</h2>
        </div>
        <p className={`${BODY_CLASS} mb-4`}>
          Resuelve tus dudas por teléfono de lunes a viernes, entre las 08:30 y las 14:00 horas.
        </p>
        <a
          href="tel:+56999492500"
          className="inline-flex items-center gap-2 font-semibold text-[#72019c] hover:underline"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          +569 9949 2500
        </a>
        <p className={`${BODY_CLASS} mt-4`}>También puedes escribir a:</p>
        <a
          href="mailto:juzgado@conchali.cl"
          className="inline-flex items-center gap-2 font-semibold text-[#72019c] hover:underline break-all"
        >
          <Mail className="w-4 h-4" aria-hidden="true" />
          juzgado@conchali.cl
        </a>
      </article>

      <article className={CARD_CLASS}>
        <div className="flex items-center gap-3 mb-4">
          <Clock className="w-6 h-6 text-[#72019c]" aria-hidden="true" />
          <h2 className={HEADING_CLASS}>Horarios y buzón del tribunal</h2>
        </div>
        <div className={`${BODY_CLASS} space-y-3`}>
          <p><strong className="text-[#1A2332] hc-text">Público en general:</strong> lunes a viernes, de 08:30 a 14:00 horas.</p>
          <p><strong className="text-[#1A2332] hc-text">Abogados y procuradores:</strong> lunes a viernes, de 08:30 a 13:00 horas.</p>
          <p>
            El tribunal cuenta con un buzón electrónico ubicado en la portería del edificio donde funciona el Juzgado, en Av. Dorsal N° 1904, Conchalí.
          </p>
        </div>
      </article>
    </section>

    <section className={CARD_CLASS} aria-labelledby="notificaciones-heading">
      <div className="flex items-center gap-3 mb-4">
        <Mail className="w-6 h-6 text-[#72019c]" aria-hidden="true" />
        <h2 id="notificaciones-heading" className={HEADING_CLASS}>Correos de notificación</h2>
      </div>
      <p className={`${BODY_CLASS} mb-5`}>
        En cumplimiento de la Ley 21.241, estos correos están habilitados para notificar resoluciones:
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {NOTIFICATION_EMAILS.map((email) => (
          <span
            key={email}
            className="rounded-lg border border-[#DDE3EA] px-3 py-2.5 text-sm font-medium text-[#72019c] break-all"
          >
            {email}
          </span>
        ))}
      </div>
      <p className="mt-5 rounded-lg border border-amber-300 bg-amber-50 hc-surface px-4 py-3 text-sm font-semibold text-amber-900 hc-text">
        Estos correos son únicamente para notificaciones enviadas por el tribunal a las partes. No se reciben correos en estas direcciones.
      </p>
    </section>

    <section aria-labelledby="multas-tag-heading">
      <div className="flex items-center gap-3 mb-5">
        <FileText className="w-6 h-6 text-[#72019c]" aria-hidden="true" />
        <h2 id="multas-tag-heading" className={HEADING_CLASS}>Multas TAG</h2>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {TAG_FORMS.map((form) => (
          <article key={form.title} className={`${CARD_CLASS} flex flex-col`}>
            <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mb-3">
              {form.title}
            </h3>
            <ul className={`${BODY_CLASS} list-disc pl-5 space-y-2 flex-1`}>
              {form.requirements.map((requirement) => (
                <li key={requirement}>{requirement}</li>
              ))}
            </ul>
            <a
              href={form.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-5 font-semibold text-[#72019c] hover:underline"
            >
              Ver formulario
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>

      <article className={`${CARD_CLASS} mt-5`}>
        <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mb-3">
          Información importante y contactos TAG
        </h3>
        <ul className={`${BODY_CLASS} list-disc pl-5 space-y-2`}>
          <li>Los formularios pueden solicitarse en ventanilla o descargarse desde conchali.cl.</li>
          <li>Siempre debes señalar un correo electrónico y un número de contacto telefónico.</li>
          <li>Si la solicitud es de una empresa, debe acompañar mandato o personería.</li>
          <li>Las resoluciones se emitirán en un plazo máximo de 15 días hábiles.</li>
          <li>El tribunal no tramita solicitudes por correo electrónico. La tramitación es presencial; para recurrentes de regiones, se acepta carta certificada a Av. Dorsal N° 1904, Conchalí.</li>
          <li>
            El pago de multas TAG se realiza en{' '}
            <a href="https://conchali.cl/" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#72019c] hover:underline">
              conchali.cl
            </a>
            , en la sección Pago en línea, Pago de multas.
          </li>
        </ul>
        <figure className="mt-5 overflow-hidden rounded-xl border border-[#DDE3EA] max-w-3xl">
          <img
            src={atencionImage}
            alt="Funcionaria del Juzgado de Policía Local atendiendo a un vecino en el mesón de atención de público"
            className="w-full h-auto"
            loading="lazy"
          />
          <figcaption className="px-4 py-3 text-sm font-semibold text-[#72019c] hc-text">Atención de público</figcaption>
        </figure>
        <div className="mt-5 pt-4 border-t border-[#DDE3EA] flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8">
          <p className={BODY_CLASS}>
            <strong className="text-[#1A2332] hc-text">Fabián Meneses</strong> · Actuario TAG ·{' '}
            <a href="tel:+56228286355" className="font-semibold text-[#72019c] hover:underline">2 2828 6355</a>
          </p>
          <a href="mailto:tagjuzgado@conchali.cl" className="inline-flex items-center gap-2 font-semibold text-[#72019c] hover:underline">
            <Mail className="w-4 h-4" aria-hidden="true" />
            tagjuzgado@conchali.cl
          </a>
        </div>
      </article>
    </section>

    <section className={CARD_CLASS}>
      <div className="flex items-center gap-3 mb-4">
        <Scale className="w-6 h-6 text-[#72019c]" aria-hidden="true" />
        <h2 className={HEADING_CLASS}>Voto obligatorio</h2>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-6 lg:gap-8 items-start">
        <div className={`${BODY_CLASS} space-y-4`}>
          <p>
            Conforme al artículo 15 de la Constitución Política de la República: “El sufragio será obligatorio para los electores en todas las elecciones y plebiscitos…”.
          </p>
          <p>
            El artículo 142 establece: “El elector que no sufragare será penado con una multa a beneficio municipal de 0,5 a 3 unidades tributarias mensuales”.
          </p>
          <p>
            “No incurrirá en esta sanción el elector que haya dejado de cumplir su obligación por enfermedad, ausencia del país, encontrarse el día del plebiscito en un lugar situado a más de doscientos kilómetros de aquél en que se encontrare registrado su domicilio electoral o por otro impedimento grave, debidamente comprobado ante el juez competente…”.
          </p>
          <p>
            El denunciado puede presentar sus descargos por correo electrónico a{' '}
            <a href="mailto:voto.obligatorio@conchali.cl" className="font-semibold text-[#72019c] hover:underline">
              voto.obligatorio@conchali.cl
            </a>.
          </p>
          <div>
            <h3 className="font-semibold text-[#1A2332] hc-text mb-2">Documentos válidos</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>Constancia de encontrarse a más de 200 km, realizada ante Carabineros de Chile o Comisaría Virtual.</li>
              <li>Certificado o antecedentes médicos.</li>
              <li>Certificado de viajes emitido por el Departamento de Migración de la PDI.</li>
            </ul>
          </div>
          <p>
            <strong className="text-[#1A2332] hc-text">Actuaria:</strong> Marta Ulloa Fernández ·{' '}
            <a href="tel:+56228286354" className="font-semibold text-[#72019c] hover:underline">2 2828 6354</a>
          </p>
        </div>
        <figure className="overflow-hidden rounded-xl border border-[#DDE3EA]">
          <img
            src={votoImage}
            alt="Elector depositando su voto en la urna transparente de una mesa receptora de sufragios"
            className="w-full aspect-[16/9] object-cover"
          />
          <figcaption className="px-4 py-3 text-sm font-semibold text-[#72019c] hc-text">Voto obligatorio</figcaption>
        </figure>
      </div>
    </section>

    <section className="grid grid-cols-1 md:grid-cols-3 gap-6" aria-label="Autoridades del tribunal">
      <article className={CARD_CLASS}>
        <div className="flex items-center gap-3 mb-4">
          <UserRound className="w-6 h-6 text-[#72019c]" aria-hidden="true" />
          <h2 className={HEADING_CLASS}>Jueza titular</h2>
        </div>
        <p className={`${BODY_CLASS} font-semibold text-[#1A2332] hc-text`}>Sra. Adela Fuentealba Labbé</p>
        <p className={BODY_CLASS}>
          Teléfono: <a href="tel:+56228286361" className="font-semibold text-[#72019c] hover:underline">2 2828 6361</a>
        </p>
        <p className={`${BODY_CLASS} break-words`}>
          Correo: <a href="mailto:afuentealba@conchali.cl" className="font-semibold text-[#72019c] hover:underline">afuentealba@conchali.cl</a>
        </p>
        <p className={`${BODY_CLASS} mt-2 flex items-start gap-2`}>
          <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
          Tribunal: Av. Dorsal N° 1904, Conchalí.
        </p>
      </article>

      <article className={CARD_CLASS}>
        <div className="flex items-center gap-3 mb-4">
          <UserRound className="w-6 h-6 text-[#72019c]" aria-hidden="true" />
          <h2 className={HEADING_CLASS}>Secretaria abogada</h2>
        </div>
        <p className={`${BODY_CLASS} font-semibold text-[#1A2332] hc-text`}>Sra. Mónica Muñoz Bustos</p>
        <p className={BODY_CLASS}>
          Teléfono: <a href="tel:+56228286359" className="font-semibold text-[#72019c] hover:underline">2 2828 6359</a>
        </p>
        <p className={`${BODY_CLASS} break-words`}>
          Correo: <a href="mailto:mmunozb@conchali.cl" className="font-semibold text-[#72019c] hover:underline">mmunozb@conchali.cl</a>
        </p>
      </article>

      <article className={CARD_CLASS}>
        <div className="flex items-center gap-3 mb-4">
          <UserRound className="w-6 h-6 text-[#72019c]" aria-hidden="true" />
          <h2 className={HEADING_CLASS}>Oficial primera</h2>
        </div>
        <p className={`${BODY_CLASS} font-semibold text-[#1A2332] hc-text`}>Sra. Erika Cepeda Catalán</p>
        <p className={BODY_CLASS}>
          Teléfono: <a href="tel:+56228286360" className="font-semibold text-[#72019c] hover:underline">2 2828 6360</a>
        </p>
        <p className={`${BODY_CLASS} break-words`}>
          Correo: <a href="mailto:ecepeda@conchali.cl" className="font-semibold text-[#72019c] hover:underline">ecepeda@conchali.cl</a>
        </p>
      </article>
    </section>
  </div>
);
