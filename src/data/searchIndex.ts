import type { NewsArticle, PageId } from '../types/portal';
import { NEWS_DATA, TRAMITES_DATA } from './municipalData';
import {
  MENU_PREVIEW_DESCRIPTIONS,
  MUNICIPALITY_LINKS,
  PAGAR_LINKS,
  SOCIAL_GROUPS,
  TOP_LINKS,
  TRAMITES_GROUPS,
} from '../components/Header';

export type SearchKind = 'Trámite' | 'Página' | 'Noticia' | 'Documento' | 'Enlace externo';

export interface SearchEntry {
  id: string;
  title: string;
  description: string;
  kind: SearchKind;
  section: string;
  keywords: string;
  pageId?: PageId;
  url?: string;
  article?: NewsArticle;
}

/** Minúsculas y sin tildes, para que "licencia", "Licéncia" y "LICENCIA" coincidan. */
export const normalize = (text: string): string =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9ñ\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/** Palabras extra por página para que se encuentre con otras formas de nombrarla. */
const PAGE_KEYWORDS: Partial<Record<PageId, string>> = {
  'municipio-alcaldia': 'alcalde alcaldia rene de la vega autoridad saludo audiencia',
  'municipio-concejo': 'concejo concejales concejalas sesiones concejo municipal',
  'municipio-concursos-publicos': 'concurso trabajo empleo cargo postular bases medico psicotecnico red local apoyos cuidados prlac planta contrata',
  'municipio-cosoc': 'cosoc consejo sociedad civil organizaciones consejeros participacion ciudadana',
  'municipio-elecciones-cosoc': 'elecciones cosoc votar votacion consejeros 2027 2031 padron decreto 1717 convocatoria 23 enero 26 enero 30 enero salon canadilla quorum estamento territoriales funcionales interes publico gremiales sindicales',
  'municipio-dependencias': 'dependencias direcciones oficinas edificio consistorial horarios donde queda ubicacion mapa',
  'municipio-juzgado-policia-local': 'juzgado policia local jpl multas causas infracciones tag comparendo',
  'municipio-constitucion-organizaciones': 'organizaciones comunitarias junta de vecinos constitucion personalidad juridica secretaria municipal certificado vigencia directiva',
  'servicios-adulto-mayor': 'adulto mayor tercera edad abuelos personas mayores club',
  'servicios-turismo-familiar': 'turismo paseo vacaciones viaje recreacion',
  'servicios-inclusion-social': 'inclusion discapacidad pcd credencial accesibilidad',
  'servicios-subsidio-agua-potable': 'subsidio agua potable sap cuenta agua',
  'servicios-fondos-concursables': 'fondos participativos concursables proyectos fondeve subvenciones organizaciones',
  'servicios-pension-invalidez': 'pension basica invalidez pbs discapacidad',
  'servicios-suf': 'suf subsidio unico familiar asignacion familiar',
  'servicios-beca-escolar': 'beca escolar estudiantes colegio utiles',
  'servicios-beca-educacion-superior': 'beca educacion superior universidad instituto estudiantes',
  'servicios-programa-4-a-7': '4 a 7 cuatro a siete cuidado ninos madres',
  'servicios-mujeres-jefas-hogar': 'mujeres jefas de hogar emprendimiento mujer',
  'servicios-violencia-intrafamiliar': 'violencia intrafamiliar vif maltrato denuncia mujer ayuda',
  'servicios-juventud': 'juventud jovenes injuv',
  'servicios-asuntos-religiosos': 'religion iglesias asuntos religiosos culto',
  'servicios-ofertas-trabajo': 'trabajo empleo omil ofertas laborales cesantia busco trabajo',
  'servicios-capacitacion': 'capacitacion cursos sence talleres',
  'servicios-postulacion-practicas': 'practica profesional practicante curriculum cv reclutamiento postular enviar correo',
  'servicios-atencion-veterinaria': 'veterinaria mascotas perro gato vacuna esterilizacion chip operativo',
  'servicios-desratizacion': 'desratizacion ratas ratones plagas fumigacion',
  'contacto-recepcion-opir': 'opir oficina de partes reclamo sugerencia consulta solicitud reclamos',
  'tramites-licencia-nueva': 'licencia conducir nueva clase b examen sacar licencia',
  'tramites-licencia-renovacion': 'licencia conducir renovar renovacion vencida',
  'tramites-licencia-duplicado': 'licencia conducir duplicado perdida robo',
  'tramites-aseo-exencion': 'aseo exencion derechos de aseo basura rebaja',
  'tramites-patentes': 'patente comercial negocio local alcohol pyme',
  'tramites-circulacion': 'permiso de circulacion auto vehiculo patente revision tecnica soap',
  'denuncia-ley-karin': 'ley karin acoso laboral denuncia',
};

const PAGE_SECTION: Partial<Record<PageId, string>> = {
  'municipio-elecciones-cosoc': 'Municipalidad · Elecciones COSOC',
};

const entries: SearchEntry[] = [];
const seen = new Set<string>();

const push = (entry: SearchEntry) => {
  const key = normalize(entry.title);
  if (seen.has(key)) return;
  seen.add(key);
  entries.push(entry);
};

const addLinks = (section: string, links: { label: string; pageId?: PageId; url?: string }[]) => {
  links.forEach((link) => {
    if (link.pageId) {
      PAGE_SECTION[link.pageId] = section;
      push({
        id: `page-${link.pageId}`,
        title: link.label,
        description: MENU_PREVIEW_DESCRIPTIONS[link.pageId] ?? '',
        kind: 'Página',
        section,
        keywords: PAGE_KEYWORDS[link.pageId] ?? '',
        pageId: link.pageId,
      });
    } else if (link.url) {
      push({
        id: `ext-${link.label}`,
        title: link.label,
        description: `Sitio externo · ${new URL(link.url).hostname.replace('www.', '')}`,
        kind: 'Enlace externo',
        section,
        keywords: '',
        url: link.url,
      });
    }
  });
};

// Menú: Municipalidad, Servicios Sociales, Trámites en línea y Pagos
addLinks('Municipalidad', MUNICIPALITY_LINKS);
SOCIAL_GROUPS.forEach((group) => addLinks(`Servicios Sociales · ${group.label}`, group.links));
TRAMITES_GROUPS.forEach((group) => addLinks(`Trámites en línea · ${group.label}`, group.links));
addLinks('Pagos en línea', PAGAR_LINKS);

// Trámites (con requisitos y palabras clave propias)
TRAMITES_DATA.forEach((t) => {
  push({
    id: `tramite-${t.id}`,
    title: t.title,
    description: t.shortDesc,
    kind: 'Trámite',
    section: `${t.category} · ${t.mode}`,
    keywords: `${t.keywords.join(' ')} ${t.requirements.join(' ')} ${t.cost}`,
    pageId: t.externalPaymentUrl ? undefined : t.targetPage,
    url: t.externalPaymentUrl,
  });
});

// Páginas que no están en el menú o que conviene encontrar por su contenido
const extraPages: { pageId: PageId; title: string; description: string; section: string }[] = [
  {
    pageId: 'municipio-elecciones-cosoc',
    title: 'Elecciones COSOC 2027 – 2031',
    description: 'Convocatoria, fechas y horarios de la elección (23 de enero de 2027), padrones y decretos.',
    section: 'Municipalidad · Participación ciudadana',
  },
  {
    pageId: 'denuncia-ley-karin',
    title: 'Canal de Denuncia Ley Karin',
    description: 'Información y canal de denuncia por acoso laboral, sexual y violencia en el trabajo.',
    section: 'Transparencia y probidad',
  },
  {
    pageId: 'contacto-opir',
    title: 'Oficina de Partes, Información y Reclamos (OPIR)',
    description: 'Av. Independencia 3499, lunes a viernes de 08:30 a 14:00 hrs. Correo opir@conchali.cl.',
    section: 'Contacto',
  },
];
extraPages.forEach((p) =>
  push({
    id: `extra-${p.pageId}`,
    title: p.title,
    description: p.description,
    kind: 'Página',
    section: p.section,
    keywords: PAGE_KEYWORDS[p.pageId] ?? '',
    pageId: p.pageId,
  }),
);

// Contenido puntual dentro de páginas (lleva a la página que lo contiene)
const contentItems: { title: string; description: string; pageId: PageId; keywords: string }[] = [
  {
    title: 'Fechas y horarios de la elección COSOC',
    description: 'Sábado 23 de enero de 2027, Salón Cañadilla, Av. Independencia 3499. Segundo proceso el 26 y tercero el 30 de enero.',
    pageId: 'municipio-elecciones-cosoc',
    keywords: 'cuando es la eleccion horario votacion quorum segundo tercer proceso',
  },
  {
    title: 'Observaciones al padrón COSOC',
    description: 'Se pueden presentar hasta el 30 de diciembre de 2026 por OPIR o al correo opir@conchali.cl.',
    pageId: 'municipio-elecciones-cosoc',
    keywords: 'padron reclamo observar carta plazo',
  },
  {
    title: 'Concurso Médico Gabinete Psicotécnico',
    description: 'Bases y etapas del concurso público para el cargo de médico del gabinete psicotécnico.',
    pageId: 'municipio-concursos-publicos',
    keywords: 'bases concurso medico gabinete psicotecnico licencias de conducir',
  },
  {
    title: 'Profesionales Programa Red Local de Apoyos y Cuidados',
    description: 'Convocatoria y bases para cargos del programa Red Local de Apoyos y Cuidados.',
    pageId: 'municipio-concursos-publicos',
    keywords: 'prlac cuidadores profesionales concurso bases',
  },
  {
    title: 'Enviar currículum para prácticas',
    description: 'Envía tu currículum a reclutamientodepersonal@conchali.cl indicando cargo y teléfono.',
    pageId: 'servicios-postulacion-practicas',
    keywords: 'cv correo postular practica reclutamiento',
  },
];
contentItems.forEach((c, i) =>
  push({
    id: `content-${i}`,
    title: c.title,
    description: c.description,
    kind: 'Página',
    section: PAGE_SECTION[c.pageId] ?? 'Contenido del sitio',
    keywords: c.keywords,
    pageId: c.pageId,
  }),
);

// Documentos descargables
const DOCS = '/documents/cosoc';
[
  ['Padrón de Organizaciones Territoriales al 23-12-2026', 'PADRON-ORGANIZACIONES-TERRITORIALES-AL-23-12-2026.pdf'],
  ['Padrón de Organizaciones Funcionales al 23-12-2026', 'PADRON-ORGANIZACIONES-FUNCIONALES-AL-23-12-2026.pdf'],
  ['Padrón de Organizaciones de Interés Público', 'PADRON-DE-ORGANIZACIONES-DE-INTERES-PUBLICO.pdf'],
  ['Decreto Exento N° 1717 · Convocatoria a elecciones COSOC', 'Decreto-Exento-1717-22-12-2026.pdf'],
  ['Decreto N° 1254 · Reglamento del COSOC', 'Decreto-1254-Reglamento.pdf'],
  ['Decreto Exento N° 1135 · Modificación del Reglamento', 'Decreto-Exento-1135-Modificacion-Reglamento-2.pdf'],
  ['Decreto Exento N° 2081 · Modificación del Reglamento', 'Decreto-Exento-2081-Modificacion-Reglamento.pdf'],
].forEach(([title, file]) =>
  push({
    id: `doc-${file}`,
    title,
    description: 'Documento PDF · COSOC',
    kind: 'Documento',
    section: 'Elecciones COSOC',
    keywords: 'pdf descargar documento cosoc reglamento padron decreto',
    url: `${DOCS}/${file}`,
  }),
);

// Enlaces de la barra superior y datos de contacto
TOP_LINKS.forEach((l) =>
  push({
    id: `top-${l.label}`,
    title: l.label,
    description: l.title,
    kind: 'Enlace externo',
    section: 'Transparencia',
    keywords: 'transparencia ley lobby audiencias informacion publica',
    url: l.url,
  }),
);
push({
  id: 'webmail',
  title: 'Webmail municipal',
  description: 'Correo institucional de funcionarios.',
  kind: 'Enlace externo',
  section: 'Funcionarios',
  keywords: 'correo email webmail',
  url: 'https://webmail.conchali.cl',
});

// Noticias
NEWS_DATA.forEach((n) =>
  push({
    id: `news-${n.id}`,
    title: n.title,
    description: n.summary,
    kind: 'Noticia',
    section: `Noticias · ${n.category} · ${n.date}`,
    keywords: `${n.locationTag} ${n.paragraphs.join(' ')}`,
    article: n,
  }),
);

interface Prepared {
  entry: SearchEntry;
  title: string;
  keywords: string;
  description: string;
  section: string;
}

const prepared: Prepared[] = entries.map((entry) => ({
  entry,
  title: normalize(entry.title),
  keywords: normalize(entry.keywords),
  description: normalize(entry.description),
  section: normalize(entry.section),
}));

/** Busca en todo el sitio: todas las palabras escritas deben aparecer en alguna parte. */
export function searchSite(rawQuery: string, limit = 8): SearchEntry[] {
  const tokens = normalize(rawQuery).split(' ').filter(Boolean);
  if (tokens.length === 0) return [];
  const phrase = tokens.join(' ');

  const scored: { entry: SearchEntry; score: number }[] = [];
  for (const item of prepared) {
    let score = 0;
    let matchedAll = true;
    for (const token of tokens) {
      let best = 0;
      if (item.title.split(' ').some((w) => w.startsWith(token))) best = 10;
      else if (item.title.includes(token)) best = 7;
      else if (item.keywords.includes(token)) best = 5;
      else if (item.section.includes(token)) best = 3;
      else if (item.description.includes(token)) best = 2;
      if (best === 0) {
        matchedAll = false;
        break;
      }
      score += best;
    }
    if (!matchedAll) continue;
    if (item.title.includes(phrase)) score += 8;
    if (item.entry.kind === 'Trámite') score += 2;
    if (item.entry.kind === 'Noticia') score -= 1;
    scored.push({ entry: item.entry, score });
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, limit).map((s) => s.entry);
}
