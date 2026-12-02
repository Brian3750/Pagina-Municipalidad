import React from 'react';
import martinMunoz from '../assets/images/concejal-martin-munoz.png';
import patriciaMolina from '../assets/images/concejala-patricia-molina.png';
import krishnaNarvaez from '../assets/images/concejala-krishna-narvaez.png';
import lissettePonce from '../assets/images/concejala-lissette-ponce.png';
import paulaPerez from '../assets/images/concejala-paula-perez.png';
import miguelAstudillo from '../assets/images/concejal-miguel-astudillo.png';
import marjorieMelo from '../assets/images/concejala-marjorie-melo.png';
import hernanCorona from '../assets/images/concejal-hernan-corona.png';

const COUNCILLORS = [
  {
    name: 'Martín Muñoz',
    role: 'Concejal',
    email: 'MARTIN.MUNOZ@CONCHALI.CL',
    annex: '228286271',
    description:
      'Estoy convencido de que, desde este cargo, puedo contribuir a mejorar la calidad de vida de nuestros vecinos.',
    image: martinMunoz,
  },
  {
    name: 'Patricia Molina',
    role: 'Concejala',
    email: 'PMOLINA@CONCHALI.CL',
    annex: '228286272',
    description:
      'En un inicio se dedicó al diseño de vestuario, pero su amor por el servicio social la llevó a involucrarse constantemente en causas solidarias y sociales.',
    image: patriciaMolina,
  },
  {
    name: 'Krishna Narváez',
    role: 'Concejala',
    email: 'KRISHNA.NARVAEZ@CONCHALI.CL',
    annex: '228286274',
    description:
      'Psicopedagoga de profesión, con especialización en el ámbito social comunitario. Trabajo con convicción, sentido común y profundo compromiso por construir un Conchalí más justo, ordenado y con oportunidades para todas y todos.',
    image: krishnaNarvaez,
  },
  {
    name: 'Lissette Ponce',
    role: 'Concejala',
    email: 'LISSETTE.PONCE@CONCHALI.CL',
    annex: '228286275',
    description:
      'Administradora pública de profesión y vocación, nacida en Conchalí y madre de Javiera. Como concejala, promuevo una gestión responsable y transparente, centrada en la participación comunitaria, la justicia social y el fortalecimiento de las organizaciones locales.',
    image: lissettePonce,
  },
  {
    name: 'Paula Pérez',
    role: 'Concejala',
    email: 'PAULA.PEREZ@CONCHALI.CL',
    annex: '228286270',
    description:
      'Soy nacida y criada en Conchalí con fuerte arraigo comunal. Militante del Partido Comunista, profesora diferencial y feminista. Abogo por el trabajo territorial, la seguridad comunal, las infancias y la inclusión real desde una perspectiva integral.',
    image: paulaPerez,
  },
  {
    name: 'Miguel Astudillo',
    role: 'Concejal',
    email: 'MIGUEL.ASTUDILLO@CONCHALI.CL',
    annex: '228286273',
    description:
      'Un concejal cercano a la gente, presente en el terreno, entregado a la comunidad y con años de compromiso y entrega al prójimo. Miguel te escucha, actúa y está comprometido al 100%. Miguel es un concejal que resuelve.',
    image: miguelAstudillo,
  },
  {
    name: 'Marjorie Melo',
    role: 'Concejala',
    email: 'MARJORIE.MELO@CONCHALI.CL',
    annex: '228286277',
    description:
      'Vecina de Conchalí, activista social, feminista, trabajando por el progreso comunal y buen vivir sustentado en la ecología y el apoyo mutuo. Criminalista de profesión y humanista por convicción, consagrada al servicio público.',
    image: marjorieMelo,
  },
  {
    name: 'Hernán Corona',
    role: 'Concejal',
    email: 'HERNAN.CORONA@CONCHALI.CL',
    annex: '228286276',
    description:
      'Cientista político y magíster en Filosofía, Política y Economía. Enfocado en el profesionalismo, la formación y la generación de soluciones concretas, con una gestión seria y orientada a resultados.',
    image: hernanCorona,
  },
];

export const ConcejalesView: React.FC = () => (
  <section className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 lg:py-12">
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
      {COUNCILLORS.map((councillor) => (
        <article
          key={councillor.email}
          className="bg-white hc-card rounded-xl border border-[#DDE3EA] hover:border-[#72019c] transition-colors overflow-hidden flex flex-col"
        >
          <img
            src={councillor.image}
            alt={`Retrato de ${councillor.name}`}
            className="w-full aspect-square object-cover"
          />
          <div className="p-5 flex flex-col gap-3 flex-1">
            <div>
              <h2 className="font-display font-bold text-xl text-[#72019c] hc-text">
                {councillor.name}
              </h2>
              <p className="text-sm text-[#4A5568] hc-muted">{councillor.role}</p>
            </div>
            <a
              href={`mailto:${councillor.email}`}
              className="text-sm font-semibold text-[#72019c] hover:underline break-all"
            >
              {councillor.email}
            </a>
            <a
              href={`tel:${councillor.annex}`}
              className="text-sm text-[#4A5568] hc-muted hover:underline"
            >
              Anexo: {councillor.annex}
            </a>
            <p className="text-sm text-[#1A2332] hc-text leading-relaxed">
              {councillor.description}
            </p>
          </div>
        </article>
      ))}
    </div>
  </section>
);
