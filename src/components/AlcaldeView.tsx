import React from 'react';
import retratoAlcalde from '../assets/images/alcalde-retrato.jpg';
import alcaldeComunidad from '../assets/images/alcalde-comunidad.jpg';

export const AlcaldeView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-12 space-y-10">
    <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-8 lg:gap-12 items-start">
      <figure className="w-full max-w-[360px] mx-auto bg-white hc-card rounded-xl border border-[#DDE3EA] hover:border-[#72019c] transition-colors overflow-hidden">
        <img src={retratoAlcalde} alt="René de la Vega, Alcalde de Conchalí" className="w-full h-auto" />
        <figcaption className="px-5 py-4">
          <p className="font-display font-bold text-lg text-[#72019c] hc-text">René de la Vega</p>
          <p className="text-sm text-[#4A5568] hc-muted">Alcalde de Conchalí</p>
        </figcaption>
      </figure>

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
