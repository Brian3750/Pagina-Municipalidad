import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

export const DesratizacionView: React.FC = () => (
  <div className="max-w-[1000px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-6">
    <article className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-8">
      <h2 className="font-display font-bold text-xl sm:text-2xl text-[#72019c] hc-text mb-4">
        Servicio de desratización
      </h2>
      <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        La desratización comprende medidas y técnicas para controlar, ahuyentar o eliminar ratas y ratones en un área determinada, como una vivienda, negocio u otra instalación. El servicio está destinado a residencias de la comuna y puede solicitarse durante todo el año; no se ejecuta en feriados ni domingos.
      </p>
    </article>

    <section className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-8">
      <h2 className="font-display font-bold text-xl text-[#72019c] hc-text mb-4">
        Requisitos y alcance
      </h2>
      <ul className="list-disc pl-5 space-y-2 text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        <li>Residir en la comuna de Conchalí.</li>
        <li>El servicio está destinado a residencias de la comuna.</li>
        <li>No incluye el retiro de vectores muertos.</li>
      </ul>

      <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mt-6 mb-2">
        Plazo de ejecución
      </h3>
      <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        10 días corridos. El plazo comienza desde el pago del servicio o desde la aprobación de la exención de pago.
      </p>

      <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mt-6 mb-2">
        Costo
      </h3>
      <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        Según la Ordenanza Municipal: XX% UTM. Se puede solicitar exención de pago, previa evaluación social.
      </p>

      <h3 className="font-display font-bold text-lg text-[#72019c] hc-text mt-6 mb-2">
        Cómo solicitarlo
      </h3>
      <p className="text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        Ingresar la solicitud a través de la Oficina de Partes, ubicada en Av. Independencia 3499, Conchalí.
      </p>
    </section>

    <section className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-5 sm:p-8 space-y-4">
      <h2 className="font-display font-bold text-xl text-[#72019c] hc-text">
        Consultas y lugar de atención
      </h2>
      <p className="flex items-start gap-2 text-[15px] text-[#4A5568] hc-muted">
        <Mail className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
        <span>
          <a className="text-[#72019c] hover:underline" href="mailto:dimao@conchali.cl">dimao@conchali.cl</a>
          {' · '}
          <a className="text-[#72019c] hover:underline" href="mailto:zoonosis@conchali.cl">zoonosis@conchali.cl</a>
        </span>
      </p>
      <p className="flex items-start gap-2 text-[15px] text-[#4A5568] hc-muted">
        <Phone className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
        <a className="text-[#72019c] hover:underline" href="tel:+56228286422">2 2828 6422</a>
      </p>
      <p className="flex items-start gap-2 text-[15px] text-[#4A5568] hc-muted leading-relaxed">
        <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#72019c]" aria-hidden="true" />
        <span>
          <strong className="text-[#1A2332] hc-text">Departamento prestador:</strong> Departamento de Zoonosis e Higiene Ambiental (DIMAO). Dirección: La Palmilla 3673, Conchalí.
        </span>
      </p>
    </section>
  </div>
);
