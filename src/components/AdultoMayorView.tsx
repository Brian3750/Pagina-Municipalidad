import React from 'react';
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react';

const TEAM = [
  {
    name: 'Egor Jara Acuña',
    role: 'Coordinador Adulto Mayor, Turismo y Programa Vínculos',
    phones: ['+56 2 2828 6100'],
    emails: ['egor.jara@conchali.cl', 'turismo@conchali.cl'],
    address: 'Los Minerales 3478 (Casa del Adulto Mayor)',
  },
  {
    name: 'Pía Rojas Mesa',
    role: 'Apoyo Técnico Turismo y Adulto Mayor',
    phones: ['+56 2 2828 6557'],
    emails: ['pia.rojas@conchali.cl'],
    address: 'Los Minerales 3478 (Casa del Adulto Mayor)',
  },
  {
    name: 'Carla Pinto',
    role: 'Programa Vulneración de Derechos de Adulto Mayor',
    phones: ['+56 2 2828 6553'],
    emails: ['cpinto@conchali.cl'],
    address: 'Sagitario N° 1655 (Edificio DIDECO – Depto. Social)',
  },
];

const PROGRAMS = [
  'Red multidisciplinaria para adulto mayor',
  'Talleres',
  'Turismo Municipal',
  'Coordinación Bus Municipal',
  'Charlas',
  'Coordinación convenio SERNATUR',
  'Programa Vínculos',
  'Programa Más Adulto Mayor Autovalente',
  'Otras actividades',
];

const CARD_CLASS = 'bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-6';
const BODY_CLASS = 'text-[15px] text-[#4A5568] hc-muted leading-relaxed';

export const AdultoMayorView: React.FC = () => (
  <div className="max-w-[1100px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-8">
    <section className={CARD_CLASS}>
      <p className="text-sm font-semibold text-[#72019c] mb-2">
        Dirección de Desarrollo Comunitario · DIDECO
      </p>
      <h2 className="font-display font-bold text-2xl text-[#72019c] hc-text mb-4">
        Adulto Mayor
      </h2>
      <p className={BODY_CLASS}>
        Adulto Mayor es un área municipal dependiente de la Dirección de Desarrollo Comunitario, que trabaja con un equipo técnico profesional orientado a implementar programas y servicios dirigidos a las personas mayores, para dar respuesta a sus necesidades de manera oportuna y eficaz.
      </p>

      <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mt-6 mb-3">
        Programas y servicios
      </h3>
      <ul className={`${BODY_CLASS} list-disc pl-5 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1.5`}>
        {PROGRAMS.map((program) => <li key={program}>{program}</li>)}
      </ul>

      <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mt-6 mb-3">
        Objetivo
      </h3>
      <p className={BODY_CLASS}>
        Promover el envejecimiento activo y el desarrollo de servicios y programas para las personas mayores, fortaleciendo la participación, el autocuidado y la autonomía de quienes residen en la comuna de Conchalí, desde una perspectiva integral y sustentable en el tiempo.
      </p>
    </section>

    <section aria-labelledby="pgu-heading" className={CARD_CLASS}>
      <h2 id="pgu-heading" className="font-display font-bold text-xl text-[#72019c] hc-text">
        Pensión Garantizada Universal (PGU)
      </h2>
      <p className={`${BODY_CLASS} mt-2`}>
        Consulta en ChileAtiende la información oficial sobre la Pensión Garantizada Universal.
      </p>
      <a
        href="https://www.chileatiende.gob.cl/fichas/102077"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 mt-4 font-semibold text-[#72019c] hover:underline"
      >
        Ver información de la PGU en ChileAtiende
        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
      </a>
    </section>

    <section aria-labelledby="equipo-adulto-mayor-heading">
      <div className="mb-5">
        <p className="text-sm font-semibold text-[#72019c]">Atención y contacto</p>
        <h2 id="equipo-adulto-mayor-heading" className="font-display font-bold text-2xl text-[#72019c] hc-text">
          Equipo de trabajo
        </h2>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {TEAM.map((member) => (
          <article key={member.name} className={`${CARD_CLASS} space-y-3`}>
            <div>
              <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">{member.name}</h3>
              <p className={`${BODY_CLASS} text-sm`}>{member.role}</p>
            </div>

            <div className="space-y-2">
              {member.phones.map((phone) => (
                <p key={phone} className={`${BODY_CLASS} flex items-start gap-2`}>
                  <Phone className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
                  <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="hover:underline">{phone}</a>
                </p>
              ))}
              {member.emails.map((email) => (
                <p key={email} className={`${BODY_CLASS} flex items-start gap-2 break-all`}>
                  <Mail className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
                  <a href={`mailto:${email}`} className="hover:underline">{email}</a>
                </p>
              ))}
              <p className={`${BODY_CLASS} flex items-start gap-2`}>
                <Clock className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
                Lunes a viernes, 08:30 a 14:00 horas.
              </p>
              <p className={`${BODY_CLASS} flex items-start gap-2`}>
                <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
                {member.address}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  </div>
);
