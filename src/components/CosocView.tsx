import React from 'react';
import introduccionImage from '../assets/images/cosoc-introduccion.png';
import objetivoImage from '../assets/images/cosoc-objetivo.png';
import adelaVegaImage from '../assets/images/cosoc-adela-vega.png';
import adrianaMenesesImage from '../assets/images/cosoc-adriana-meneses.png';
import christianRealImage from '../assets/images/cosoc-christian-real.png';
import deliaSuarezImage from '../assets/images/cosoc-delia-suarez.png';
import gonzaloValdesImage from '../assets/images/cosoc-Gonzalo-Valdes.png'
import jesusMeryImage from '../assets/images/cosoc-Jesus-Mery.png'
import juanAlbertoCerdaImage from '../assets/images/cosoc-Juan-Alberto-Cerda.png'
import lilianEdelmiraMirandaImage from '../assets/images/cosoc-Lilian-Edelmira.png'
import LuisBrionesEspinozaImage from '../assets/images/cosoc-Luis-Briones.png'
import LuisBustamanteSilvaImage from '../assets/images/cosoc-Luis-Bustamante.png'
import sergioMarquezImage from '../assets/images/cosoc-Sergio-Marquez.png'
import TeresaMenesesImage from '../assets/images/cosoc-Teresa-Meneses.png'
import MariaFigueroaImage from '../assets/images/cosoc-Imagen-1.png'
import SylviaRojasImage from '../assets/images/cosoc-sombra-2.png'
import LuzSandovalImage from '../assets/images/cosoc-Imagen-1.png'
import MariaPeraltaImage from '../assets/images/cosoc-sombra-2.png'
import FranciscaUrzuaImage from '../assets/images/cosoc-sombra-2.png'


const COSOC_MEMBERS = [
  {
    name: 'Adela del Pilar Vega',
    organization: 'Junta de vecinos Eneas Gonel Moran Adelanto sector 2',
    image: adelaVegaImage,
  },
  {
    name: 'Adriana Meneses',
    organization: 'Junta de vecinos Villa la Palmera',
    image: adrianaMenesesImage,
  },
  {
    name: 'Christian Real Mondaca',
    organization: 'Junta de vecinos Los Minerales',
    image: christianRealImage,
  },
  {
    name: 'Delia Suárez Valdivia', 
    organization: 'Social y cultural Artesanos y Emprendedores de Conchalí',
    image: deliaSuarezImage,
  },
  {
    name: 'Gonzalo Valdés Morales',
    organization: 'Club adulto mayor Los Guerrilleros',
    image: gonzaloValdesImage,
  },
  {
    name: 'Jesús Mery Salazar',
    organization: 'Junta de vecinos Villa General Schneider',
    image: jesusMeryImage,
  },
  {
    name: 'Juan Alberto Cerda Vega',
    organization: 'Agrupación social, cultural y deportiva Juan Cerda',
    image: juanAlbertoCerdaImage,
  },
  {
    name: 'Lilian Edelmira Miranda',
    organization: 'Centro de madres Radio del Pacifico',
    image: lilianEdelmiraMirandaImage,
  },
  {
    name: 'Luis Briones Espinoza',
    organization: 'Junta de vecinos NorOriente',
    image: LuisBrionesEspinozaImage,
  },
  {
    name: 'Luis Bustamante Silva',
    organization: 'Organización no gubernamental de desarrollo en R.E.O.S.S',
    image: LuisBustamanteSilvaImage,
  },
  {
    name: 'Sergio Márquez Romero',
    organization: 'Junta de vecinos remodelación Panamericana Norte',
    image: sergioMarquezImage,
  },
  {
    name: 'Teresa Meneses Lecaros',
    organization: 'Junta de vecinos 16 de abril',
    image: TeresaMenesesImage,
  },
  {
    name: 'Maria Figueroa Molina',
    organization: 'Junta de vecinos Arquitecto Oherens',
    image: MariaFigueroaImage,
  },
  {
    name: 'Sylvia Rojas Cortes',
    organization: 'Club adulto mayor El edén de Conchalí',
    image: SylviaRojasImage,
  },
  {
    name: 'Luz Sandoval Inostroza',
    organization: 'Agrupación social, cultural y deportiva Mailen Ayilen',
    image: LuzSandovalImage,
  },
  {
    name: 'Maria Peralta Escobar',
    organization: 'Agrupación social y cultural La Esperanza',
    image: MariaPeraltaImage,
  },
  {
    name: 'Francisca Urzúa Maulen',
    organization: 'Agrupación social y cultural Antileo Conchalí',
    image: FranciscaUrzuaImage,
  },
];

export const CosocView: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-10">
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
      <div className="space-y-4 text-[15px] sm:text-base text-[#1A2332] hc-text leading-relaxed">
        <h2 className="font-display font-bold text-xl sm:text-2xl text-[#72019c] hc-text">
          ¿Qué es el COSOC?
        </h2>
        <p>
          <strong>El Consejo Comunal de Organizaciones de la Sociedad Civil</strong> es un órgano de
          participación ciudadana y asesor de la Municipalidad, presidido por el Alcalde e integrado
          por <strong>24 miembros</strong>, quienes permanecen en sus cargos por un período de
          <strong> 4 años</strong>.
        </p>
        <p>
          Conforme a su reglamento, el consejo se integra por diez representantes de organizaciones
          comunitarias territoriales, ocho de organizaciones comunitarias funcionales, uno de
          organizaciones de interés público, dos de asociaciones gremiales, dos de organizaciones
          sindicales y uno de otras actividades relevantes para el desarrollo económico, social y
          cultural de la comuna.
        </p>
      </div>
      <img
        src={introduccionImage}
        alt="Consejo Comunal de Organizaciones de la Sociedad Civil de Conchalí"
        loading="lazy"
        className="w-full max-h-[360px] object-cover rounded-xl border border-[#DDE3EA] hover:border-[#72019c] transition-colors"
      />
    </section>

    <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
      <img
        src={objetivoImage}
        alt="Participación ciudadana y organizaciones de Conchalí"
        loading="lazy"
        className="w-full max-h-[360px] object-cover rounded-xl border border-[#DDE3EA] hover:border-[#72019c] transition-colors lg:order-first"
      />
      <div className="space-y-4 text-[15px] sm:text-base text-[#1A2332] hc-text leading-relaxed">
        <h2 className="font-display font-bold text-xl sm:text-2xl text-[#72019c] hc-text">
          Objetivo y período
        </h2>
        <p>
          <strong>Su objetivo</strong> es asegurar la participación ciudadana en la búsqueda del
          <strong> progreso social, cultural y económico de la comuna</strong> y sus habitantes,
          considerando materias como educación, salud, medio ambiente, barrio y patrimonio, entre otras.
        </p>
        <p>
          Las elecciones de sus miembros se realizaron en noviembre de 2022, resultando electos
          <strong> 17 representantes</strong> de organizaciones comunitarias territoriales y funcionales,
          además de otras actividades relevantes para el desarrollo comunal.
        </p>
        <p>
          La sesión de constitución del COSOC de Conchalí se realizó el 19 de diciembre de 2022 en el
          Salón Cañadilla del Municipio. El período informado se extiende desde el 19 de diciembre de
          2022 hasta el 19 de diciembre de 2026.
        </p>
      </div>
    </section>

    <section>
      <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#72019c] hc-text mb-6">
        COSOC Conchalí 2022–2026
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {COSOC_MEMBERS.map((member) => (
          <article
            key={member.name}
            className="bg-white hc-card rounded-xl border border-[#DDE3EA] hover:border-[#72019c] transition-colors overflow-hidden"
          >
            <img
              src={member.image}
              alt={`Retrato de ${member.name}`}
              loading="lazy"
              className="w-full aspect-square object-cover"
            />
            <div className="p-5">
              <h3 className="font-display font-bold text-lg text-[#72019c] hc-text">
                {member.name}
              </h3>
              <p className="mt-2 text-sm text-[#4A5568] hc-muted leading-relaxed">
                {member.organization}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  </div>
);
