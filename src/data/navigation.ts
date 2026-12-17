import type { NavItem } from '@domain/index';

export const SITE_INFO = {
  brandName: 'AllKos',
  fullName: 'AllKos (All for Anak Kos)',
  siteUrl: 'https://allkos.saefulrohman.dev',
  contactEmail: 'allkos@saefulrohman.dev',
  discordUrl: 'https://discord.gg/YPtnKZwN7D',
  defaultOgImage: '/og-cover-v3.png',
} as const;

export const PRIMARY_NAV: readonly NavItem[] = [
  { label: 'Beranda', href: '/' },
  { label: 'Tentang', href: '/about' },
  { label: 'Komunitas', href: '/community' },
  { label: 'Privasi', href: '/privacy' },
];

export const FOOTER_PRODUCT_LINKS: readonly NavItem[] = [
  { label: 'Beranda', href: '/' },
  { label: 'Gabung Waitlist', href: '/waitlist' },
  { label: 'Tentang AllKos', href: '/about' },
  { label: 'Komunitas & Rilis', href: '/community' },
];

export const FOOTER_LEGAL_LINKS: readonly NavItem[] = [
  { label: 'Kebijakan Privasi', href: '/privacy' },
  { label: 'Syarat dan Ketentuan', href: '/terms' },
];
