import React from 'react';
import { ExternalLink } from 'lucide-react';
import facebookLogo from '../assets/images/facebook-logo.png';
import instagramLogo from '../assets/images/instagram-logo.png';

/**
 * Redes sociales oficiales de la Municipalidad de Conchalí.
 * Si cambia el nombre de usuario de alguna red, solo hay que editar estas dos líneas.
 */
const FACEBOOK_PAGE_URL = 'https://www.facebook.com/MuniConchali';
const INSTAGRAM_USER = 'municipalidadconchali';

const facebookEmbedUrl =
  'https://www.facebook.com/plugins/page.php?' +
  new URLSearchParams({
    href: FACEBOOK_PAGE_URL,
    tabs: 'timeline',
    width: '500',
    height: '680',
    small_header: 'true',
    hide_cover: 'false',
    show_facepile: 'false',
    lazy: 'true',
  }).toString();

const instagramEmbedUrl = `https://www.instagram.com/${INSTAGRAM_USER}/embed`;
const instagramProfileUrl = `https://www.instagram.com/${INSTAGRAM_USER}/`;

interface SocialCardProps {
  name: string;
  handle: string;
  logo: string;
  profileUrl: string;
  children: React.ReactNode;
}

const SocialCard: React.FC<SocialCardProps> = ({ name, handle, logo, profileUrl, children }) => (
  <div className="flex flex-col overflow-hidden rounded-2xl border border-[#DDE3EA] bg-white hc-card shadow-sm">
    <div className="flex items-center justify-between gap-3 border-b border-[#DDE3EA] px-5 py-3.5">
      <div className="flex items-center gap-3 min-w-0">
        <img src={logo} alt="" className="h-9 w-9 shrink-0 rounded-lg object-contain" />
        <div className="min-w-0">
          <p className="font-display font-bold text-[16px] leading-tight text-[#1A2332] hc-text">{name}</p>
          <p className="truncate text-[13px] text-[#4A5568] hc-muted">{handle}</p>
        </div>
      </div>
      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#E8F5EC] px-2.5 py-1 text-[12px] font-bold text-[#195F31]">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#237A3B] opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#237A3B]" />
        </span>
        En vivo
      </span>
    </div>

    <div className="flex-1 bg-[#F4F6F9] hc-surface">{children}</div>

    <a
      href={profileUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center gap-2 border-t border-[#DDE3EA] px-5 py-3 text-[14px] font-semibold text-[#72019c] hc-link hover:bg-[#F2ECF6]"
    >
      Ver todas las publicaciones en {name}
      <ExternalLink className="h-4 w-4" aria-hidden="true" />
    </a>
  </div>
);

export const SocialFeed: React.FC = () => (
  <div className="mt-14">
    <div className="mb-6">
      <p className="mb-1 text-sm font-semibold text-[#72019c]">Directo desde nuestras redes</p>
      <h3 className="font-display text-xl font-bold text-[#72019c] hc-text sm:text-2xl">
        Lo último que publicamos en redes sociales
      </h3>
      <p className="mt-1.5 max-w-2xl text-[15px] text-[#4A5568] hc-muted">
        Cuando la Municipalidad publica en Facebook o Instagram, aparece aquí de forma automática.
      </p>
    </div>

    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <SocialCard name="Facebook" handle="@MuniConchali" logo={facebookLogo} profileUrl={FACEBOOK_PAGE_URL}>
        <iframe
          title="Publicaciones recientes de la Municipalidad de Conchalí en Facebook"
          src={facebookEmbedUrl}
          width="500"
          height="680"
          loading="lazy"
          scrolling="no"
          allow="encrypted-media; clipboard-write"
          className="mx-auto block h-[680px] w-full max-w-[500px] border-0"
        />
      </SocialCard>

      <SocialCard name="Instagram" handle={`@${INSTAGRAM_USER}`} logo={instagramLogo} profileUrl={instagramProfileUrl}>
        <iframe
          title="Publicaciones recientes de la Municipalidad de Conchalí en Instagram"
          src={instagramEmbedUrl}
          loading="lazy"
          scrolling="yes"
          allow="encrypted-media"
          className="block h-[680px] w-full border-0"
        />
      </SocialCard>
    </div>
  </div>
);