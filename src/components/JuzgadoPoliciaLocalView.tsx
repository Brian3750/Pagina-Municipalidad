import React from 'react';
import {
  Check,
  Clock,
  ExternalLink,
  FileCheck2,
  FileText,
  Info,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Plane,
  Scale,
  Stethoscope,
  Inbox,
} from 'lucide-react';
import edificioImage from '../assets/images/juzgado-edificio.jpg';
import atencionImage from '../assets/images/juzgado-atencion.jpg';
import votoImage from '../assets/images/juzgado-voto-obligatorio.jpg';
import { ColorStrip } from './ColorStrip';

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
    number: 1,
    title: 'Dejar sin efecto multa',
    url: 'https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fconchali.cl%2Fwp-content%2Fuploads%2F2025%2F09%2FFORMULARIO-N%25C2%25B01-SIN-EFECTO-MULTA-TAG.docx&wdOrigin=BROWSELINK',
    requirements: [
      'Presentar la solicitud por escrito.',
      'Acompañar fotocopia de la cédula de identidad.',
      'Acompañar todos los antecedentes que avalen lo señalado.',
    ],
  },
  {
    number: 2,
    title: 'Rebaja a la multa',
    url: 'https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fconchali.cl%2Fwp-content%2Fuploads%2F2025%2F09%2FFORMULARIO-N%25C2%25B02-REBAJA-TAG.docx&wdOrigin=BROWSELINK',
    requirements: [
      'Presentar la solicitud por escrito.',
      'Acompañar fotocopia de la cédula de identidad.',
      'Acompañar certificado de pago detallado emitido por la autopista denunciante.',
      'Si la multa está en el RMNP, acompañar certificado de Registro de Multas de Tránsito no pagadas, emitido por el Servicio de Registro Civil e Identificación.',
    ],
  },
  {
    number: 3,
    title: 'Prescripción de multa',
    url: 'https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fconchali.cl%2Fwp-content%2Fuploads%2F2025%2F09%2FFORMULARIO-N%25C2%25B03-PRESCRIPCION-TAG.docx&wdOrigin=BROWSELINK',
    requirements: [
      'Presentar la solicitud por escrito.',
      'Acompañar fotocopia de la cédula de identidad.',
      'Acompañar certificado de Registro de Multas de Tránsito no pagadas, emitido por el Servicio de Registro Civil e Identificación.',
    ],
  },
];

const TAG_NOTES = [
  'Los formularios pueden solicitarse en ventanilla o descargarse desde conchali.cl.',
  'Siempre debes señalar un correo electrónico y un número de contacto telefónico.',
  'Si la solicitud es de una empresa, debe acompañar mandato o personería.',
  'Las resoluciones se emitirán en un plazo máximo de 15 días hábiles.',
  'El tribunal no tramita solicitudes por correo electrónico. La tramitación es presencial; para recurrentes de regiones, se acepta carta certificada a Av. Dorsal N° 1904, Conchalí.',
];

const VALID_DOCUMENTS = [
  { icon: MapPin, text: 'Constancia de encontrarse a más de 200 km, realizada ante Carabineros de Chile o Comisaría Virtual.' },
  { icon: Stethoscope, text: 'Certificado o antecedentes médicos.' },
  { icon: Plane, text: 'Certificado de viajes emitido por el Departamento de Migración de la PDI.' },
];

const TEAM = [
  {
    role: 'Jueza titular',
    name: 'Sra. Adela Fuentealba Labbé',
    initials: 'AF',
    phone: '2 2828 6361',
    tel: '+56228286361',
    email: 'afuentealba@conchali.cl',
  },
  {
    role: 'Secretaria abogada',
    name: 'Sra. Mónica Muñoz Bustos',
    initials: 'MM',
    phone: '2 2828 6359',
    tel: '+56228286359',
    email: 'mmunozb@conchali.cl',
  },
  {
    role: 'Oficial primera',
    name: 'Sra. Erika Cepeda Catalán',
    initials: 'EC',
    phone: '2 2828 6360',
    tel: '+56228286360',
    email: 'ecepeda@conchali.cl',
  },
];

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Av.+Dorsal+1904,+Conchal%C3%AD,+Chile';

const CARD = 'bg-white hc-card rounded-2xl border border-[#DDE3EA] shadow-sm';
const H2 = 'font-display font-bold text-2xl text-[#72019c] hc-text';
const BODY = 'text-[15px] text-[#4A5568] hc-muted leading-relaxed';
const LINK = 'font-semibold text-[#72019c] hover:underline';

const SECTIONS = [
  { id: 'jpl-multas-tag', label: 'Multas TAG' },
  { id: 'jpl-voto-obligatorio', label: 'Voto obligatorio' },
  { id: 'jpl-equipo', label: 'Equipo del tribunal' },
  { id: 'jpl-notificaciones', label: 'Correos de notificación' },
];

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

export const JuzgadoPoliciaLocalView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-12">
    {/* Portada */}
    <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Juzgado de Policía Local">
      <img
        src={edificioImage}
        alt="Fachada del edificio del Juzgado de Policía Local de Conchalí en Av. Dorsal"
        className="w-full h-[320px] sm:h-[400px] object-cover object-[center_40%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a003d]/95 via-[#4b0069]/55 to-transparent" aria-hidden="true" />
      <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
      <div className="absolute inset-x-0 bottom-[14px] p-5 sm:p-8 text-white">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/80 mb-2">Tribunal comunal</p>
        <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight mb-3">Juzgado de Policía Local de Conchalí</h2>
        <p className="flex items-start gap-2 text-sm sm:text-base text-white/90 mb-5">
          <MapPin className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          Av. Dorsal N° 1904, Conchalí · Lunes a viernes, 08:30 a 14:00 horas
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="tel:+56999492500" className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#72019c] hover:bg-[#F4F6F9]">
            <Phone className="w-4 h-4" aria-hidden="true" /> Llamar +569 9949 2500
          </a>
          <a href="mailto:juzgado@conchali.cl" className="inline-flex items-center gap-2 rounded-lg border border-white/70 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/15">
            <Mail className="w-4 h-4" aria-hidden="true" /> Escribir al tribunal
          </a>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/70 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/15">
            <Navigation className="w-4 h-4" aria-hidden="true" /> Cómo llegar
          </a>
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

    {/* Información de atención */}
    <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <Phone className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Mesa de ayuda</h3>
        </div>
        <p className={`${BODY} mb-3`}>Resuelve tus dudas por teléfono de lunes a viernes, entre las 08:30 y las 14:00 horas.</p>
        <a href="tel:+56999492500" className={`${LINK} block`}>+569 9949 2500</a>
        <a href="mailto:juzgado@conchali.cl" className={`${LINK} block break-all mt-1`}>juzgado@conchali.cl</a>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <Clock className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Horarios de atención</h3>
        </div>
        <dl className={`${BODY} space-y-2`}>
          <div>
            <dt className="font-semibold text-[#1A2332] hc-text">Público en general</dt>
            <dd>Lunes a viernes, de 08:30 a 14:00 horas.</dd>
          </div>
          <div>
            <dt className="font-semibold text-[#1A2332] hc-text">Abogados y procuradores</dt>
            <dd>Lunes a viernes, de 08:30 a 13:00 horas.</dd>
          </div>
        </dl>
      </article>

      <article className={`${CARD} p-6`}>
        <div className="flex items-center gap-3 mb-3">
          <Inbox className="w-5 h-5 text-[#72019c]" aria-hidden="true" />
          <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">Buzón electrónico</h3>
        </div>
        <p className={BODY}>
          El tribunal cuenta con un buzón electrónico ubicado en la portería del edificio donde funciona el Juzgado, en Av. Dorsal N° 1904, Conchalí.
        </p>
      </article>
    </section>

    {/* Multas TAG */}
    <section aria-labelledby="jpl-multas-tag" className="scroll-mt-24">
      <SectionTitle icon={FileText} id="jpl-multas-tag">Multas TAG</SectionTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {TAG_FORMS.map((form) => (
          <article key={form.number} className={`${CARD} p-6 flex flex-col`}>
            <div className="flex items-center gap-3 mb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3E5F9] text-lg font-bold text-[#72019c]">
                {form.number}
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#4A5568] hc-muted">Formulario N° {form.number}</p>
                <h3 className="font-display font-bold text-lg text-[#72019c] hc-text leading-tight">{form.title}</h3>
              </div>
            </div>
            <ul className={`${BODY} space-y-2.5 flex-1`}>
              {form.requirements.map((requirement) => (
                <li key={requirement} className="flex items-start gap-2">
                  <Check className="w-4 h-4 mt-1 shrink-0 text-[#1E7B34]" aria-hidden="true" />
                  <span>{requirement}</span>
                </li>
              ))}
            </ul>
            <a
              href={form.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-[#72019c] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5a017c]"
            >
              Ver formulario
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>

      <article className={`${CARD} mt-6 overflow-hidden grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]`}>
        <div className="p-6 sm:p-8">
          <h3 className="flex items-center gap-2 font-display font-bold text-xl text-[#72019c] hc-text mb-4">
            <Info className="w-5 h-5" aria-hidden="true" />
            Información importante y contactos TAG
          </h3>
          <ul className={`${BODY} space-y-3`}>
            {TAG_NOTES.map((note) => (
              <li key={note} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#72019c]" aria-hidden="true" />
                <span>{note}</span>
              </li>
            ))}
            <li className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#72019c]" aria-hidden="true" />
              <span>
                El pago de multas TAG se realiza en{' '}
                <a href="https://conchali.cl/" target="_blank" rel="noopener noreferrer" className={LINK}>conchali.cl</a>
                , en la sección Pago en línea, Pago de multas.
              </span>
            </li>
          </ul>

          <div className="mt-6 rounded-xl bg-[#F4F6F9] hc-card border border-[#DDE3EA] p-4 flex flex-col gap-2">
            <p className={BODY}>
              <strong className="text-[#1A2332] hc-text">Fabián Meneses</strong> · Actuario TAG ·{' '}
              <a href="tel:+56228286355" className={LINK}>2 2828 6355</a>
            </p>
            <a href="mailto:tagjuzgado@conchali.cl" className={`${LINK} inline-flex items-center gap-2`}>
              <Mail className="w-4 h-4" aria-hidden="true" />
              tagjuzgado@conchali.cl
            </a>
          </div>
        </div>
        <figure className="relative min-h-[260px]">
          <img
            src={atencionImage}
            alt="Funcionaria del Juzgado de Policía Local atendiendo a un vecino en el mesón de atención de público"
            className="absolute inset-0 h-full w-full object-cover object-[35%_center]"
            loading="lazy"
          />
          <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#72019c]">
            Atención de público
          </figcaption>
        </figure>
      </article>
    </section>

    {/* Voto obligatorio */}
    <section aria-labelledby="jpl-voto-obligatorio" className="scroll-mt-24">
      <SectionTitle icon={Scale} id="jpl-voto-obligatorio">Voto obligatorio</SectionTitle>

      <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-6 items-start">
        <article className={`${CARD} p-6 sm:p-8 space-y-5`}>
          <blockquote className={`${BODY} border-l-4 border-[#72019c] bg-[#F9F3FC] hc-card rounded-r-lg px-4 py-3`}>
            Conforme al artículo 15 de la Constitución Política de la República: “El sufragio será obligatorio para los electores en todas las elecciones y plebiscitos…”.
          </blockquote>
          <blockquote className={`${BODY} border-l-4 border-[#72019c] bg-[#F9F3FC] hc-card rounded-r-lg px-4 py-3`}>
            El artículo 142 establece: “El elector que no sufragare será penado con una multa a beneficio municipal de 0,5 a 3 unidades tributarias mensuales”.
          </blockquote>
          <p className={BODY}>
            “No incurrirá en esta sanción el elector que haya dejado de cumplir su obligación por enfermedad, ausencia del país, encontrarse el día del plebiscito en un lugar situado a más de doscientos kilómetros de aquél en que se encontrare registrado su domicilio electoral o por otro impedimento grave, debidamente comprobado ante el juez competente…”.
          </p>
          <p className="rounded-lg border border-amber-300 bg-amber-50 hc-surface px-4 py-3 text-sm text-amber-900 hc-text">
            El denunciado puede presentar sus descargos por correo electrónico a{' '}
            <a href="mailto:voto.obligatorio@conchali.cl" className="font-bold underline">voto.obligatorio@conchali.cl</a>.
          </p>

          <div>
            <h3 className="flex items-center gap-2 font-display font-bold text-lg text-[#72019c] hc-text mb-3">
              <FileCheck2 className="w-5 h-5" aria-hidden="true" /> Documentos válidos
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {VALID_DOCUMENTS.map(({ icon: Icon, text }) => (
                <li key={text} className="rounded-xl border border-[#DDE3EA] bg-[#F4F6F9] hc-card p-4 text-sm text-[#1A2332] hc-text">
                  <Icon className="w-5 h-5 mb-2 text-[#72019c]" aria-hidden="true" />
                  {text}
                </li>
              ))}
            </ul>
          </div>

          <p className={`${BODY} pt-4 border-t border-[#DDE3EA]`}>
            <strong className="text-[#1A2332] hc-text">Actuaria:</strong> Marta Ulloa Fernández ·{' '}
            <a href="tel:+56228286354" className={LINK}>2 2828 6354</a>
          </p>
        </article>

        <figure className={`${CARD} overflow-hidden lg:sticky lg:top-28`}>
          <img
            src={votoImage}
            alt="Elector depositando su voto en la urna transparente de una mesa receptora de sufragios"
            className="w-full h-auto"
            loading="lazy"
          />
          <figcaption className="px-4 py-3 text-sm font-semibold text-[#72019c] hc-text">
            Cumplir con el sufragio es un deber cívico
          </figcaption>
        </figure>
      </div>
    </section>

    {/* Equipo */}
    <section aria-labelledby="jpl-equipo" className="scroll-mt-24">
      <SectionTitle icon={Scale} id="jpl-equipo">Equipo del tribunal</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {TEAM.map((m) => (
          <article key={m.role} className={`${CARD} p-6 text-center`}>
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#72019c] to-[#9b3cc4] text-2xl font-bold text-white" aria-hidden="true">
              {m.initials}
            </div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#72019c] hc-text">{m.role}</p>
            <h3 className="font-display font-bold text-lg text-[#1A2332] hc-text mt-1 mb-4">{m.name}</h3>
            <div className="space-y-2 text-sm">
              <a href={`tel:${m.tel}`} className={`${LINK} flex items-center justify-center gap-2`}>
                <Phone className="w-4 h-4" aria-hidden="true" /> {m.phone}
              </a>
              <a href={`mailto:${m.email}`} className={`${LINK} flex items-center justify-center gap-2 break-all`}>
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" /> {m.email}
              </a>
            </div>
          </article>
        ))}
      </div>
      <p className={`${BODY} mt-4 flex items-start gap-2`}>
        <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
        Tribunal: Av. Dorsal N° 1904, Conchalí.
      </p>
    </section>

    {/* Correos de notificación */}
    <section className={`${CARD} p-6 sm:p-8 scroll-mt-24`} aria-labelledby="jpl-notificaciones">
      <div className="flex items-center gap-3 mb-3">
        <Mail className="w-6 h-6 text-[#72019c]" aria-hidden="true" />
        <h2 id="jpl-notificaciones" className={H2}>Correos de notificación</h2>
      </div>
      <p className={`${BODY} mb-5`}>
        En cumplimiento de la Ley 21.241, estos correos están habilitados para notificar resoluciones:
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {NOTIFICATION_EMAILS.map((email) => (
          <span key={email} className="rounded-lg border border-[#DDE3EA] px-3 py-2.5 text-sm font-medium text-[#72019c] break-all">
            {email}
          </span>
        ))}
      </div>
      <p className="mt-5 rounded-lg border border-amber-300 bg-amber-50 hc-surface px-4 py-3 text-sm font-semibold text-amber-900 hc-text">
        Estos correos son únicamente para notificaciones enviadas por el tribunal a las partes. No se reciben correos en estas direcciones.
      </p>
    </section>
  </div>
);
