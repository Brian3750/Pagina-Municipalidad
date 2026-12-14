import React, { useEffect, useRef, useState } from 'react';
import {
  Phone,
  ChevronDown,
  Menu,
  X,
  ExternalLink,
  Contrast,
  Eye,
  FileText,
  Scale,
  HardHat,
  CarFront,
  LampDesk,
  CreditCard,
  Brush,
  ChevronRight,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { ExternalRedirectTarget, PageId } from '../types/portal';
import { TRAMITES_DATA } from '../data/municipalData';
import { MunicipalShield } from './MunicipalShield';
import { backIn } from 'motion';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onRequestRedirect: (target: ExternalRedirectTarget) => void;
  fontScale: number;
  onChangeFontScale: (delta: number) => void;
  highContrast: boolean;
  onToggleHighContrast: () => void;
}

type DropdownKey = 'municipio' | 'sociales' | 'tramites-linea' | 'pagar' | null;
type MobileSectionKey = DropdownKey | 'laboral' | 'mujer';

type MunicipalityLink = { label: string } & (
  | { pageId: PageId; url?: never }
  | { url: string; pageId?: never }
  | { disabled: true; pageId?: never; url?: never }
);

const MUNICIPALITY_LINKS = [
  { label: 'Alcalde', pageId: 'municipio-alcaldia' },
  { label: 'Concejales', pageId: 'municipio-concejo' },
  { label: 'Concursos Públicos', pageId: 'municipio-concursos-publicos' },
  { label: 'COSOC Conchalí', pageId: 'municipio-cosoc' },
  { label: 'Dependencias Municipales', pageId: 'municipio-dependencias' },
  { label: 'Juzgado Policía Local', pageId: 'municipio-juzgado-policia-local' },
  { label: 'Registro Civil Conchalí', url: 'https://www.registrocivil.cl/' },
] satisfies MunicipalityLink[];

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
  [
    {
      label: 'Pagos',
      icon: CreditCard,
      links: [
        { label: 'Patentes Comerciales', type: 'page', pageId: 'tramites-patentes' },
        { label: 'Permisos de Circulación', type: 'external', url: 'https://portalpagos.smc.cl/CONCHALI/PV/Login' },
      ],
    },
    {
      label: 'Derechos de Aseo',
      icon: Brush,
      links: [
        {
          label: 'Pago Derechos de Aseo',
          type: 'external',
          url: 'https://pago.smc.cl/pagoAseov2/Login.aspx?ReturnUrl=%2fpagoAseov2%2fSistema%2fPrincipal.aspx',
        },
        { label: 'Exención Derechos de Aseo', type: 'page', pageId: 'tramites-aseo-exencion' },
      ],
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
    url: 'https://pago.smc.cl/pagoRMNPv2/(S(qibb10tq2vhsx1a2ru4bpb3q))/Login.aspx?ReturnUrl=%2fpagoRMNPv2%2fSistema%2fPrincipal.aspx%3fparam1%3dvP6%2fmd4I4bvcVwUDrCKY5OA7EY6ps1R%2bB9yuVRQrxQQB7%2fHEe4q%2bHTKjYpi1MlrlXMjvOlXrttNsvC1vo5L3fAoUpvRuV3Uw6jJ%2bSqYirRB9sctnm%2fI%2blM%2boPL4F4AOXFSEHVAQOXLn7H3cdrgGCKdFCPZgyvSIK5mbSqj63m1c36zuUQuvyTfY0Zm6S7aJ2MAY9f8jptlr42zPN%2fHxrjnKE%2bVcEBQdlVakFWckKKDKZiyvLrNd48DJGn06y3YwCxOIylzkHSecwgX2ODNYNYILpCMPljwjzMV8VKQa%2fysqjpf%2fmTFWKxaQzij5gbQih8vqaFlwD0ATiu%2fkNDCFC6T1Lt1M%2b3ccyvP89dwK2RoyFGRoQxqzFfgCC3lIs5CFR%26param2%3dCnj%2feMidRKR95uw7ecYghsROKaw7CCLB7bDs2m%2buB74%3d&param1=vP6/md4I4bvcVwUDrCKY5OA7EY6ps1R+B9yuVRQrxQQB7/HEe4q+HTKjYpi1MlrlXMjvOlXrttNsvC1vo5L3fAoUpvRuV3Uw6jJ+SqYirRB9sctnm/I+lM+oPL4F4AOXFSEHVAQOXLn7H3cdrgGCKdFCPZgyvSIK5mbSqj63m1c36zuUQuvyTfY0Zm6S7aJ2MAY9f8jptlr42zPN/HxrjnKE+VcEBQdlVakFWckKKDKZiyvLrNd48DJGn06y3YwCxOIylzkHSecwgX2ODNYNYILpCMPljwjzMV8VKQa/ysqjpf/mTFWKxaQzij5gbQih8vqaFlwD0ATiu/kNDCFC6T1Lt1M+3ccyvP89dwK2RoyFGRoQxqzFfgCC3lIs5CFR&param2=Cnj/eMidRKR95uw7ecYghsROKaw7CCLB7bDs2m+uB74=',
  },
  {
    label: 'Convenio TAG',
    type: 'external',
    url: 'https://pago.smc.cl/pagoVARIOSv2/Login.aspx?ReturnUrl=%2fpagoVARIOSv2%2fSistema%2fPrincipal.aspx',
  },
  {
    label: 'Pagos Varios',
    type: 'external',
    url: 'https://pago.smc.cl/pagoVARIOSv2/Login.aspx?ReturnUrl=%2fpagoVARIOSv2%2fSistema%2fPrincipal.aspx',
  },
];

const PAGAR_LINKS = [
  ...TRAMITES_DATA.flatMap((tramite) =>
    tramite.id !== 'multas-tag' && tramite.externalPaymentUrl
      ? [{ label: tramite.title, url: tramite.externalPaymentUrl }]
      : []
  ),
  ...TRAMITES_ONLINE_QUICK_LINKS.flatMap((link) =>
    link.type === 'external' ? [{ label: link.label, url: link.url }] : []
  ),
];

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onRequestRedirect,
  fontScale,
  onChangeFontScale,
  highContrast,
  onToggleHighContrast,
}) => {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MobileSectionKey>(null);
  const [organizationsOpen, setOrganizationsOpen] = useState(false);
  const [mobileOrganizationsOpen, setMobileOrganizationsOpen] = useState(false);
  const [assistanceOpen, setAssistanceOpen] = useState(false);
  const [mobileAssistanceOpen, setMobileAssistanceOpen] = useState(false);
  const [ayudasOpen, setAyudasOpen] = useState(false);
  const [mobileAyudasOpen, setMobileAyudasOpen] = useState(false);
  const [laboralOpen, setLaboralOpen] = useState(false);
  const [mobileLaboralOpen, setMobileLaboralOpen] = useState(false);
  const [mujerOpen, setMujerOpen] = useState(false);
  const [mobileMujerOpen, setMobileMujerOpen] = useState(false);
  const [secretariaOpen, setSecretariaOpen] = useState(false);
  const [mobileSecretariaOpen, setMobileSecretariaOpen] = useState(false);
  const [veterinariaMunicipalOpen, setVeterinariaMunicipalOpen] = useState(false);
  const [mobileVeterinariaMunicipalOpen, setMobileVeterinariaMunicipalOpen] = useState(false);
  const [oficinaPartesOpen, setOficinaPartesOpen] = useState(false);
  const [mobileOficinaPartesOpen, setMobileOficinaPartesOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
        setOrganizationsOpen(false);
        setAssistanceOpen(false);
        setAyudasOpen(false);
        setLaboralOpen(false);
        setMujerOpen(false);
        setSecretariaOpen(false);
        setVeterinariaMunicipalOpen(false);
        setOficinaPartesOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
        setOrganizationsOpen(false);
        setMobileOrganizationsOpen(false);
        setAssistanceOpen(false);
        setMobileAssistanceOpen(false);
        setAyudasOpen(false);
        setMobileAyudasOpen(false);
        setLaboralOpen(false);
        setMobileLaboralOpen(false);
        setMujerOpen(false);
        setMobileMujerOpen(false);
        setSecretariaOpen(false);
        setMobileSecretariaOpen(false);
        setVeterinariaMunicipalOpen(false);
        setMobileVeterinariaMunicipalOpen(false);
        setOficinaPartesOpen(false);
        setMobileOficinaPartesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const go = (page: PageId) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    setOrganizationsOpen(false);
    setMobileOrganizationsOpen(false);
    setAssistanceOpen(false);
    setMobileAssistanceOpen(false);
    setAyudasOpen(false);
    setMobileAyudasOpen(false);
    setLaboralOpen(false);
    setMobileLaboralOpen(false);
    setMujerOpen(false);
    setMobileMujerOpen(false);
    setSecretariaOpen(false);
    setMobileSecretariaOpen(false);
    setVeterinariaMunicipalOpen(false);
    setMobileVeterinariaMunicipalOpen(false);
    setOficinaPartesOpen(false);
    setMobileOficinaPartesOpen(false);
    onNavigate(page);
  };

  const toggleDropdown = (key: DropdownKey) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 w-full bg-white border-b border-[#DDE3EA] hc-surface shadow-xs"
    >
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#72019c] focus:text-white focus:rounded-md focus:font-semibold"
      >
        Saltar al contenido principal
      </a>

      {/* Barra Superior Institucional (Desktop) — compacta y accesible */}
      <div className="hidden lg:block bg-[#72019c] text-white text-[13px] border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-6 h-14 flex items-center justify-between gap-6">
          <div className="flex flex-col items-start gap-0.5">
            <a
              href="tel:1425"
              className="inline-flex items-center gap-2 font-semibold text-white hover:text-white/80 transition-colors whitespace-nowrap shrink-0"
              title="Llamar a Seguridad Pública y Emergencias Comunales"
            >
              <Phone className="w-3.5 h-3.5 text-white" aria-hidden="true" />
              <span>Emergencias y Seguridad Pública: 1425</span>
            </a>
            <a
              href="tel:+56228286100"
              className="inline-flex items-center gap-2 pl-5 text-white/90 hover:text-white hover:underline whitespace-nowrap shrink-0"
              title="Llamar a Central Telefónica Municipalidad de Conchalí"
            >
              <Phone className="w-3.5 h-3.5 text-white" aria-hidden="true" />
              <span>Central Telefónico: 228286100</span>
            </a>
          </div>

          <div className="flex items-center gap-5">
            <nav aria-label="Accesos institucionales superiores" className="flex items-center gap-4">
              <a
                href="https://www.portaltransparencia.cl/PortalPdT/directorio-de-organismos-regulados/?org=MU062"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white/90 hover:text-white hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-white" aria-hidden="true" />
                <span>Transparencia Activa Ley de Transparencia</span>
              </a>
              <a
                href="https://www.portaltransparencia.cl/PortalPdT/web/guest/directorio-de-organismos-regulados?p_p_id=pdtorganismos_WAR_pdtorganismosportlet&orgcode=4e09b6516f56031b388b2060db53fc06"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white/90 hover:text-white hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-white" aria-hidden="true" />
                <span>Solicitar Información Ley de Transparencia</span>
              </a>
              <a
                href="https://www.leylobby.gob.cl/instituciones/MU062"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white/90 hover:text-white hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Scale className="w-3.5 h-3.5 text-white" aria-hidden="true" />
                <span>Plataforma Ley del Lobby</span>
              </a>
              <button
                type="button"
                onClick={() =>
                  onRequestRedirect({
                    title: 'Webmail Funcionarios Municipales',
                    gatewayName: 'Correo Institucional Municipalidad de Conchalí',
                    url: 'https://webmail.conchali.cl',
                    description:
                      'Acceso exclusivo para funcionarias y funcionarios municipales al sistema de correo institucional.',
                      
                  })
                }
                className="inline-flex items-center gap-1 text-white/90 hover:text-white hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Webmail Funcionarios</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </button>
            </nav>

            <span className="text-white/30" aria-hidden="true">|</span>

            {/* Selector de Accesibilidad WCAG 2.1 AA */}
            <div className="flex items-center gap-1.5" role="group" aria-label="Herramientas de accesibilidad">
              <button
                type="button"
                onClick={() => onChangeFontScale(-0.125)}
                disabled={fontScale <= 1}
                aria-label="Disminuir tamaño de texto"
                className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 disabled:opacity-40 text-xs font-bold cursor-pointer transition-colors"
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => onChangeFontScale(0.125)}
                disabled={fontScale >= 1.25}
                aria-label="Aumentar tamaño de texto"
                className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 disabled:opacity-40 text-xs font-bold cursor-pointer transition-colors"
              >
                A+
              </button>
              <button
                type="button"
                onClick={onToggleHighContrast}
                aria-pressed={highContrast}
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                  highContrast
                    ? 'bg-[#FFD400] text-black'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <Contrast className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Alto Contraste</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navegación Principal */}
      <div className="max-w-[1280px] mx-auto px-4 lg:px-6 h-16 lg:h-[72px] flex items-center justify-between gap-4">
        {/* Identidad Institucional */}
        <button
          type="button"
          onClick={() => go('inicio')}
          className="flex items-center gap-2.5 text-left cursor-pointer shrink-0 group"
        >
          <MunicipalShield className="w-8 h-9 lg:w-9 lg:h-10 shrink-0" />
          <span className="font-display font-bold text-[17px] lg:text-[18px] tracking-tight text-[#72019c] hc-text whitespace-nowrap shrink-0">
            Municipalidad de Conchalí
          </span>
        </button>

        {/* Menú Principal Desktop */}
        <nav aria-label="Menú principal" className="hidden lg:flex items-center gap-5 xl:gap-6">
          <button
            type="button"
            onClick={() => go('inicio')}
            className={`text-[15px] font-semibold whitespace-nowrap shrink-0 py-2 border-b-2 transition-colors cursor-pointer ${
              currentPage === 'inicio'
                ? 'text-[#72019c] border-[#72019c] hc-link'
                : 'text-[#1A2332] border-transparent hover:text-[#72019c] hc-text'
            }`}
          >
            Inicio
          </button>

          {/* Dropdown Municipio */}
          <div className="relative">
            <button
              type="button"
              onClick={() => toggleDropdown('municipio')}
              aria-expanded={openDropdown === 'municipio'}
              className={`inline-flex items-center gap-1 text-[15px] font-semibold whitespace-nowrap shrink-0 py-2 border-b-2 transition-colors cursor-pointer ${
                currentPage.startsWith('municipio-')
                  ? 'text-[#72019c] border-[#72019c] hc-link'
                  : 'text-[#1A2332] border-transparent hover:text-[#72019c] hc-text'
              }`}
            >
              <span>Municipalidad</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === 'municipio' ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
            {openDropdown === 'municipio' && (
              <div className="absolute left-0 top-full mt-1 w-72 bg-white hc-card border border-[#DDE3EA] rounded-lg shadow-lg py-2 z-50">
                {MUNICIPALITY_LINKS.map((item) => (
                  'disabled' in item && item.disabled ? (
                    <button
                      key={item.label}
                      type="button"
                      disabled
                      className="block w-full text-left px-4 py-2.5 text-[15px] text-[#1A2332]/50 hc-text font-medium cursor-not-allowed"
                    >
                      {item.label}
                    </button>
                  ) : item.pageId ? (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => go(item.pageId)}
                      className="block w-full text-left px-4 py-2.5 text-[15px] text-[#1A2332] hc-text hover:bg-[#F4F6F9] hover:text-[#72019c] font-medium transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <a
                      key={item.label}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full text-left px-4 py-2.5 text-[15px] text-[#1A2332] hc-text hover:bg-[#F4F6F9] hover:text-[#72019c] font-medium transition-colors cursor-pointer"
                    >
                      {item.label}
                    </a>
                  )
                ))}
              </div>
            )}
          </div>

          {/* Dropdown Servicios Sociales */}
          <div className="relative">
            <button
              type="button"
              onClick={() => toggleDropdown('sociales')}
              aria-expanded={openDropdown === 'sociales'}
              className={`inline-flex items-center gap-1 text-[15px] font-semibold whitespace-nowrap shrink-0 py-2 border-b-2 transition-colors cursor-pointer ${
                currentPage === 'servicios-ayudas-sociales' ||
                currentPage === 'servicios-asistencia-social' ||
                currentPage === 'servicios-pension-invalidez' ||
                currentPage === 'servicios-suf' ||
                currentPage === 'servicios-beca-escolar' ||
                currentPage === 'servicios-beca-educacion-superior' ||
                currentPage === 'servicios-fondos-concursables' ||
                currentPage === 'servicios-adulto-mayor' ||
                currentPage === 'servicios-turismo-familiar' ||
                currentPage === 'servicios-inclusion-social' ||
                currentPage === 'servicios-subsidio-agua-potable' ||
                currentPage === 'servicios-ofertas-trabajo' ||
                currentPage === 'servicios-capacitacion' ||
                currentPage === 'servicios-programa-4-a-7' ||
                currentPage === 'servicios-mujeres-jefas-hogar' ||
                currentPage === 'servicios-violencia-intrafamiliar' ||
                currentPage === 'servicios-juventud' ||
                currentPage === 'servicios-asuntos-religiosos' ||
                currentPage === 'municipio-constitucion-organizaciones' ||
                currentPage === 'servicios-atencion-veterinaria' ||
                currentPage === 'servicios-desratizacion' ||
                currentPage === 'contacto-recepcion-opir'
                  ? 'text-[#72019c] border-[#72019c] hc-link'
                  : 'text-[#1A2332] border-transparent hover:text-[#72019c] hc-text'  
              }`}
            >
              <span>Servicios Sociales</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === 'sociales' ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
            {openDropdown === 'sociales' && (
              <div className="absolute left-0 top-full mt-1 w-80 max-h-[calc(100vh-7rem)] overflow-y-auto bg-white hc-card border border-[#DDE3EA] rounded-lg shadow-lg py-2 z-50">
                <button
                  type="button"
                  aria-expanded={ayudasOpen}
                  onClick={() => setAyudasOpen((open) => !open)}
                  className="w-full flex items-center justify-between gap-2 text-left px-4 py-2.5 text-[15px] text-[#1A2332] hc-text hover:bg-[#F4F6F9] hover:text-[#72019c] font-medium transition-colors cursor-pointer"
                >
                  <span>Ayudas Sociales</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${ayudasOpen ? 'rotate-180' : '-rotate-90'}`}
                    aria-hidden="true"
                  />
                </button>
                {ayudasOpen && (
                  <div className="border-l-2 border-[#72019c] ml-4">
                    <div>
                      <button
                        type="button"
                        aria-expanded={assistanceOpen}
                        onClick={() => setAssistanceOpen((open) => !open)}
                        className="w-full flex items-center justify-between gap-2 text-left px-4 py-2.5 text-sm text-[#1A2332] hc-text hover:bg-[#F4F6F9] hover:text-[#72019c] transition-colors cursor-pointer"
                      >
                        <span>Asistencia Social</span>
                        <ChevronDown className={`w-4 h-4 transition-transform ${assistanceOpen ? 'rotate-180' : '-rotate-90'}`} aria-hidden="true" />
                      </button>
                      {assistanceOpen && (
                        <div className="border-l-2 border-[#72019c] ml-4">
                          {[
                            { id: 'servicios-pension-invalidez' as PageId, label: 'Pensión Básica por Invalidez' },
                            { id: 'servicios-suf' as PageId, label: 'Subsidio Único Familiar' },
                            { id: 'servicios-beca-escolar' as PageId, label: 'Beca Escolar' },
                            { id: 'servicios-beca-educacion-superior' as PageId, label: 'Beca Educación Superior' },
                          ].map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => go(item.id)}
                              className="block w-full text-left px-4 py-2.5 text-xs text-[#1A2332] hc-text hover:bg-[#F4F6F9] hover:text-[#72019c] transition-colors cursor-pointer"
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    <div>
                      <button
                        type="button"
                        aria-expanded={organizationsOpen}
                        onClick={() => setOrganizationsOpen((open) => !open)}
                        className="w-full flex items-center justify-between gap-2 text-left px-4 py-2.5 text-sm text-[#1A2332] hc-text hover:bg-[#F4F6F9] hover:text-[#72019c] transition-colors cursor-pointer"
                      >
                        <span>Organizaciones Comunitarias</span>
                        <ChevronDown className={`w-4 h-4 transition-transform ${organizationsOpen ? 'rotate-180' : '-rotate-90'}`} aria-hidden="true" />
                      </button>
                      {organizationsOpen && (
                        <div className="border-l-2 border-[#72019c] ml-4">
                          <button
                            type="button"
                            onClick={() => go('servicios-fondos-concursables')}
                            className="block w-full text-left px-4 py-2.5 text-xs text-[#1A2332] hc-text hover:bg-[#F4F6F9] hover:text-[#72019c] transition-colors cursor-pointer"
                          >
                            Fondos Participativos
                          </button>
                        </div>
                      )}
                    </div>
                    {[
                      { id: 'servicios-adulto-mayor' as PageId, label: 'Adulto Mayor' },
                      { id: 'servicios-turismo-familiar' as PageId, label: 'Turismo' },
                      { id: 'servicios-inclusion-social' as PageId, label: 'Inclusión Social' },
                      { id: 'servicios-subsidio-agua-potable' as PageId, label: 'Subsidio Agua Potable' },
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => go(item.id)}
                        className="block w-full text-left px-4 py-2.5 text-sm text-[#1A2332] hc-text hover:bg-[#F4F6F9] hover:text-[#72019c] transition-colors cursor-pointer"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
                <button
                  type="button"
                  aria-expanded={laboralOpen}
                  onClick={() => setLaboralOpen((open) => !open)}
                  className="w-full flex items-center justify-between gap-2 text-left px-4 py-2.5 text-[15px] text-[#1A2332] hc-text hover:bg-[#F4F6F9] hover:text-[#72019c] font-medium transition-colors cursor-pointer"
                >
                  <span>Laboral</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${laboralOpen ? 'rotate-180' : '-rotate-90'}`} aria-hidden="true" />
                </button>
                {laboralOpen && (
                  <div className="border-l-2 border-[#72019c] ml-4">
                    <button
                      type="button"
                      onClick={() => go('servicios-ofertas-trabajo')}
                      className="block w-full text-left px-4 py-2.5 text-sm text-[#1A2332] hc-text hover:bg-[#F4F6F9] hover:text-[#72019c] transition-colors cursor-pointer"
                    >
                      Ofertas de Trabajo
                    </button>
                    <button
                      type="button"
                      onClick={() => go('servicios-capacitacion')}
                      className="block w-full text-left px-4 py-2.5 text-sm text-[#1A2332] hc-text hover:bg-[#F4F6F9] hover:text-[#72019c] transition-colors cursor-pointer"
                    >
                      Capacitaciones
                    </button>
                  </div>
                )}
                <button
                  type="button"
                  aria-expanded={mujerOpen}
                  onClick={() => setMujerOpen((open) => !open)}
                  className="w-full flex items-center justify-between gap-2 text-left px-4 py-2.5 text-[15px] text-[#1A2332] hc-text hover:bg-[#F4F6F9] hover:text-[#72019c] font-medium transition-colors cursor-pointer"
                >
                  <span>Mujer</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${mujerOpen ? 'rotate-180' : '-rotate-90'}`} aria-hidden="true" />
                </button>
                {mujerOpen && (
                  <div className="border-l-2 border-[#72019c] ml-4">
                    {[
                      { id: 'servicios-programa-4-a-7' as PageId, label: 'Programa 4 a 7' },
                      { id: 'servicios-mujeres-jefas-hogar' as PageId, label: 'Programa Mujeres Jefas de Hogar' },
                      { id: 'servicios-violencia-intrafamiliar' as PageId, label: 'Violencia Intrafamiliar' },
                      { id: 'servicios-juventud' as PageId, label: 'Juventud' },
                      { id: 'servicios-asuntos-religiosos' as PageId, label: 'Asuntos Religiosos' },
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => go(item.id)}
                        className="block w-full text-left px-4 py-2.5 text-sm text-[#1A2332] hc-text hover:bg-[#F4F6F9] hover:text-[#72019c] transition-colors cursor-pointer"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
                <button
                  type="button"
                  aria-expanded={secretariaOpen}
                  onClick={() => setSecretariaOpen((open) => !open)}
                  className="w-full flex items-center justify-between gap-2 text-left px-4 py-2.5 text-[15px] text-[#1A2332] hc-text hover:bg-[#F4F6F9] hover:text-[#72019c] font-medium transition-colors cursor-pointer"
                >
                  <span>Secretaría Municipal</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${secretariaOpen ? 'rotate-180' : '-rotate-90'}`} aria-hidden="true" />
                </button>
                {secretariaOpen && (
                  <div className="border-l-2 border-[#72019c] ml-4">
                    <button
                      type="button"
                      onClick={() => go('municipio-constitucion-organizaciones')}
                      className="block w-full text-left px-4 py-2.5 text-sm text-[#1A2332] hc-text hover:bg-[#F4F6F9] hover:text-[#72019c] transition-colors cursor-pointer"
                    >
                      Constitución de Organizaciones
                    </button>
                  </div>
                )}
                <button
                  type="button"
                  aria-expanded={veterinariaMunicipalOpen}
                  onClick={() => setVeterinariaMunicipalOpen((open) => !open)}
                  className="w-full flex items-center justify-between gap-2 text-left px-4 py-2.5 text-[15px] text-[#1A2332] hc-text hover:bg-[#F4F6F9] hover:text-[#72019c] font-medium transition-colors cursor-pointer"
                >
                  <span>Veterinaria Municipal</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${veterinariaMunicipalOpen ? 'rotate-180' : '-rotate-90'}`} aria-hidden="true" />
                </button>
                {veterinariaMunicipalOpen && (
                  <div className="border-l-2 border-[#72019c] ml-4">
                    <button
                      type="button"
                      onClick={() => go('servicios-atencion-veterinaria')}
                      className="block w-full text-left px-4 py-2.5 text-sm text-[#1A2332] hc-text hover:bg-[#F4F6F9] hover:text-[#72019c] transition-colors cursor-pointer"
                    >
                      Atención veterinaria
                    </button>
                    <button
                      type="button"
                      onClick={() => go('servicios-desratizacion')}
                      className="block w-full text-left px-4 py-2.5 text-sm text-[#1A2332] hc-text hover:bg-[#F4F6F9] hover:text-[#72019c] transition-colors cursor-pointer"
                    >
                      Desratización
                    </button>
                  </div>
                )}
                <button
                  type="button"
                  aria-expanded={oficinaPartesOpen}
                  onClick={() => setOficinaPartesOpen((open) => !open)}
                  className="w-full flex items-center justify-between gap-2 text-left px-4 py-2.5 text-[15px] text-[#1A2332] hc-text hover:bg-[#F4F6F9] hover:text-[#72019c] font-medium transition-colors cursor-pointer"
                >
                  <span>Oficina de Partes</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${oficinaPartesOpen ? 'rotate-180' : '-rotate-90'}`} aria-hidden="true" />
                </button>
                {oficinaPartesOpen && (
                  <div className="border-l-2 border-[#72019c] ml-4">
                    <button
                      type="button"
                      onClick={() => go('contacto-recepcion-opir')}
                      className="block w-full text-left px-4 py-2.5 text-sm text-[#1A2332] hc-text hover:bg-[#F4F6F9] hover:text-[#72019c] transition-colors cursor-pointer"
                    >
                      Recepción de parte, reclamo o sugerencia
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => toggleDropdown('tramites-linea')}
              aria-expanded={openDropdown === 'tramites-linea'}
              className="inline-flex items-center gap-1 text-[15px] font-semibold whitespace-nowrap shrink-0 py-2 border-b-2 border-transparent text-[#1A2332] hover:text-[#72019c] hc-text transition-colors cursor-pointer"
            >
              <span>Trámites en Línea</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === 'tramites-linea' ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
            {openDropdown === 'tramites-linea' && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[min(760px,calc(100vw-2rem))] max-h-[75vh] overflow-y-auto bg-white hc-card border border-[#DDE3EA] rounded-xl shadow-xl p-5 sm:p-6 z-50">
                <div className="grid grid-cols-2 gap-5">
                  {TRAMITES_ONLINE_COLUMNS.map((column, columnIndex) => (
                    <div
                      key={columnIndex}
                      className={columnIndex === 0 ? 'space-y-5 pr-5 border-r border-[#DDE3EA]' : 'space-y-5'}
                    >
                      {column.map((group) => {
                        const Icon = group.icon;
                        return (
                          <section key={group.label}>
                            <div className="flex items-center gap-3 pb-2 border-b border-[#CDA9DF] text-[#72019c]">
                              <Icon className="w-8 h-8 shrink-0" aria-hidden="true" />
                              <h3 className="flex-1 font-bold text-[15px]">{group.label}</h3>
                              <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                            </div>
                            <div className="pt-1">
                              {group.links.map((link) => (
                                link.type === 'external' ? (
                                  <a
                                    key={link.label}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => setOpenDropdown(null)}
                                    className="flex items-center gap-3 px-1 py-2 text-[14px] text-[#1A2332] hc-text hover:text-[#72019c] transition-colors"
                                  >
                                    <ChevronRight className="w-4 h-4 text-[#72019c] shrink-0" aria-hidden="true" />
                                    {link.label}
                                  </a>
                                ) : link.type === 'empty' ? (
                                  <div key={link.label} className="flex items-center gap-3 px-1 py-2 text-[14px] text-[#1A2332] hc-text">
                                    <ChevronRight className="w-4 h-4 text-[#72019c] shrink-0" aria-hidden="true" />
                                    {link.label}
                                  </div>
                                ) : (
                                  <button
                                    key={link.label}
                                    type="button"
                                    onClick={() => go(link.pageId)}
                                    className="flex w-full items-center gap-3 px-1 py-2 text-left text-[14px] text-[#1A2332] hc-text hover:text-[#72019c] transition-colors cursor-pointer"
                                  >
                                    <ChevronRight className="w-4 h-4 text-[#72019c] shrink-0" aria-hidden="true" />
                                    {link.label}
                                  </button>
                                )
                              ))}
                            </div>
                          </section>
                        );
                      })}
                      {columnIndex === 1 && (
                        <div className="space-y-1">
                          {TRAMITES_ONLINE_QUICK_LINKS.map((link) =>
                            link.type === 'external' ? (
                              <a
                                key={link.label}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setOpenDropdown(null)}
                                className="flex items-center gap-3 px-1 py-2 text-[14px] font-medium text-[#1A2332] hc-text hover:text-[#72019c] transition-colors"
                              >
                                <ChevronRight className="w-4 h-4 text-[#72019c] shrink-0" aria-hidden="true" />
                                {link.label}
                              </a>
                            ) : (
                              <button
                                key={link.label}
                                type="button"
                                onClick={() => go(link.pageId)}
                                className="flex w-full items-center gap-3 px-1 py-2 text-left text-[14px] font-medium text-[#1A2332] hc-text hover:text-[#72019c] transition-colors cursor-pointer"
                              >
                                <ChevronRight className="w-4 h-4 text-[#72019c] shrink-0" aria-hidden="true" />
                                {link.label}
                              </button>
                            )
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => toggleDropdown('pagar')}
              aria-expanded={openDropdown === 'pagar'}
              className="inline-flex items-center gap-1 text-[15px] font-semibold whitespace-nowrap shrink-0 py-2 border-b-2 border-transparent text-[#1A2332] hover:text-[#72019c] hc-text transition-colors cursor-pointer"
            >
              <span>Pagar</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === 'pagar' ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
            {openDropdown === 'pagar' && (
              <div className="absolute right-0 top-full mt-2 w-64 bg-white hc-card border border-[#DDE3EA] rounded-lg shadow-lg py-2 z-50">
                {PAGAR_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpenDropdown(null)}
                    className="block px-4 py-2.5 text-[14px] text-[#1A2332] hc-text hover:bg-[#F4F6F9] hover:text-[#72019c] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>

        </nav>

        {/* Menú móvil */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DDE3EA] text-[#72019c] hc-text hover:bg-[#F4F6F9] cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Menú Móvil Responsivo (Mobile-First, botones >= 44px) */}
      {mobileOpen && (
        <div className="lg:hidden bg-white hc-surface border-t border-[#DDE3EA] max-h-[82vh] overflow-y-auto px-4 py-4 space-y-3">
          {/* Accesibilidad + Emergencia rápida */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#DDE3EA]">
            <a
              href="tel:1425"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#72019c] text-white text-sm font-semibold"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Emergencias: 1425</span>
            </a>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onChangeFontScale(-0.125)}
                className="min-w-[44px] min-h-[44px] rounded-lg border border-[#DDE3EA] font-bold text-sm"
                aria-label="Disminuir tamaño de texto"
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => onChangeFontScale(0.125)}
                className="min-w-[44px] min-h-[44px] rounded-lg border border-[#DDE3EA] font-bold text-sm"
                aria-label="Aumentar tamaño de texto"
              >
                A+
              </button>
              <button
                type="button"
                onClick={onToggleHighContrast}
                aria-pressed={highContrast}
                className={`min-h-[44px] px-3 rounded-lg border text-sm font-semibold ${
                  highContrast ? 'bg-[#FFD400] text-black border-black' : 'border-[#DDE3EA]'

                }`}
              >
                Contraste
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => go('inicio')}
            className="w-full text-left py-3 px-2 font-semibold text-base border-b border-[#DDE3EA]"
          >
            Inicio
          </button>

          {/* Acordeón Municipio */}
          <div className="border-b border-[#DDE3EA]">
            <button
              type="button"
              onClick={() => setMobileSection((s) => (s === 'municipio' ? null : 'municipio'))}
              className="w-full flex items-center justify-between py-3 px-2 font-semibold text-base"
            >
              <span>Municipalidad</span>
              <ChevronDown className={`w-5 h-5 ${mobileSection === 'municipio' ? 'rotate-180' : ''}`} />
            </button>
            {mobileSection === 'municipio' && (
              <div className="pl-4 pb-3 space-y-1">
                {MUNICIPALITY_LINKS.map((item) => (
                  'disabled' in item && item.disabled ? (
                    <button
                      key={item.label}
                      type="button"
                      disabled
                      className="block w-full text-left py-2.5 text-[15px] text-[#4A5568]/50 hc-muted cursor-not-allowed"
                    >
                      {item.label}
                    </button>
                  ) : item.pageId ? (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        setMobileSection(null);
                        go(item.pageId);
                      }}
                      className="block w-full text-left py-2.5 text-[15px] text-[#4A5568] hc-muted"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <a
                      key={item.label}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        setMobileOpen(false);
                        setMobileSection(null);
                      }}
                      className="block w-full text-left py-2.5 text-[15px] text-[#4A5568] hc-muted"
                    >
                      {item.label}
                    </a>
                  )
                ))}
              </div>
            )}
          </div>

          {/* Acordeón Servicios Sociales */}
          <div className="border-b border-[#DDE3EA]">
            <button
              type="button"
              onClick={() => setMobileSection((s) => (s === 'sociales' ? null : 'sociales'))}
              className="w-full flex items-center justify-between py-3 px-2 font-semibold text-base"
            >
              <span>Servicios Sociales</span>
              <ChevronDown className={`w-5 h-5 ${mobileSection === 'sociales' ? 'rotate-180' : ''}`} />
            </button>
            {mobileSection === 'sociales' && (
              <div className="pl-4 pb-3 space-y-1">
                <button
                  type="button"
                  aria-expanded={mobileAyudasOpen}
                  onClick={() => setMobileAyudasOpen((open) => !open)}
                  className="w-full flex items-center justify-between text-left py-2.5 text-[15px] text-[#4A5568] hc-muted"
                >
                  <span>Ayudas Sociales</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileAyudasOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                {mobileAyudasOpen && (
                  <div className="border-l-2 border-[#72019c] ml-3">
                    <button
                      type="button"
                      aria-expanded={mobileAssistanceOpen}
                      onClick={() => setMobileAssistanceOpen((open) => !open)}
                      className="w-full flex items-center justify-between text-left pl-4 py-2.5 text-sm text-[#4A5568] hc-muted"
                    >
                      <span>Asistencia Social</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${mobileAssistanceOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                    </button>
                    {mobileAssistanceOpen && (
                      <div className="border-l-2 border-[#72019c] ml-3">
                        {[
                          { id: 'servicios-pension-invalidez' as PageId, label: 'Pensión Básica por Invalidez' },
                          { id: 'servicios-suf' as PageId, label: 'Subsidio Único Familiar' },
                          { id: 'servicios-beca-escolar' as PageId, label: 'Beca Escolar' },
                          { id: 'servicios-beca-educacion-superior' as PageId, label: 'Beca Educación Superior' },
                        ].map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => go(item.id)}
                            className="block w-full text-left pl-4 py-2.5 text-xs text-[#4A5568] hc-muted"
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    )}
                    <button
                      type="button"
                      aria-expanded={mobileOrganizationsOpen}
                      onClick={() => setMobileOrganizationsOpen((open) => !open)}
                      className="w-full flex items-center justify-between text-left pl-4 py-2.5 text-sm text-[#4A5568] hc-muted"
                    >
                      <span>Organizaciones Comunitarias</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${mobileOrganizationsOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                    </button>
                    {mobileOrganizationsOpen && (
                      <button
                        type="button"
                        onClick={() => go('servicios-fondos-concursables')}
                        className="block w-full text-left pl-7 py-2.5 text-xs text-[#4A5568] hc-muted"
                      >
                        Fondos Participativos
                      </button>
                    )}
                    {[
                      { id: 'servicios-adulto-mayor' as PageId, label: 'Adulto Mayor' },
                      { id: 'servicios-turismo-familiar' as PageId, label: 'Turismo' },
                      { id: 'servicios-inclusion-social' as PageId, label: 'Inclusión Social' },
                      { id: 'servicios-subsidio-agua-potable' as PageId, label: 'Subsidio Agua Potable' },
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => go(item.id)}
                        className="block w-full text-left pl-4 py-2.5 text-sm text-[#4A5568] hc-muted"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
                <button
                  type="button"
                  aria-expanded={mobileLaboralOpen}
                  onClick={() => setMobileLaboralOpen((open) => !open)}
                  className="w-full flex items-center justify-between text-left py-2.5 text-[15px] text-[#4A5568] hc-muted"
                >
                  <span>Laboral</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileLaboralOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                {mobileLaboralOpen && (
                  <div className="border-l-2 border-[#72019c] ml-3">
                    <button
                      type="button"
                      onClick={() => go('servicios-ofertas-trabajo')}
                      className="block w-full text-left pl-4 py-2.5 text-sm text-[#4A5568] hc-muted"
                    >
                      Ofertas de Trabajo
                    </button>
                    <button
                      type="button"
                      onClick={() => go('servicios-capacitacion')}
                      className="block w-full text-left pl-4 py-2.5 text-sm text-[#4A5568] hc-muted"
                    >
                      Capacitación
                    </button>
                  </div>
                )}
                <button
                  type="button"
                  aria-expanded={mobileMujerOpen}
                  onClick={() => setMobileMujerOpen((open) => !open)}
                  className="w-full flex items-center justify-between text-left py-2.5 text-[15px] text-[#4A5568] hc-muted"
                >
                  <span>Mujer</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileMujerOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                {mobileMujerOpen && (
                  <div className="border-l-2 border-[#72019c] ml-3">
                    {[
                      { id: 'servicios-programa-4-a-7' as PageId, label: 'Programa 4 a 7' },
                      { id: 'servicios-mujeres-jefas-hogar' as PageId, label: 'Programa Mujeres Jefas de Hogar' },
                      { id: 'servicios-violencia-intrafamiliar' as PageId, label: 'Violencia Intrafamiliar' },
                      { id: 'servicios-juventud' as PageId, label: 'Juventud' },
                      { id: 'servicios-asuntos-religiosos' as PageId, label: 'Asuntos Religiosos' },
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => go(item.id)}
                        className="block w-full text-left pl-4 py-2.5 text-sm text-[#4A5568] hc-muted"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
                <button
                  type="button"
                  aria-expanded={mobileSecretariaOpen}
                  onClick={() => setMobileSecretariaOpen((open) => !open)}
                  className="w-full flex items-center justify-between text-left py-2.5 text-[15px] text-[#4A5568] hc-muted"
                >
                  <span>Secretaría Municipal</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileSecretariaOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                {mobileSecretariaOpen && (
                  <div className="border-l-2 border-[#72019c] ml-3">
                    <button
                      type="button"
                      onClick={() => go('municipio-constitucion-organizaciones')}
                      className="block w-full text-left pl-4 py-2.5 text-sm text-[#4A5568] hc-muted"
                    >
                      Constitución de Organizaciones
                    </button>
                  </div>
                )}
                <button
                  type="button"
                  aria-expanded={mobileVeterinariaMunicipalOpen}
                  onClick={() => setMobileVeterinariaMunicipalOpen((open) => !open)}
                  className="w-full flex items-center justify-between text-left py-2.5 text-[15px] text-[#4A5568] hc-muted"
                >
                  <span>Veterinaria Municipal</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileVeterinariaMunicipalOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                {mobileVeterinariaMunicipalOpen && (
                  <div className="border-l-2 border-[#72019c] ml-3">
                    <button
                      type="button"
                      onClick={() => go('servicios-atencion-veterinaria')}
                      className="block w-full text-left pl-4 py-2.5 text-sm text-[#4A5568] hc-muted"
                    >
                      Atención veterinaria
                    </button>
                    <button
                      type="button"
                      onClick={() => go('servicios-desratizacion')}
                      className="block w-full text-left pl-4 py-2.5 text-sm text-[#4A5568] hc-muted"
                    >
                      Desratización
                    </button>
                  </div>
                )}
                <button
                  type="button"
                  aria-expanded={mobileOficinaPartesOpen}
                  onClick={() => setMobileOficinaPartesOpen((open) => !open)}
                  className="w-full flex items-center justify-between text-left py-2.5 text-[15px] text-[#4A5568] hc-muted"
                >
                  <span>Oficina de Partes</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileOficinaPartesOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                {mobileOficinaPartesOpen && (
                  <div className="border-l-2 border-[#72019c] ml-3">
                    <button
                      type="button"
                      onClick={() => go('contacto-recepcion-opir')}
                      className="block w-full text-left pl-4 py-2.5 text-sm text-[#4A5568] hc-muted"
                    >
                      Recepción de parte, reclamo o sugerencia
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="border-b border-[#DDE3EA]">
            <button
              type="button"
              onClick={() => setMobileSection((section) => (section === 'tramites-linea' ? null : 'tramites-linea'))}
              className="w-full flex items-center justify-between py-3 px-2 font-semibold text-base"
              aria-expanded={mobileSection === 'tramites-linea'}
            >
              <span>Trámites en Línea</span>
              <ChevronDown className={`w-5 h-5 ${mobileSection === 'tramites-linea' ? 'rotate-180' : ''}`} />
            </button>
            {mobileSection === 'tramites-linea' && (
              <div className="pl-3 pb-3 space-y-4">
                {TRAMITES_ONLINE_COLUMNS.map((column) => column.map((group) => {
                  const Icon = group.icon;
                  return (
                    <section key={group.label}>
                      <div className="flex items-center gap-2 pb-2 border-b border-[#CDA9DF] text-[#72019c]">
                        <Icon className="w-6 h-6 shrink-0" aria-hidden="true" />
                        <h3 className="flex-1 font-bold text-[15px]">{group.label}</h3>
                        <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </div>
                      <div className="pt-1 pl-1">
                        {group.links.map((link) => (
                          link.type === 'external' ? (
                            <a
                              key={link.label}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => {
                                setMobileOpen(false);
                                setMobileSection(null);
                              }}
                              className="flex items-center gap-2 py-2 text-sm text-[#4A5568] hc-muted"
                            >
                              <ChevronRight className="w-4 h-4 text-[#72019c] shrink-0" aria-hidden="true" />
                              {link.label}
                            </a>
                          ) : link.type === 'empty' ? (
                            <div key={link.label} className="flex items-center gap-2 py-2 text-sm text-[#4A5568] hc-muted">
                              <ChevronRight className="w-4 h-4 text-[#72019c] shrink-0" aria-hidden="true" />
                              {link.label}
                            </div>
                          ) : (
                            <button
                              key={link.label}
                              type="button"
                              onClick={() => go(link.pageId)}
                              className="flex w-full items-center gap-2 py-2 text-left text-sm text-[#4A5568] hc-muted"
                            >
                              <ChevronRight className="w-4 h-4 text-[#72019c] shrink-0" aria-hidden="true" />
                              {link.label}
                            </button>
                          )
                        ))}
                      </div>
                    </section>
                  );
                }))}
                <div className="space-y-1">
                  {TRAMITES_ONLINE_QUICK_LINKS.map((link) =>
                    link.type === 'external' ? (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => {
                          setMobileOpen(false);
                          setMobileSection(null);
                        }}
                        className="flex items-center gap-2 py-2 text-sm font-medium text-[#4A5568] hc-muted"
                      >
                        <ChevronRight className="w-4 h-4 text-[#72019c] shrink-0" aria-hidden="true" />
                        {link.label}
                      </a>
                    ) : (
                      <button
                        key={link.label}
                        type="button"
                        onClick={() => go(link.pageId)}
                        className="flex w-full items-center gap-2 py-2 text-left text-sm font-medium text-[#4A5568] hc-muted"
                      >
                        <ChevronRight className="w-4 h-4 text-[#72019c] shrink-0" aria-hidden="true" />
                        {link.label}
                      </button>
                    )
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="border-b border-[#DDE3EA]">
            <button
              type="button"
              onClick={() => setMobileSection((section) => (section === 'pagar' ? null : 'pagar'))}
              className="w-full flex items-center justify-between py-3 px-2 font-semibold text-base"
              aria-expanded={mobileSection === 'pagar'}
            >
              <span>Pagar</span>
              <ChevronDown className={`w-5 h-5 ${mobileSection === 'pagar' ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
            {mobileSection === 'pagar' && (
              <div className="pl-3 pb-3">
                {PAGAR_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      setMobileOpen(false);
                      setMobileSection(null);
                    }}
                    className="block py-2.5 text-sm text-[#4A5568] hc-muted"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="pt-2 flex flex-wrap gap-3 text-sm text-[#72019c] font-semibold">
            <a
              href="https://www.portaltransparencia.cl/PortalPdT/directorio-de-organismos-regulados/?org=MU062"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
            >
              <Eye className="inline w-4 h-4 mr-1" aria-hidden="true" />
              Transparencia Activa Ley de Transparencia
            </a>
            <a
              href="https://www.portaltransparencia.cl/PortalPdT/web/guest/directorio-de-organismos-regulados?p_p_id=pdtorganismos_WAR_pdtorganismosportlet&orgcode=4e09b6516f56031b388b2060db53fc06"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
            >
              <FileText className="inline w-4 h-4 mr-1" aria-hidden="true" />
              Solicitar Información Ley de Transparencia
            </a>
            <a
              href="https://www.leylobby.gob.cl/instituciones/MU062"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-1.5 text-[#72019c] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Scale className="inline w-4 h-4 mr-1" aria-hidden="true" />
              Plataforma Ley del Lobby
            </a>
            <a href="tel:+56228286100" className="inline-flex items-center">
              <Phone className="w-4 h-4 mr-1" aria-hidden="true" />
              Central Telefónico: 228286100
            </a>
            <button type="button" onClick={() => go('denuncia-ley-karin')}>
              Canal Ley Karin
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
