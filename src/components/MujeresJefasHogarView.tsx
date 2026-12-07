import React from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';

export const MujeresJefasHogarView: React.FC = () => (
  <div className="max-w-[1000px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-6">
    <article className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-8">
      <h2 className="font-display font-bold text-xl sm:text-2xl text-[#72019c] hc-text mb-4">
        Fortaleciendo la autonomía y el desarrollo laboral
      </h2>
      <div className="space-y-4 text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        <p>
          Si quieres mejorar tus condiciones para incorporarte y desempeñarte en el mundo del trabajo, acércate al Área de la Mujer. Al inscribirse, cada participante inicia su proceso con el Taller de Formación Laboral y continúa una trayectoria de acompañamiento que puede incluir capacitación e inserción laboral, nivelación de estudios y otros servicios relacionados.
        </p>
        <p>
          El Programa Mujeres Jefas de Hogar promueve y fortalece la inserción, permanencia y desarrollo laboral de mujeres trabajadoras con responsabilidades familiares, fomentando su autonomía y economía.
        </p>
      </div>
    </article>

    <section className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-8">
      <h2 className="font-display font-bold text-xl text-[#72019c] hc-text mb-4">
        Requisitos y antecedentes
      </h2>
      <ul className="list-disc pl-5 space-y-2 text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        <li>Ser jefa de hogar o jefa de núcleo.</li>
        <li>Tener entre 18 y 65 años de edad.</li>
        <li>Ser económicamente activa: trabajar de manera dependiente o independiente, o estar buscando trabajo.</li>
        <li>Residir o trabajar en la comuna donde se implementa el programa.</li>
        <li>Pertenecer al 60% o menos en el Registro Social de Hogares (RSH).</li>
      </ul>

      <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mt-6 mb-3">
        Trámite y postulación
      </h3>
      <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        El trámite en línea no aplica. Para postular, dirígete presencialmente a Espacio Mujer con los siguientes documentos:
      </p>
      <ul className="list-disc pl-5 mt-3 space-y-2 text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        <li>Fotocopia de la cédula de identidad o pasaporte.</li>
        <li>Certificado de residencia o una cuenta de servicios básicos, como agua o luz.</li>
        <li>Cartola del Registro Social de Hogares (RSH).</li>
      </ul>
      <p className="mt-5 text-[15px] text-[#4A5568] hc-muted">
        <strong className="text-[#1A2332] hc-text">Valor:</strong> Gratis.
      </p>
      <p className="mt-2 flex items-start gap-2 text-[15px] text-[#4A5568] hc-muted">
        <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
        <span><strong className="text-[#1A2332] hc-text">Lugar:</strong> Espacio Mujer, Av. Independencia 3891, Conchalí.</span>
      </p>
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
