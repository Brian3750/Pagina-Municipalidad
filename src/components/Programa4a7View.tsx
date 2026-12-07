import React from 'react';
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from 'lucide-react';

const CONTACTS = [
  { label: 'Prevención en Violencia Contra las Mujeres (VCM)', phone: '227 972 124 (126)' },
  { label: 'Programa Mujeres Jefas de Hogar (PMJH)', phone: '227 972 125' },
  { label: 'Encargada del Área y orientación en violencia de pareja', phone: '228 286 281' },
  { label: 'Profesional de apoyo del Área de la Mujer e informaciones', phone: '227 972 131' },
];

export const Programa4a7View: React.FC = () => (
  <div className="max-w-[1000px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-6">
    <article className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-8">
      <h2 className="font-display font-bold text-xl sm:text-2xl text-[#72019c] hc-text mb-4">
        4 a 7 trabaja tranquila
      </h2>
      <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        El programa apoya a las mujeres en su vida laboral y formativa mediante el cuidado de niñas y niños de 6 a 13 años, después de la jornada escolar. En el establecimiento educacional Horacio Johnson, ubicado en calle Del Granito N° 1249, monitores realizan actividades recreativas, educativas y culturales. También se ofrecen talleres formativos para apoderados.
      </p>
    </article>

    <section className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-8">
      <h2 className="font-display font-bold text-xl text-[#72019c] hc-text mb-4">
        Requisitos y antecedentes
      </h2>
      <ul className="list-disc pl-5 space-y-2 text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        <li>Ser mujer de 18 a 65 años y ser madre, tía, abuela, madrina o hija de un niño o niña participante.</li>
        <li>Ser económicamente activa o encontrarse estudiando.</li>
        <li>Tener a cargo a un niño o niña de 6 a 13 años.</li>
        <li>Residir en la comuna de Conchalí.</li>
        <li>Pertenecer al 60% más vulnerable de la población.</li>
      </ul>

      <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mt-6 mb-3">
        Trámite y postulación
      </h3>
      <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        El trámite en línea no aplica. Para postular, presenta los antecedentes en Espacio Mujer o en los establecimientos educacionales donde se ejecuta el programa:
      </p>
      <ul className="list-disc pl-5 mt-3 space-y-2 text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        <li>Fotocopia de la cédula de identidad de la mujer y del niño o niña.</li>
        <li>Certificado de residencia.</li>
        <li>Cartola del Registro Social de Hogares (RSH).</li>
        <li>Contrato de trabajo o certificado de estudios.</li>
      </ul>
      <p className="mt-5 text-[15px] text-[#4A5568] hc-muted">
        <strong className="text-[#1A2332] hc-text">Valor:</strong> Gratis.
      </p>
      <p className="mt-2 flex items-start gap-2 text-[15px] text-[#4A5568] hc-muted">
        <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
        <span><strong className="text-[#1A2332] hc-text">Lugar:</strong> Espacio Mujer Conchalí, Av. Independencia N° 3891, Conchalí.</span>
      </p>
    </section>

    <section className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-8">
      <h2 className="font-display font-bold text-xl text-[#72019c] hc-text mb-4">
        Contacto Área de la Mujer
      </h2>
      <div className="space-y-3 text-[15px] text-[#4A5568] hc-muted">
        <p className="flex items-start gap-2">
          <Clock3 className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
          <span><strong className="text-[#1A2332] hc-text">Atención:</strong> lunes a viernes de 08:45 a 14:00 horas. Para orientaciones y urgencias del Programa VCM, la atención se extiende hasta las 18:00 horas.</span>
        </p>
        <p className="flex items-start gap-2">
          <Mail className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
          <span><strong className="text-[#1A2332] hc-text">Correo:</strong> <a className="text-[#72019c] hover:underline" href="mailto:casadelamujer@conchali.cl">casadelamujer@conchali.cl</a></span>
        </p>
        {CONTACTS.map((contact) => (
          <p key={contact.label} className="flex items-start gap-2">
            <Phone className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
            <span><strong className="text-[#1A2332] hc-text">{contact.label}:</strong> {contact.phone}</span>
          </p>
        ))}
        <p className="flex items-start gap-2">
          <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
          <span><strong className="text-[#1A2332] hc-text">Dirección:</strong> Av. Independencia 3891, Conchalí, Región Metropolitana.</span>
        </p>
      </div>
      <a
        href="https://www.sernameg.gob.cl/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 mt-5 font-semibold text-[#72019c] hover:underline"
      >
        Información complementaria en SernamEG
        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
      </a>
    </section>
  </div>
);

