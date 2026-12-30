import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  ArrowRight,
  MapPin,
  ExternalLink,
  Image as ImageIcon,
  Briefcase,
  GraduationCap,
  Vote,
} from 'lucide-react';
import {
  NEWS_DATA,
  TRAMITES_DATA,
} from '../data/municipalData';
import institutionalColorStrip from '../assets/images/institutional-color-strip.png';
import activityDayImage from '../assets/images/dia-actividad-fisica-coresam.png';
import dependenciesImage from '../assets/images/dependencias-municipales.png';
import {
  ExternalRedirectTarget,
  NewsArticle,
  PageId,
  TramiteItem,
} from '../types/portal';
import { searchSite, type SearchEntry } from '../data/searchIndex';
import { TramiteIcon } from './MunicipalShield';
import { DependenciesMap } from './DependenciesMap';
import { SocialFeed } from './SocialFeed';

const HERO_SLIDES = [
  {
    src: activityDayImage,
    alt: 'Niñas, niños y equipo municipal participan en una actividad deportiva en un gimnasio.',
  },
  {
    src: dependenciesImage,
    alt: 'Dependencias municipales de Conchalí.',
  },
];

interface HomeViewProps {
  onNavigate: (page: PageId) => void;
  onSelectArticle: (article: NewsArticle) => void;
  onRequestRedirect: (target: ExternalRedirectTarget) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onSelectArticle,
  onRequestRedirect,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [newsFilter, setNewsFilter] = useState<'Todas' | NewsArticle['category']>('Todas');
  const [heroSlide, setHeroSlide] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setHeroSlide((currentSlide) => (currentSlide + 1) % HERO_SLIDES.length);
    }, 3000);

    return () => window.clearInterval(intervalId);
  }, []);

  const featuredTramites = useMemo(
    () => TRAMITES_DATA.filter((t) => t.featured),
    []
  );

  const searchResults = useMemo(() => searchSite(searchQuery, 8), [searchQuery]);

  const newsCategories = useMemo(() => Array.from(new Set(NEWS_DATA.map((n) => n.category))), []);

  const filteredNews = useMemo(() => {
    const list =
      newsFilter === 'Todas'
        ? NEWS_DATA
        : NEWS_DATA.filter((n) => n.category === newsFilter);
    return list.slice(0, 3);
  }, [newsFilter]);

  const handleTramiteAction = (t: TramiteItem) => {
    if (t.externalPaymentUrl && t.externalGatewayName) {
      onRequestRedirect({
        title: t.title,
        gatewayName: t.externalGatewayName,
        url: t.externalPaymentUrl,
        description: t.shortDesc,
      });
    } else {
      onNavigate(t.targetPage);
    }
  };

  const openSearchResult = (item: SearchEntry) => {
    setSearchFocused(false);
    if (item.article) {
      onSelectArticle(item.article);
    } else if (item.pageId) {
      onNavigate(item.pageId);
    } else if (item.url && item.kind === 'Documento') {
      window.open(item.url, '_blank', 'noopener,noreferrer');
    } else if (item.url) {
      onRequestRedirect({
        title: item.title,
        gatewayName: new URL(item.url).hostname.replace('www.', ''),
        url: item.url,
        description: item.description,
      });
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      openSearchResult(searchResults[0]);
    } else {
      setSearchFocused(true);
    }
  };

  return (
    <div>
      {/* 1. HERO SECTION FUNCIONAL */}
      <section className="relative isolate grid grid-cols-1 bg-[#72019c] text-white lg:grid-cols-2">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {HERO_SLIDES.map((slide, index) => (
            <img
              key={slide.src}
              src={slide.src}
              alt=""
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${
                index === heroSlide ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
          <div className="absolute left-0 right-0 top-0 h-[calc(100%-260px)] bg-[#72019c]/85 lg:inset-y-0 lg:right-1/2 lg:h-auto" />
        </div>

        <div className="relative z-10 order-2 min-h-[260px] lg:order-2 lg:min-h-0" aria-hidden="true" />

        <div className="relative z-10 order-1 w-full max-w-[640px] px-4 lg:px-6 py-14 sm:py-20 lg:py-24 lg:justify-self-end">
          <div className="max-w-3xl space-y-6">
            <p className="text-sm sm:text-base font-semibold text-[#E4D6ED]">
              Ilustre Municipalidad de Conchalí
            </p>

            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[46px] leading-[1.12] tracking-tight text-white text-balance">
              Conchalí avanza contigo: Gestión transparente y cercana
            </h1>

            <p className="text-base sm:text-lg text-white/90 max-w-2xl leading-relaxed">
              Realiza tus pagos municipales, agenda horas médicas o veterinarias, ingresa solicitudes por Oficina de Partes Digital y conoce las obras en tu barrio.
            </p>

            {/* Buscador del sitio */}
            <div className="relative pt-2 max-w-2xl">
              <form
                onSubmit={handleSearchSubmit}
                role="search"
                aria-label="Buscador del sitio"
                className="flex flex-col sm:flex-row gap-2 bg-white p-2 rounded-xl shadow-xl border border-white/20"
              >
                <div className="relative flex-1 flex items-center">
                  <Search
                    className="w-5 h-5 text-[#4A5568] ml-3 shrink-0"
                    aria-hidden="true"
                  />
                  <label htmlFor="buscador-tramites" className="sr-only">
                    ¿Qué buscas hoy?
                  </label>
                  <input
                    id="buscador-tramites"
                    type="search"
                    value={searchQuery}
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="¿Qué buscas hoy? Ej: Licencia, Subsidio, COSOC..."
                    className="w-full px-3 py-2.5 text-base text-[#1A2332] placeholder:text-[#64748B] bg-transparent focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-lg bg-[#237A3B] hover:bg-[#195F31] text-white font-semibold text-base transition-colors whitespace-nowrap shrink-0 cursor-pointer hc-btn-primary"
                >
                  Buscar
                </button>
              </form>

              {/* Resultados en vivo del buscador */}
              {searchFocused && searchQuery.trim().length > 0 && (
                <div
                  className="absolute left-0 right-0 top-full mt-2 bg-white hc-card text-[#1A2332] rounded-xl shadow-2xl border border-[#DDE3EA] z-30 overflow-hidden"
                  role="region"
                  aria-label="Resultados de la búsqueda"
                >
                  {searchResults.length > 0 ? (
                    <ul className="max-h-[22rem] divide-y divide-[#DDE3EA] overflow-y-auto">
                      {searchResults.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            onMouseDown={() => openSearchResult(item)}
                            className="w-full px-4 py-3 text-left hover:bg-[#F4F6F9] flex items-center justify-between gap-4 transition-colors cursor-pointer"
                          >
                            <div className="min-w-0">
                              <p className="font-semibold text-[15px] text-[#72019c] hc-text">
                                {item.title}
                              </p>
                              <p className="text-xs text-[#4A5568] hc-muted">
                                <span className="font-semibold text-[#237A3B]">{item.kind}</span> · {item.section}
                              </p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#72019c] shrink-0" aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="p-4 text-sm text-[#4A5568]">
                      No encontramos resultados para "{searchQuery}".{' '}
                      <button
                        type="button"
                        onMouseDown={() => onNavigate('contacto-opir')}
                        className="font-semibold text-[#72019c] underline cursor-pointer"
                      >
                        Consúltanos vía OPIR
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Buscador Inteligente de Trámites */}
            <div className="flex items-center gap-2 pt-1" role="group" aria-label="Imágenes destacadas">
              {HERO_SLIDES.map((slide, index) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setHeroSlide(index)}
                  aria-label={`Mostrar imagen ${index + 1}: ${slide.alt}`}
                  aria-pressed={heroSlide === index}
                  className={`h-2.5 rounded-full transition-all ${
                    heroSlide === index ? 'w-8 bg-white' : 'w-2.5 bg-white/55 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <img
        src={institutionalColorStrip}
        alt=""
        width={1024}
        height={17}
        loading="lazy"
        decoding="async"
        aria-hidden="true"
        className="block h-[17px] w-full object-fill"
      />

      {/* ACCESOS DIRECTOS DESTACADOS (3 CAJAS) */}
      <section className="py-10 lg:py-12 bg-[#F4F6F9] hc-surface border-b border-[#DDE3EA]" aria-label="Accesos directos destacados">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="bg-white hc-card rounded-2xl border border-[#DDE3EA] p-6 flex flex-col justify-between shadow-sm hover:border-[#72019c] transition-colors">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-3 rounded-xl bg-[#F2ECF6] text-[#72019c]">
                    <Briefcase className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <span className="rounded-full bg-[#E8F5EC] px-3 py-1 text-xs font-bold text-[#195F31]">
                    Trabaja con nosotros
                  </span>
                </div>
                <h2 className="font-display font-bold text-xl text-[#72019c] hc-text leading-snug">
                  Concursos Públicos
                </h2>
                <p className="text-[15px] text-[#4A5568] hc-muted mt-2 leading-relaxed">
                  Revisa los llamados a concurso vigentes, fechas clave y descarga las bases para postular en la Municipalidad de Conchalí.
                </p>
              </div>
              <div className="pt-5 mt-5 border-t border-[#DDE3EA]">
                <button
                  type="button"
                  onClick={() => onNavigate('municipio-concursos-publicos')}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#72019c] px-4 py-3 text-sm font-semibold text-white hover:bg-[#5A0179] transition-colors cursor-pointer hc-btn-primary"
                >
                  <span>Ir a Concursos Públicos</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>

            <article className="bg-white hc-card rounded-2xl border border-[#DDE3EA] p-6 flex flex-col justify-between shadow-sm hover:border-[#72019c] transition-colors">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-3 rounded-xl bg-[#F2ECF6] text-[#72019c]">
                    <GraduationCap className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <span className="rounded-full bg-[#E8F5EC] px-3 py-1 text-xs font-bold text-[#195F31]">
                    Oportunidades
                  </span>
                </div>
                <h2 className="font-display font-bold text-xl text-[#72019c] hc-text leading-snug">
                  Postulación a Prácticas
                </h2>
                <p className="text-[15px] text-[#4A5568] hc-muted mt-2 leading-relaxed">
                  Conoce los requisitos, pasos de envío y correo oficial para postular a tu práctica profesional o técnica en el municipio.
                </p>
              </div>
              <div className="pt-5 mt-5 border-t border-[#DDE3EA]">
                <button
                  type="button"
                  onClick={() => onNavigate('servicios-postulacion-practicas')}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#72019c] px-4 py-3 text-sm font-semibold text-white hover:bg-[#5A0179] transition-colors cursor-pointer hc-btn-primary"
                >
                  <span>Ir a Postulación a Prácticas</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>

            <article className="bg-white hc-card rounded-2xl border border-[#DDE3EA] p-6 flex flex-col justify-between shadow-sm hover:border-[#72019c] transition-colors">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-3 rounded-xl bg-[#F2ECF6] text-[#72019c]">
                    <Vote className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <span className="rounded-full bg-[#F2ECF6] px-3 py-1 text-xs font-bold text-[#72019c]">
                    2027 – 2031
                  </span>
                </div>
                <h2 className="font-display font-bold text-xl text-[#72019c] hc-text leading-snug">
                  Elecciones COSOC
                </h2>
                <p className="text-[15px] text-[#4A5568] hc-muted mt-2 leading-relaxed">
                  Convocatoria oficial, horarios por estamento, plazos de observación al padrón, reglamentos y padrones descargables.
                </p>
              </div>
              <div className="pt-5 mt-5 border-t border-[#DDE3EA]">
                <button
                  type="button"
                  onClick={() => onNavigate('municipio-elecciones-cosoc')}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#237A3B] px-4 py-3 text-sm font-semibold text-white hover:bg-[#72019c] transition-colors cursor-pointer hc-btn-primary"
                >
                  <span>Ir a Elecciones COSOC</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 2. SECCIÓN DE NOTICIAS Y ACTUALIDAD COMUNAL */}
      <section className="py-16 lg:py-20 bg-white hc-surface">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-sm font-semibold text-[#72019c] mb-1">
                Prensa e Información Comunal
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#72019c] hc-text text-balance">
                Noticias y Actualidad de Conchalí
              </h2>
            </div>

            {/* Filtro por categorías (solo si hay más de una) */}
            {newsCategories.length > 1 && (
            <div
              className="flex flex-wrap gap-1.5 p-1 bg-[#F4F6F9] hc-card rounded-lg border border-[#DDE3EA]"
              role="group"
              aria-label="Filtrar noticias por categoría"
            >
              {(['Todas', ...newsCategories] as const).map((cat) => {
                const active = newsFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setNewsFilter(cat)}
                    aria-pressed={active}
                    className={`px-3.5 py-2 rounded-md text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#72019c] text-white hc-btn-primary'
                        : 'text-[#4A5568] hc-muted hover:text-[#72019c]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            )}
          </div>

          {filteredNews.length === 1 ? (
            filteredNews.map((article) => (
              <article
                key={article.id}
                className="grid grid-cols-1 lg:grid-cols-2 bg-white hc-card rounded-2xl border border-[#DDE3EA] overflow-hidden hover:border-[#72019c] transition-colors"
              >
                <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[420px] bg-[#F2ECF6] overflow-hidden">
                  <img
                    src={article.imageUrl}
                    alt={article.imageAlt}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#4A5568] hc-muted mb-3">
                    <span className="rounded-full bg-[#E8F5EC] px-2.5 py-1 text-[#195F31]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-[28px] text-[#72019c] hc-text leading-tight text-balance">
                    {article.title}
                  </h3>
                  <p className="text-base text-[#4A5568] hc-muted mt-4 leading-relaxed">{article.summary}</p>
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => onSelectArticle(article)}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#72019c] px-5 py-3 text-[15px] font-semibold text-white hover:bg-[#5A0179] transition-colors cursor-pointer hc-btn-primary"
                    >
                      <span>Leer noticia completa</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))
          ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredNews.map((article) => (
              <article
                key={article.id}
                className="bg-white hc-card rounded-xl border border-[#DDE3EA] overflow-hidden flex flex-col justify-between hover:border-[#72019c] transition-colors"
              >
                <div>
                  <div className="relative aspect-[4/3] bg-[#F2ECF6] overflow-hidden">
                    <img
                      src={article.imageUrl}
                      alt={article.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="sr-only">
                      <ImageIcon className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="p-6 pb-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#4A5568] hc-muted mb-2">
                      <span className="text-[#72019c]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.date}</span>
                    </div>

                    <h3 className="font-display font-bold text-lg text-[#72019c] hc-text leading-snug">
                      {article.title}
                    </h3>

                    <p className="text-[15px] text-[#4A5568] hc-muted mt-2.5 leading-relaxed">
                      {article.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#72019c] hc-link hover:text-[#72019c] transition-colors cursor-pointer"
                  >
                    <span>Leer noticia completa</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
          )}

          <SocialFeed />
        </div>
      </section>

      {/* 3. GRILLA DE TRÁMITES MÁS BUSCADOS (8 Tarjetas Interactivas) */}
      <section className="py-16 lg:py-20 bg-[#F4F6F9] hc-surface border-b border-[#DDE3EA]">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-semibold text-[#72019c] mb-1">
                Ventanilla Única Municipal
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#72019c] hc-text text-balance">
                Trámites y Servicios Más Buscados
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('tramites-todos')}
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#72019c] hc-link hover:text-[#72019c] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explorar catálogo completo de trámites</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredTramites.map((tramite) => (
              <article
                key={tramite.id}
                className="bg-white hc-card rounded-xl border border-[#DDE3EA] p-6 flex flex-col hover:border-[#72019c] transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="p-3 rounded-lg bg-[#F2ECF6] text-[#72019c]">
                      <TramiteIcon name={tramite.iconName} className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-medium text-[#4A5568] hc-muted">
                      {tramite.mode}
                    </span>
                  </div>

                  <p className="text-xs font-semibold text-[#72019c] mb-1">
                    {tramite.category}
                  </p>
                  <h3 className="font-display font-bold text-lg text-[#72019c] hc-text leading-snug sm:min-h-[50px]">
                    {tramite.title}
                  </h3>
                  <p className="text-[15px] text-[#4A5568] hc-muted mt-2 leading-relaxed">
                    {tramite.shortDesc}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-[#DDE3EA] flex flex-col">
                  <div className="min-h-7 mb-2 flex items-center">
                    {tramite.externalPaymentUrl && (
                      <button
                        type="button"
                        onClick={() => onNavigate(tramite.targetPage)}
                        className="text-xs font-semibold text-left text-[#237A3B] hover:text-[#72019c] hover:underline cursor-pointer"
                      >
                        Ver requisitos y guía paso a paso
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleTramiteAction(tramite)}
                    className="mt-auto w-full min-h-[3.75rem] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-semibold text-sm leading-snug transition-colors cursor-pointer hc-btn-primary bg-[#237A3B] hover:bg-[#72019c] text-white"
                  >
                    <span>{tramite.actionLabel}</span>
                    {tramite.externalPaymentUrl ? (
                      <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MAPA INTERACTIVO DE DEPENDENCIAS MUNICIPALES */}
      <DependenciesMap onNavigate={onNavigate} />
    </div>
  );
};