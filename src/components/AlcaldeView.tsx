import React from 'react';
import alcaldeComunidad from '../assets/images/alcalde-comunidad.jpg';
import alcaldePortada from '../assets/images/alcalde-portada.jpg';
import { ColorStrip } from './ColorStrip';

export const AlcaldeView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-12 space-y-10">
    <section className="relative overflow-hidden rounded-2xl shadow-md" aria-label="Alcalde de Conchalí">
      <img
        src={alcaldePortada}
        alt="René de la Vega, Alcalde de Conchalí, con chaqueta institucional y el pulgar en alto"
        className="w-full h-[300px] sm:h-[420px] lg:h-[500px] object-cover object-[65%_center]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#2a003d]/90 via-[#4b0069]/50 to-transparent sm:via-[#4b0069]/35" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 p-5 sm:p-8 lg:p-10 text-white max-w-xl">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/80 mb-2">Alcalde de Conchalí</p>
        <h2 className="font-display font-bold text-3xl sm:text-5xl leading-tight mb-3">René de la Vega</h2>
        <p className="font-display font-bold text-lg sm:text-2xl text-white/95">#Unidos por el bien Común</p>
      </div>
      <ColorStrip className="absolute inset-x-0 bottom-0 z-10" />
    </section>

    <div className="max-w-4xl">
      <div className="space-y-4 text-base sm:text-lg text-[#1A2332] hc-text leading-relaxed">
        <h2 className="font-display font-bold text-2xl text-[#72019c] hc-text">
          Una alcaldía abierta y cercana
        </h2>
        <p>
          El compromiso de este nuevo alcalde es mantener una alcaldía abierta y cercana a los vecinos,
          comprometida con su gente.
        </p>
        <p>
          Este sitio web está enfocado en perfeccionar la Gestión Municipal desarrollando programas de
          mejora en salud, seguridad, educación, medio ambiente y otros temas importantes para la comunidad.
        </p>
        <p>
          René de la Vega es un alcalde independiente, sin colores políticos y con muchas ganas de hacer de
          Conchalí una gran comuna. Trabajará para que tengamos un país más justo, libre de malas prácticas y
          más equitativo.
        </p>
        <p>
          La idea principal de esta página es mejorar la calidad de vida de todos los habitantes a través de
          un trabajo transparente, democrático, cercano, inclusivo y participativo. Promoviendo valores de
          dignidad, respeto y promoción humana.
        </p>
        <p>
          Informaremos de nuestros talleres, proyectos y programas para que los vecinos sean parte de éstos.
          Renovaremos el sitio web con noticias e informaciones de interés y nos esforzaremos para que este
          sitio sea su mejor aliado, un sitio confiable, amigable y útil para todos los vecinos de Conchalí.
        </p>
        <p className="font-display font-extrabold text-2xl text-[#72019c] hc-text pt-2">
          #Unidos por el bien Común
        </p>
      </div>
    </div>

    <img
      src={alcaldeComunidad}
      alt="El alcalde junto a estudiantes en una actividad escolar"
      loading="lazy"
      className="w-full h-auto rounded-xl border border-[#DDE3EA] hover:border-[#72019c] transition-colors"
    />
  </div>
);
