import React, { useEffect, useRef, useState } from 'react';
import {
  Accessibility,
  ArrowRight,
  Banknote,
  Building2,
  Briefcase,
  Brush,
  CarFront,
  ChevronDown,
  ChevronRight,
  Contrast,
  CreditCard,
  Crown,
  ExternalLink,
  Eye,
  FileText,
  HandHeart,
  HardHat,
  IdCard,
  Inbox,
  LampDesk,
  Landmark,
  MapPin,
  Menu,
  PawPrint,
  Phone,
  Receipt,
  Scale,
  ScrollText,
  Store,
  Trash2,
  Users,
  Venus,
  Wallet,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { ExternalRedirectTarget, PageId } from '../types/portal';
import { TRAMITES_DATA } from '../data/municipalData';
import { MunicipalShield } from './MunicipalShield';
import alcaldeCommunityImage from '../assets/images/alcalde-comunidad.jpg';
import alcaldePortraitImage from '../assets/images/alcalde-menu.jpg';
import civicImage from '../assets/images/hero_conchali_civic_1795294792667.jpg';
import cultureImage from '../assets/images/news_cultura_leganes_1795294792847.jpg';
import dependenciesImage from '../assets/images/dependencias-municipales.png';
import healthImage from '../assets/images/news_salud_cesfam_1795294793921.jpg';
import worksImage from '../assets/images/news_obras_pavimentacion_1795294792060.jpg';
import concejalesImage from '../assets/images/menu-previews/concejales.png';
import concursosPublicosImage from '../assets/images/menu-previews/concursos-publicos.png';
import cosocImage from '../assets/images/menu-previews/cosoc-conchali.png';
import juzgadoImage from '../assets/images/menu-previews/juzgado-policia-local.png';
import registroCivilImage from '../assets/images/menu-previews/registro-civil-conchali.png';
import adultoMayorImage from '../assets/images/menu-previews/adulto-mayor.png';
import turismoImage from '../assets/images/menu-previews/turismo.png';
import inclusionSocialImage from '../assets/images/menu-previews/inclusion-social.png';
import subsidioAguaImage from '../assets/images/menu-previews/subsidio-agua-potable.png';
import fondosParticipativosImage from '../assets/images/menu-previews/fondos-participativos.png';
import pensionInvalidezImage from '../assets/images/menu-previews/pension-basica-invalidez.png';
import subsidioFamiliarImage from '../assets/images/menu-previews/subsidio-unico-familiar.png';
import becaEscolarImage from '../assets/images/menu-previews/beca-escolar.png';
import becaSuperiorImage from '../assets/images/menu-previews/beca-educacion-superior.png';
import programa4a7Image from '../assets/images/menu-previews/programa-4-a-7.png';
import mujeresJefasHogarImage from '../assets/images/menu-previews/mujeres-jefas-hogar.png';
import violenciaIntrafamiliarImage from '../assets/images/menu-previews/violencia-intrafamiliar.png';
import juventudImage from '../assets/images/menu-previews/juventud.png';
import asuntosReligiososImage from '../assets/images/menu-previews/asuntos-religiosos.png';
import ofertasTrabajoImage from '../assets/images/menu-previews/ofertas-trabajo.png';
import capacitacionesImage from '../assets/images/menu-previews/capacitaciones.png';
import postulacionPracticasImage from '../assets/images/menu-previews/postulacion-practicas.png';
import atencionVeterinariaImage from '../assets/images/menu-previews/atencion-veterinaria.png';
import desratizacionImage from '../assets/images/menu-previews/desratizacion.png';
import constitucionOrganizacionesImage from '../assets/images/menu-previews/constitucion-organizaciones.png';
import oficinaPartesImage from '../assets/images/menu-previews/oficina-partes-opir.png';
import denunciaLuminariaImage from '../assets/images/menu-previews/denuncia-luminaria.png';
import domEnLineaImage from '../assets/images/menu-previews/dom-en-linea.png';
import licenciaNuevaImage from '../assets/images/menu-previews/licencia-nueva.png';
import renovacionLicenciaImage from '../assets/images/menu-previews/renovacion-licencia.png';
import duplicadoLicenciaImage from '../assets/images/menu-previews/duplicado-licencia.png';
import patentesComercialesImage from '../assets/images/menu-previews/patentes-comerciales.png';
import permisosCirculacionImage from '../assets/images/menu-previews/permisos-circulacion.png';
import pagoDerechosAseoImage from '../assets/images/menu-previews/pago-derechos-aseo.png';
import multasImage from '../assets/images/menu-previews/multas.png';
import pagosVariosImage from '../assets/images/menu-previews/pagos-varios.png';
import exencionDerechosAseoImage from '../assets/images/menu-previews/exencion-derechos-aseo.png';
import convenioTagImage from '../assets/images/menu-previews/convenio-tag.png';
import pagosEnLineaPanelImage from '../assets/images/menu-previews/panel-pagos-en-linea.png';
import tramitesEnLineaPanelImage from '../assets/images/menu-previews/panel-tramites-en-linea.png';
import serviciosSocialesPanelImage from '../assets/images/menu-previews/panel-servicios-sociales.png';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onRequestRedirect: (target: ExternalRedirectTarget) => void;
  fontScale: number;
  onChangeFontScale: (delta: number) => void;
  highContrast: boolean;
  onToggleHighContrast: () => void;
}

type MenuKey = 'municipio' | 'sociales' | 'tramites' | 'pagar';

type MenuLink = { label: string; pageId?: PageId; url?: string; disabled?: boolean };

type MenuGroup = { label: string; icon: LucideIcon; links: MenuLink[] };

export const MUNICIPALITY_LINKS = [
  { label: 'Alcalde', pageId: 'municipio-alcaldia' },
  { label: 'Concejales', pageId: 'municipio-concejo' },
  { label: 'Concursos Públicos', pageId: 'municipio-concursos-publicos' },
  { label: 'COSOC Conchalí', pageId: 'municipio-cosoc' },
  { label: 'Dependencias Municipales', pageId: 'municipio-dependencias' },
  { label: 'Juzgado Policía Local', pageId: 'municipio-juzgado-policia-local' },
  { label: 'Registro Civil Conchalí', url: 'https://www.registrocivil.cl/' },
] satisfies MenuLink[];

export const SOCIAL_GROUPS: MenuGroup[] = [
  {
    label: 'Ayudas Sociales',
    icon: HandHeart,
    links: [
      { label: 'Adulto Mayor', pageId: 'servicios-adulto-mayor' },
      { label: 'Turismo', pageId: 'servicios-turismo-familiar' },
      { label: 'Inclusión Social', pageId: 'servicios-inclusion-social' },
      { label: 'Subsidio Agua Potable', pageId: 'servicios-subsidio-agua-potable' },
      { label: 'Fondos Participativos', pageId: 'servicios-fondos-concursables' },
    ],
  },
  {
    label: 'Asistencia Social',
    icon: Accessibility,
    links: [
      { label: 'Pensión Básica por Invalidez', pageId: 'servicios-pension-invalidez' },
      { label: 'Subsidio Único Familiar', pageId: 'servicios-suf' },
      { label: 'Beca Escolar', pageId: 'servicios-beca-escolar' },
      { label: 'Beca Educación Superior', pageId: 'servicios-beca-educacion-superior' },
    ],
  },
  {
    label: 'Mujer',
    icon: Venus,
    links: [
      { label: 'Programa 4 a 7', pageId: 'servicios-programa-4-a-7' },
      { label: 'Programa Mujeres Jefas de Hogar', pageId: 'servicios-mujeres-jefas-hogar' },
      { label: 'Violencia Intrafamiliar', pageId: 'servicios-violencia-intrafamiliar' },
      { label: 'Juventud', pageId: 'servicios-juventud' },
      { label: 'Asuntos Religiosos', pageId: 'servicios-asuntos-religiosos' },
    ],
  },
  {
    label: 'Laboral',
    icon: Briefcase,
    links: [
      { label: 'Ofertas de Trabajo', pageId: 'servicios-ofertas-trabajo' },
      { label: 'Capacitaciones', pageId: 'servicios-capacitacion' },
      { label: 'Postulación a Prácticas', pageId: 'servicios-postulacion-practicas' },
    ],
  },
  {
    label: 'Veterinaria Municipal',
    icon: PawPrint,
    links: [
      { label: 'Atención Veterinaria', pageId: 'servicios-atencion-veterinaria' },
      { label: 'Desratización', pageId: 'servicios-desratizacion' },
    ],
  },
  {
    label: 'Secretaría Municipal',
    icon: ScrollText,
    links: [{ label: 'Constitución de Organizaciones', pageId: 'municipio-constitucion-organizaciones' }],
  },
  {
    label: 'Oficina de Partes',
    icon: Inbox,
    links: [{ label: 'Recepción de parte, reclamo o sugerencia', pageId: 'contacto-recepcion-opir' }],
  },
];

type TramitesOnlineLink =
  | { label: string; type: 'page'; pageId: PageId }
  | { label: string; type: 'external'; url: string }
  | { label: string; type: 'empty' };

type TramitesOnlineGroup = {
  label: string;
  icon: LucideIcon;
  links: TramitesOnlineLink[];
};

const TRAMITES_ONLINE_COLUMNS: TramitesOnlineGroup[][] = [
  [
    {
      label: 'Dirección de Obras',
      icon: HardHat,
      links: [{ label: 'DOM en Línea', type: 'external', url: 'https://domenlinea.minvu.cl/' }],
    },
    {
      label: 'Licencias de Conducir',
      icon: CarFront,
      links: [
        { label: 'Obtener Licencia Nueva', type: 'page', pageId: 'tramites-licencia-nueva' },
        { label: 'Renovación Licencia', type: 'page', pageId: 'tramites-licencia-renovacion' },
        { label: 'Duplicado de Licencia', type: 'page', pageId: 'tramites-licencia-duplicado' },
      ],
    },
    {
      label: 'Luminarias',
      icon: LampDesk,
      links: [{ label: 'Denuncia de Luminaria Defectuosa', type: 'empty' }],
    },
  ],
];

type TramitesOnlineQuickLink =
  | { label: string; type: 'page'; pageId: PageId }
  | { label: string; type: 'external'; url: string };

const TRAMITES_ONLINE_QUICK_LINKS: TramitesOnlineQuickLink[] = [
  {
    label: 'Multas',
    type: 'external',
    url: 'https://pago.smc.cl/pagoRMNPv2/muni/conchali.aspx',
  },
  {
    label: 'Convenio TAG',
    type: 'external',
    url: 'https://appl.smc.cl/PagoVARIOS/muni/conchali.aspx',
  },
  {
    label: 'Pagos Varios',
    type: 'external',
    url: 'https://pago.smc.cl/pagoVARIOSv2/muni/conchali.aspx',
  },
];

export const PAGAR_LINKS: MenuLink[] = [
  { label: 'Patentes Comerciales', pageId: 'tramites-patentes' },
  { label: 'Permisos de Circulación', pageId: 'tramites-circulacion' },
  { label: 'Exención Derechos de Aseo', pageId: 'tramites-aseo-exencion' },
  ...TRAMITES_DATA.flatMap((tramite) =>
    tramite.id !== 'multas-tag' &&
    tramite.id !== 'permiso-circulacion' &&
    tramite.id !== 'patentes-comerciales' &&
    tramite.externalPaymentUrl
      ? [{ label: tramite.title, url: tramite.externalPaymentUrl }]
      : []
  ),
  ...TRAMITES_ONLINE_QUICK_LINKS.flatMap((link) =>
    link.type === 'external' ? [{ label: link.label, url: link.url }] : []
  ),
];

const toMenuLink = (link: TramitesOnlineLink | TramitesOnlineQuickLink): MenuLink =>
  link.type === 'page'
    ? { label: link.label, pageId: link.pageId }
    : link.type === 'external'
      ? { label: link.label, url: link.url }
      : { label: link.label, disabled: true };

export const TRAMITES_GROUPS: MenuGroup[] = [
  ...TRAMITES_ONLINE_COLUMNS.flat().map((group) => ({ ...group, links: group.links.map(toMenuLink) })),
];

export const TOP_LINKS = [
  {
    label: 'Transparencia Activa',
    title: 'Transparencia Activa Ley de Transparencia',
    icon: Eye,
    url: 'https://www.portaltransparencia.cl/PortalPdT/directorio-de-organismos-regulados/?org=MU062',
  },
  {
    label: 'Solicitar Información',
    title: 'Solicitar Información Ley de Transparencia',
    icon: FileText,
    url: 'https://www.portaltransparencia.cl/PortalPdT/web/guest/directorio-de-organismos-regulados?p_p_id=pdtorganismos_WAR_pdtorganismosportlet&orgcode=4e09b6516f56031b388b2060db53fc06',
  },
  {
    label: 'Ley del Lobby',
    title: 'Plataforma Ley del Lobby',
    icon: Scale,
    url: 'https://www.leylobby.gob.cl/instituciones/MU062',
  },
];

const MUNICIPALITY_DETAILS: Record<string, { icon: LucideIcon; text: string }> = {
  Alcalde: { icon: Crown, text: 'La máxima autoridad comunal' },
  Concejales: { icon: Users, text: 'Concejo Municipal de Conchalí' },
  'Concursos Públicos': { icon: Briefcase, text: 'Postula a cargos municipales' },
  'COSOC Conchalí': { icon: HandHeart, text: 'Consejo de la sociedad civil' },
  'Dependencias Municipales': { icon: MapPin, text: 'Direcciones y horarios' },
  'Juzgado Policía Local': { icon: Scale, text: 'Causas, multas y formularios' },
  'Registro Civil Conchalí': { icon: IdCard, text: 'Sitio del Registro Civil' },
};

const PAYMENT_ICONS: Record<string, LucideIcon> = {
  'Pago Permiso de Circulación': CarFront,
  'Permisos de Circulación': CarFront,
  'Pago Derechos de Aseo': Trash2,
  'Exención Derechos de Aseo': Brush,
  'Patentes Comerciales': Store,
  Multas: Receipt,
  'Convenio TAG': CreditCard,
  'Pagos Varios': Wallet,
};

export const MENU_PREVIEW_DESCRIPTIONS: Partial<Record<PageId, string>> = {
  'municipio-alcaldia': 'Conoce al alcalde y su trabajo junto a las vecinas y vecinos de Conchalí.',
  'municipio-concejo': 'Revisa quiénes integran el Concejo Municipal y su labor comunal.',
  'municipio-concursos-publicos': 'Encuentra convocatorias vigentes y oportunidades para trabajar en el municipio.',
  'municipio-cosoc': 'Conoce el Consejo Comunal de Organizaciones de la Sociedad Civil y sus funciones.',
  'municipio-dependencias': 'Ubica las direcciones municipales, sus servicios y lugares de atención.',
  'municipio-juzgado-policia-local': 'Información sobre causas, trámites y atención del Juzgado de Policía Local.',
  'municipio-constitucion-organizaciones': 'Orientación para constituir y registrar organizaciones comunitarias.',
  'servicios-adulto-mayor': 'Programas, orientación y actividades municipales para personas mayores.',
  'servicios-turismo-familiar': 'Conoce las alternativas de turismo familiar y recreación disponibles.',
  'servicios-inclusion-social': 'Apoyos y orientación para avanzar hacia una comuna más inclusiva.',
  'servicios-subsidio-agua-potable': 'Infórmate sobre los requisitos para solicitar el subsidio de agua potable.',
  'servicios-fondos-concursables': 'Revisa fondos participativos y oportunidades para organizaciones comunitarias.',
  'servicios-pension-invalidez': 'Orientación para acceder a la Pensión Básica Solidaria de Invalidez.',
  'servicios-suf': 'Información y requisitos para solicitar el Subsidio Único Familiar.',
  'servicios-beca-escolar': 'Conoce los apoyos y requisitos de las becas escolares municipales.',
  'servicios-beca-educacion-superior': 'Información sobre becas y apoyo para estudiantes de educación superior.',
  'servicios-programa-4-a-7': 'Apoyo para mujeres responsables de niñas y niños entre 6 y 13 años.',
  'servicios-mujeres-jefas-hogar': 'Programa de fortalecimiento de la autonomía económica de las mujeres.',
  'servicios-violencia-intrafamiliar': 'Encuentra orientación y apoyo municipal ante situaciones de violencia.',
  'servicios-juventud': 'Programas, actividades y orientación para jóvenes de la comuna.',
  'servicios-asuntos-religiosos': 'Información y apoyo para comunidades y organizaciones religiosas.',
  'servicios-ofertas-trabajo': 'Revisa ofertas laborales y servicios municipales de intermediación.',
  'servicios-capacitacion': 'Conoce cursos y oportunidades de capacitación para la comunidad.',
  'servicios-postulacion-practicas': 'Información para postular a prácticas profesionales en la municipalidad.',
  'servicios-atencion-veterinaria': 'Atención, vacunación y orientación para el cuidado de mascotas.',
  'servicios-desratizacion': 'Solicita orientación municipal sobre control de plagas y desratización.',
  'contacto-recepcion-opir': 'Ingresa consultas, reclamos o sugerencias y conoce cómo hacer seguimiento.',
  'tramites-licencia-nueva': 'Requisitos y pasos para obtener una licencia de conducir por primera vez.',
  'tramites-licencia-renovacion': 'Revisa cómo renovar tu licencia de conducir y qué documentos necesitas.',
  'tramites-licencia-duplicado': 'Conoce los requisitos para solicitar un duplicado de licencia.',
  'tramites-aseo-exencion': 'Infórmate sobre los requisitos para solicitar exención de derechos de aseo.',
};

const MENU_PREVIEW_IMAGES: Partial<Record<PageId, string>> = {
  'municipio-alcaldia': alcaldePortraitImage,
  'municipio-concejo': concejalesImage,
  'municipio-concursos-publicos': concursosPublicosImage,
  'municipio-cosoc': cosocImage,
  'municipio-dependencias': dependenciesImage,
  'municipio-juzgado-policia-local': juzgadoImage,
  'municipio-constitucion-organizaciones': constitucionOrganizacionesImage,
  'servicios-adulto-mayor': adultoMayorImage,
  'servicios-turismo-familiar': turismoImage,
  'servicios-inclusion-social': inclusionSocialImage,
  'servicios-subsidio-agua-potable': subsidioAguaImage,
  'servicios-fondos-concursables': fondosParticipativosImage,
  'servicios-pension-invalidez': pensionInvalidezImage,
  'servicios-suf': subsidioFamiliarImage,
  'servicios-beca-escolar': becaEscolarImage,
  'servicios-beca-educacion-superior': becaSuperiorImage,
  'servicios-programa-4-a-7': programa4a7Image,
  'servicios-mujeres-jefas-hogar': mujeresJefasHogarImage,
  'servicios-violencia-intrafamiliar': violenciaIntrafamiliarImage,
  'servicios-juventud': juventudImage,
  'servicios-asuntos-religiosos': asuntosReligiososImage,
  'servicios-ofertas-trabajo': ofertasTrabajoImage,
  'servicios-capacitacion': capacitacionesImage,
  'servicios-postulacion-practicas': postulacionPracticasImage,
  'servicios-atencion-veterinaria': atencionVeterinariaImage,
  'servicios-desratizacion': desratizacionImage,
  'contacto-recepcion-opir': oficinaPartesImage,
  'tramites-licencia-nueva': licenciaNuevaImage,
  'tramites-licencia-renovacion': renovacionLicenciaImage,
  'tramites-licencia-duplicado': duplicadoLicenciaImage,
  'tramites-circulacion': permisosCirculacionImage,
  'tramites-patentes': patentesComercialesImage,
  'tramites-aseo': pagoDerechosAseoImage,
  'tramites-aseo-exencion': exencionDerechosAseoImage,
};

const MENU_PREVIEW_IMAGES_BY_LABEL: Record<string, string> = {
  'Registro Civil Conchalí': registroCivilImage,
  'DOM en Línea': domEnLineaImage,
  'Denuncia de Luminaria Defectuosa': denunciaLuminariaImage,
  'Pago Permiso de Circulación': permisosCirculacionImage,
  'Pago Derechos de Aseo': pagoDerechosAseoImage,
  'Convenio TAG': convenioTagImage,
  'Pagos Varios': pagosVariosImage,
  Multas: multasImage,
};

const DEFAULT_MENU_IMAGES: Record<string, string> = {
  'Tu Municipalidad': dependenciesImage,
  'Servicios Sociales': serviciosSocialesPanelImage,
  'Trámites en Línea': tramitesEnLineaPanelImage,
};

const containsPage = (groups: MenuGroup[], page: PageId) =>
  groups.some((group) => group.links.some((link) => link.pageId === page));

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onRequestRedirect,
  fontScale,
  onChangeFontScale,
  highContrast,
  onToggleHighContrast,
}) => {
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuKey | null>(null);
  const [hoveredItem, setHoveredItem] = useState<{ link: MenuLink; icon: LucideIcon } | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
    setHoveredItem(null);
  };

  const previewDetails = (link: MenuLink) => {
    const tramite = TRAMITES_DATA.find(
      (item) =>
        item.targetPage === link.pageId ||
        item.title === link.label ||
        (link.label === 'Multas' && item.id === 'multas-tag'),
    );
    const description =
      (link.pageId && MENU_PREVIEW_DESCRIPTIONS[link.pageId]) ||
      tramite?.shortDesc ||
      MUNICIPALITY_DETAILS[link.label]?.text ||
      (link.disabled
        ? 'Este servicio aún no está disponible en línea.'
        : link.url
          ? `Accede a la plataforma oficial de ${link.label}.`
          : `Información, orientación y atención municipal para ${link.label}.`);
    const image =
      (link.pageId && MENU_PREVIEW_IMAGES[link.pageId]) ||
      MENU_PREVIEW_IMAGES_BY_LABEL[link.label] ||
      civicImage;

    return { description, image };
  };

  const renderPreviewContent = (
    Icon: LucideIcon,
    title: string,
    text: string,
    action: { label: string; onClick: () => void },
    defaultImage: string,
  ) => {
    const preview = hoveredItem ? previewDetails(hoveredItem.link) : null;
    const PreviewIcon = hoveredItem?.icon ?? Icon;

    return (
      <div className="flex flex-col gap-3 bg-gradient-to-br from-[#72019c] to-[#3A0151] p-6 text-white">
        <span className="grid place-items-center w-12 h-12 rounded-xl bg-white/15">
          <PreviewIcon className="w-6 h-6" aria-hidden="true" />
        </span>
        <p className="font-display font-extrabold text-[22px] leading-tight">
          {hoveredItem?.link.label ?? title}
        </p>
        <p className="text-[13.5px] leading-relaxed text-white/85">
          {preview?.description ?? text}
        </p>
        <img
          src={preview?.image ?? defaultImage}
          alt={hoveredItem ? `Imagen relacionada con ${hoveredItem.link.label}` : `Imagen de ${title}`}
          className={`mt-1 w-full rounded-lg object-cover ${hoveredItem?.link.pageId === 'municipio-alcaldia' ? 'h-52 object-center' : 'h-32'}`}
        />
        {hoveredItem?.link.pageId ? (
          <button
            type="button"
            onClick={() => go(hoveredItem.link.pageId!)}
            className="mt-auto inline-flex items-center justify-between gap-2 rounded-lg bg-white px-4 py-2.5 text-[13.5px] font-bold text-[#72019c] hover:bg-[#F2ECF6] cursor-pointer"
          >
            Ver {hoveredItem.link.label}
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        ) : hoveredItem?.link.url ? (
          <a
            href={hoveredItem.link.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeAll}
            className="mt-auto inline-flex items-center justify-between gap-2 rounded-lg bg-white px-4 py-2.5 text-[13.5px] font-bold text-[#72019c] hover:bg-[#F2ECF6]"
          >
            Abrir {hoveredItem.link.label}
            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        ) : hoveredItem ? null : (
          <button
            type="button"
            onClick={action.onClick}
            className="mt-auto inline-flex items-center justify-between gap-2 rounded-lg bg-white px-4 py-2.5 text-[13.5px] font-bold text-[#72019c] hover:bg-[#F2ECF6] cursor-pointer"
          >
            {action.label}
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        )}
      </div>
    );
  };

  const renderCompactPreview = () => {
    if (!hoveredItem) return null;
    const preview = previewDetails(hoveredItem.link);
    const PreviewIcon = hoveredItem.icon;

    return (
      <aside className="mx-3 mb-3 rounded-xl border border-[#E8E1EE] bg-[#FAF8FC] p-3 hc-card">
        <div className="mb-2 flex items-center gap-2 font-semibold text-[#72019c] hc-link">
          <PreviewIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{hoveredItem.link.label}</span>
        </div>
        <p className="mb-3 text-sm text-[#4A5568] hc-muted">{preview.description}</p>
        <img
          src={preview.image}
          alt={`Imagen relacionada con ${hoveredItem.link.label}`}
          className="h-36 w-full rounded-lg object-cover"
        />
      </aside>
    );
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
        setHoveredItem(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAll();
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const go = (page: PageId) => {
    closeAll();
    onNavigate(page);
  };

  const renderLink = (link: MenuLink, Icon: LucideIcon = FileText) => {
    const active = link.pageId === currentPage;
    const style = `group flex w-full items-center justify-between gap-3 rounded-md px-3 py-2 min-h-10 text-left text-[14px] leading-snug transition-colors ${
      active
        ? 'bg-[#F2ECF6] text-[#72019c] font-semibold hc-link'
        : 'text-[#1A2332] hover:bg-[#F2ECF6] hover:text-[#72019c] hc-text'
    }`;

    if (link.disabled) {
      return (
        <span
          key={link.label}
          tabIndex={0}
          onMouseEnter={() => setHoveredItem({ link, icon: Icon })}
          onFocus={() => setHoveredItem({ link, icon: Icon })}
          className="flex items-center justify-between gap-3 px-3 py-2 min-h-10 text-[14px] leading-snug text-[#4A5568] hc-muted"
        >
          {link.label}
          <span className="shrink-0 rounded-full bg-[#F4F6F9] hc-surface px-2 py-0.5 text-[11px] font-semibold">Pronto</span>
        </span>
      );
    }
    if (link.url) {
      return (
        <a
          key={link.label}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={closeAll}
          onMouseEnter={() => setHoveredItem({ link, icon: Icon })}
          onFocus={() => setHoveredItem({ link, icon: Icon })}
          className={style}
        >
          {link.label}
          <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-50 group-hover:opacity-100" aria-label="(se abre en una pestaña nueva)" />
        </a>
      );
    }
    return (
      <button
        key={link.label}
        type="button"
        onClick={() => go(link.pageId!)}
        onMouseEnter={() => setHoveredItem({ link, icon: Icon })}
        onFocus={() => setHoveredItem({ link, icon: Icon })}
        aria-current={active ? 'page' : undefined}
        className={`${style} cursor-pointer`}
      >
        {link.label}
        <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-0 group-hover:opacity-100" aria-hidden="true" />
      </button>
    );
  };

  const renderGroup = (group: MenuGroup) => {
    const Icon = group.icon;
    return (
      <section key={group.label} className="break-inside-avoid mb-4 rounded-xl border border-[#E8E1EE] bg-white hc-card p-2">
        <h3 className="flex items-center gap-3 px-2 py-1.5 text-[14px] font-bold text-[#1A2332] hc-text">
          <span className="grid place-items-center w-9 h-9 shrink-0 rounded-lg bg-[#F2ECF6] text-[#72019c] hc-surface hc-link">
            <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
          </span>
          {group.label}
        </h3>
        <div className="mt-1">{group.links.map((link) => renderLink(link, group.icon))}</div>
      </section>
    );
  };

  const renderTile = (link: MenuLink, Icon: LucideIcon, text?: string) => {
    const active = link.pageId === currentPage;
    const style = `group flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-all hover:border-[#72019c] hover:shadow-md hc-card cursor-pointer ${
      active ? 'border-[#72019c] bg-[#F2ECF6]' : 'border-[#E8E1EE] bg-white'
    }`;
    const content = (
      <>
        <span className="grid place-items-center w-11 h-11 shrink-0 rounded-lg bg-[#F2ECF6] text-[#72019c] transition-colors group-hover:bg-[#72019c] group-hover:text-white hc-surface">
          <Icon className="w-5 h-5" aria-hidden="true" />
        </span>
        <span className="flex-1 min-w-0">
          <span className="block text-[14px] font-bold leading-snug text-[#1A2332] hc-text">{link.label}</span>
          {text && <span className="block text-[12.5px] leading-snug text-[#4A5568] hc-muted">{text}</span>}
        </span>
        {link.url ? (
          <ExternalLink className="w-4 h-4 shrink-0 text-[#72019c] opacity-50 group-hover:opacity-100 hc-link" aria-label="(se abre en una pestaña nueva)" />
        ) : (
          <ArrowRight className="w-4 h-4 shrink-0 text-[#72019c] opacity-0 group-hover:opacity-100 hc-link" aria-hidden="true" />
        )}
      </>
    );
    return link.url ? (
      <a
        key={link.label}
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={closeAll}
        onMouseEnter={() => setHoveredItem({ link, icon: Icon })}
        onFocus={() => setHoveredItem({ link, icon: Icon })}
        className={style}
      >
        {content}
      </a>
    ) : (
      <button
        key={link.label}
        type="button"
        onClick={() => go(link.pageId!)}
        onMouseEnter={() => setHoveredItem({ link, icon: Icon })}
        onFocus={() => setHoveredItem({ link, icon: Icon })}
        className={style}
      >
        {content}
      </button>
    );
  };

  const megaPanel = (
    Icon: LucideIcon,
    title: string,
    text: string,
    action: { label: string; onClick: () => void },
    children: React.ReactNode,
  ) => (
    <div className="menu-panel absolute inset-x-0 top-full px-6 pt-2">
      <div className="max-w-[1232px] mx-auto grid grid-cols-[260px_1fr] max-h-[calc(100vh-9rem)] overflow-hidden rounded-2xl border border-[#DDE3EA] bg-white hc-card shadow-2xl">
        {renderPreviewContent(Icon, title, text, action, DEFAULT_MENU_IMAGES[title] ?? civicImage)}
        <div className="min-h-0 overflow-y-auto bg-[#FAF8FC] hc-surface p-5">{children}</div>
      </div>
    </div>
  );

  const menuButton = (key: MenuKey, label: string, active: boolean) => (
    <button
      type="button"
      onClick={() => {
        setHoveredItem(null);
        setOpenMenu((prev) => (prev === key ? null : key));
      }}
      aria-expanded={openMenu === key}
      className={`inline-flex h-11 items-center gap-1.5 rounded-lg border-2 bg-transparent px-4 text-[15px] font-semibold whitespace-nowrap cursor-pointer transition-colors hover:border-[#72019c] hover:bg-[#72019c]/10 hover:text-[#72019c] ${
        openMenu === key || active ? 'border-[#72019c] bg-[#72019c]/10 text-[#72019c]' : 'border-[#237A3B] text-[#237A3B]'
      }`}
    >
      {label}
      <ChevronDown className={`w-4 h-4 transition-transform ${openMenu === key ? 'rotate-180' : ''}`} aria-hidden="true" />
    </button>
  );

  const isMunicipio = MUNICIPALITY_LINKS.some((item) => 'pageId' in item && item.pageId === currentPage);

  const accessibility = (size: string) => (
    <div className="flex items-center gap-1.5" role="group" aria-label="Herramientas de accesibilidad">
      <button type="button" onClick={() => onChangeFontScale(-0.125)} disabled={fontScale <= 1} aria-label="Disminuir tamaño de texto" className={`${size} rounded border border-current/30 text-xs font-bold cursor-pointer disabled:opacity-40`}>
        A-
      </button>
      <button type="button" onClick={() => onChangeFontScale(0.125)} disabled={fontScale >= 1.25} aria-label="Aumentar tamaño de texto" className={`${size} rounded border border-current/30 text-xs font-bold cursor-pointer disabled:opacity-40`}>
        A+
      </button>
      <button type="button" onClick={onToggleHighContrast} aria-pressed={highContrast} aria-label="Alto contraste" title="Alto contraste" className={`${size} inline-flex items-center justify-center rounded border cursor-pointer ${highContrast ? 'bg-[#FFD400] text-black border-[#FFD400]' : 'border-current/30'}`}>
        <Contrast className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </div>
  );

  const mobileAccordion = (key: MenuKey, label: string, children: React.ReactNode) => (
    <div className="border-b border-[#DDE3EA]">
      <button
        type="button"
        onClick={() => {
          setHoveredItem(null);
          setMobileSection((s) => (s === key ? null : key));
        }}
        aria-expanded={mobileSection === key}
        className="w-full flex items-center justify-between py-3 px-3 min-h-12 font-semibold text-base cursor-pointer"
      >
        {label}
        <ChevronDown className={`w-5 h-5 transition-transform ${mobileSection === key ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {mobileSection === key && (
        <>
          <div className="pb-3">{children}</div>
          {renderCompactPreview()}
        </>
      )}
    </div>
  );

  return (
    <header ref={headerRef} className="sticky top-0 z-40 w-full bg-white border-b border-[#DDE3EA] hc-surface shadow-sm">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#72019c] focus:text-white focus:rounded-md focus:font-semibold"
      >
        Saltar al contenido principal
      </a>

      <div className="h-1 bg-gradient-to-r from-[#72019c] via-[#B455D6] to-[#237A3B]" aria-hidden="true" />

      {/* Barra superior */}
      <div className="hidden xl:block bg-[#4E016B] text-white text-[13px]">
        <div className="max-w-[1280px] mx-auto px-6 min-h-10 py-1 flex items-center justify-between gap-6">
          <div className="flex items-center gap-5 whitespace-nowrap">
            <a href="tel:1425" className="inline-flex items-center gap-1.5 font-semibold hover:underline">
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              Emergencias 1425
            </a>
            <a href="tel:+56228286100" className="text-white/85 hover:text-white hover:underline">
              Central 228286100
            </a>
          </div>

          <div className="flex items-center gap-5 whitespace-nowrap">
            <nav aria-label="Accesos institucionales" className="flex items-center gap-5">
              {TOP_LINKS.map((item) => (
                <a key={item.label} href={item.url} title={item.title} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-white/85 hover:text-white hover:underline">
                  <item.icon className="w-3.5 h-3.5" aria-hidden="true" />
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() =>
                  onRequestRedirect({
                    title: 'Webmail Funcionarios Municipales',
                    gatewayName: 'Correo Institucional Municipalidad de Conchalí',
                    url: 'https://webmail.conchali.cl',
                    description: 'Acceso exclusivo para funcionarias y funcionarios municipales al sistema de correo institucional.',
                  })
                }
                className="inline-flex items-center gap-1.5 text-white/85 hover:text-white hover:underline cursor-pointer"
              >
                Webmail
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </button>
            </nav>
            <span className="h-4 w-px bg-white/30" aria-hidden="true" />
            {accessibility('h-7 min-w-8 px-1.5')}
          </div>
        </div>
      </div>

      {/* Navegación principal */}
      <div className="max-w-[1280px] mx-auto px-4 xl:px-6 h-16 xl:h-[76px] flex items-center justify-between gap-4">
        <button type="button" onClick={() => go('inicio')} className="flex items-center gap-3 text-left cursor-pointer shrink-0">
          <MunicipalShield className="w-10 h-11 shrink-0" />
          <span className="flex flex-col leading-tight whitespace-nowrap">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4A5568] hc-muted">Municipalidad de</span>
            <span className="font-display font-extrabold text-[21px] tracking-tight text-[#72019c] hc-text">Conchalí</span>
          </span>
        </button>

        <nav aria-label="Menú principal" className="hidden xl:flex h-full items-center gap-3">
          <button
            type="button"
            onClick={() => go('inicio')}
            className={`inline-flex h-11 items-center gap-1.5 rounded-lg border-2 bg-transparent px-4 text-[15px] font-semibold whitespace-nowrap cursor-pointer transition-colors hover:border-[#72019c] hover:bg-[#72019c]/10 hover:text-[#72019c] ${
              currentPage === 'inicio' && !openMenu ? 'border-[#72019c] bg-[#72019c]/10 text-[#72019c]' : 'border-[#237A3B] text-[#237A3B]'
            }`}
          >
            Inicio
          </button>

          <div className="flex">
            {menuButton('municipio', 'Municipalidad', isMunicipio)}
            {openMenu === 'municipio' &&
              megaPanel(
                Landmark,
                'Tu Municipalidad',
                'Autoridades, organismos y dependencias de la comuna.',
                { label: 'Ver dependencias', onClick: () => go('municipio-dependencias') },
                <div className="grid grid-cols-3 gap-3">
                  {MUNICIPALITY_LINKS.map((item) => {
                    const detail = MUNICIPALITY_DETAILS[item.label];
                    return renderTile(item, detail?.icon ?? Building2, detail?.text);
                  })}
                </div>,
              )}
          </div>

          <div className="flex">
            {menuButton('sociales', 'Servicios Sociales', containsPage(SOCIAL_GROUPS, currentPage))}
            {openMenu === 'sociales' &&
              megaPanel(
                HandHeart,
                'Servicios Sociales',
                'Apoyos, programas y atención para las vecinas y vecinos de Conchalí.',
                { label: 'Enviar una solicitud', onClick: () => go('contacto-recepcion-opir') },
                <div className="columns-3 gap-4">{SOCIAL_GROUPS.map(renderGroup)}</div>,
              )}
          </div>

          <div className="flex">
            {menuButton('tramites', 'Trámites en Línea', containsPage(TRAMITES_GROUPS, currentPage))}
            {openMenu === 'tramites' &&
              megaPanel(
                FileText,
                'Trámites en Línea',
                'Gestiona tus licencias, permisos y derechos desde tu casa.',
                { label: 'Ir a pagos en línea', onClick: () => setOpenMenu('pagar') },
                <div className="columns-3 gap-4">{TRAMITES_GROUPS.map(renderGroup)}</div>,
              )}
          </div>

          <div className="relative flex items-center">
            <button
              type="button"
              onClick={() => {
                setHoveredItem(null);
                setOpenMenu((prev) => (prev === 'pagar' ? null : 'pagar'));
              }}
              aria-expanded={openMenu === 'pagar'}
              className={`inline-flex h-11 items-center gap-1.5 rounded-lg border-2 bg-transparent px-4 text-[15px] font-semibold whitespace-nowrap cursor-pointer transition-colors hover:border-[#72019c] hover:bg-[#72019c]/10 hover:text-[#72019c] ${openMenu === 'pagar' ? 'border-[#72019c] bg-[#72019c]/10 text-[#72019c]' : 'border-[#237A3B] text-[#237A3B]'}`}
            >
              Pagos en línea
              <ChevronDown className={`w-4 h-4 transition-transform ${openMenu === 'pagar' ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
            {openMenu === 'pagar' && (
              <div className="menu-panel absolute right-0 top-full -mt-1 grid w-[min(780px,calc(100vw-2rem))] max-h-[calc(100vh-8rem)] grid-cols-[230px_1fr] overflow-hidden rounded-2xl border border-[#DDE3EA] bg-white hc-card shadow-2xl">
                {renderPreviewContent(
                  Banknote,
                  'Pagos en línea',
                  'Accede a los portales oficiales de pago municipal.',
                  { label: 'Ver trámites en línea', onClick: () => setOpenMenu('tramites') },
                  pagosEnLineaPanelImage,
                )}
                <div className="min-h-0 overflow-y-auto bg-[#FAF8FC] hc-surface p-4">
                  <p className="mb-3 text-sm text-[#4A5568] hc-muted">Se abren en el portal de pago, en una pestaña nueva.</p>
                  <div className="grid grid-cols-2 gap-3">
                    {PAGAR_LINKS.map((link) => renderTile(link, PAYMENT_ICONS[link.label] ?? Banknote))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
          className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DDE3EA] text-[#72019c] hc-text hover:bg-[#F4F6F9] cursor-pointer"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {openMenu && (
        <div className="hidden xl:block absolute inset-x-0 top-full h-screen bg-[#1A0524]/45 -z-10" onClick={() => setOpenMenu(null)} aria-hidden="true" />
      )}

      {/* Menú móvil y tablet */}
      {mobileOpen && (
        <div className="xl:hidden bg-white hc-surface border-t border-[#DDE3EA] max-h-[calc(100dvh-4rem)] overflow-y-auto px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#DDE3EA]">
            <a href="tel:1425" className="inline-flex items-center gap-2 px-3 min-h-11 rounded-lg bg-[#72019c] text-white text-sm font-semibold">
              <Phone className="w-4 h-4" aria-hidden="true" />
              Emergencias 1425
            </a>
            {accessibility('h-11 min-w-11')}
          </div>

          <button type="button" onClick={() => go('inicio')} className="w-full text-left py-3 px-3 min-h-12 font-semibold text-base border-b border-[#DDE3EA] cursor-pointer">
            Inicio
          </button>
          {mobileAccordion('municipio', 'Municipalidad', MUNICIPALITY_LINKS.map((link) => renderLink(link)))}
          {mobileAccordion('sociales', 'Servicios Sociales', SOCIAL_GROUPS.map(renderGroup))}
          {mobileAccordion('tramites', 'Trámites en Línea', TRAMITES_GROUPS.map(renderGroup))}
          {mobileAccordion('pagar', 'Pagos en línea', PAGAR_LINKS.map((link) => renderLink(link)))}

          <div className="pt-4 grid gap-3 px-3 text-sm font-semibold text-[#72019c] hc-link">
            {TOP_LINKS.map((item) => (
              <a key={item.label} href={item.url} target="_blank" rel="noopener noreferrer" onClick={closeAll} className="inline-flex items-center gap-2">
                <item.icon className="w-4 h-4" aria-hidden="true" />
                {item.title}
              </a>
            ))}
            <a href="tel:+56228286100" className="inline-flex items-center gap-2">
              <Phone className="w-4 h-4" aria-hidden="true" />
              Central Telefónica 228286100
            </a>
            <button type="button" onClick={() => go('denuncia-ley-karin')} className="text-left cursor-pointer">
              Canal Ley Karin
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
