export type PageId =
  | 'inicio'
  | 'municipio-alcaldia'
  | 'municipio-concejo'
  | 'municipio-cosoc'
  | 'municipio-elecciones-cosoc'
  | 'municipio-organigrama'
  | 'municipio-dependencias'
  | 'municipio-juzgado-policia-local'
  | 'municipio-concursos-publicos'
  | 'municipio-cuenta-publica'
  | 'municipio-plan-regulador'
  | 'tramites-circulacion'
  | 'tramites-patentes'
  | 'tramites-aseo'
  | 'tramites-aseo-exencion'
  | 'tramites-tag'
  | 'tramites-licencia'
  | 'tramites-licencia-nueva'
  | 'tramites-licencia-renovacion'
  | 'tramites-licencia-duplicado'
  | 'tramites-residencia'
  | 'tramites-todos'
  | 'servicios-dideco'
  | 'servicios-ayudas-sociales'
  | 'servicios-asistencia-social'
  | 'servicios-pension-invalidez'
  | 'servicios-suf'
  | 'servicios-beca-escolar'
  | 'servicios-beca-educacion-superior'
  | 'servicios-fondos-concursables'
  | 'servicios-rsh'
  | 'servicios-omil'
  | 'servicios-veterinaria'
  | 'servicios-adulto-mayor'
  | 'servicios-turismo-familiar'
  | 'servicios-inclusion-social'
  | 'servicios-subsidio-agua-potable'
  | 'servicios-ofertas-trabajo'
  | 'servicios-capacitacion'
  | 'servicios-postulacion-practicas'
  | 'servicios-programa-4-a-7'
  | 'servicios-mujeres-jefas-hogar'
  | 'servicios-violencia-intrafamiliar'
  | 'servicios-juventud'
  | 'servicios-asuntos-religiosos'
  | 'municipio-constitucion-organizaciones'
  | 'servicios-atencion-veterinaria'
  | 'servicios-desratizacion'
  | 'contacto-recepcion-opir'
  | 'servicios-salud-educacion'
  | 'cultura-biblioteca'
  | 'cultura-leganes'
  | 'cultura-polideportivo'
  | 'contacto-opir'
  | 'denuncia-ley-karin'
  | 'transparencia'
  | 'portal-lobby'
  | 'arquitectura-wordpress';

export interface TramiteItem {
  id: string;
  title: string;
  shortDesc: string;
  category: 'Pagos y Patentes' | 'Tránsito' | 'Social y Salud' | 'Atención Ciudadana';
  mode: 'En línea' | 'Presencial / Hora' | 'Mixto';
  iconName:
    | 'Car'
    | 'IdCard'
    | 'Trash2'
    | 'Store'
    | 'Users'
    | 'HeartPulse'
    | 'FileText'
    | 'ShieldAlert'
    | 'Home'
    | 'Receipt';
  featured: boolean;
  keywords: string[];
  targetPage: PageId;
  externalPaymentUrl?: string;
  externalGatewayName?: string;
  actionLabel: string;
  isPrimaryOnlineAction?: boolean;
  requirements: string[];
  cost: string;
  processingTime: string;
  officeLocation: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  category: 'Obras' | 'Comunidad' | 'Cultura' | 'Salud' | 'Medio Ambiente';
  date: string;
  author: string;
  summary: string;
  imageUrl: string;
  imageAlt: string;
  gallery?: { url: string; alt: string }[];
  paragraphs: string[];
  locationTag: string;
}

export interface WorkshopEvent {
  id: string;
  title: string;
  day: string;
  month: string;
  time: string;
  venue: string;
  address: string;
  category: string;
  spotsAvailable: number;
  instructor: string;
  description: string;
  requirements: string;
}

export interface MunicipalDependency {
  id: string;
  name: string;
  shortName: string;
  address: string;
  hours: string;
  phone: string;
  emergencyPhone?: string;
  services: string[];
  metroAccess?: string;
  mapCoords: { x: number; y: number };
  description?: string;
  type: 'consistorial' | 'transito' | 'social' | 'seguridad' | 'cultura' | 'deporte' | 'aseo';
}

export interface ExternalRedirectTarget {
  title: string;
  gatewayName: string;
  url: string;
  description: string;
}