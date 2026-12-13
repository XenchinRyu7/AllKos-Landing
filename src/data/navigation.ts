import type { NavItem } from '@domain/index';

export const SITE_INFO = {
  brandName: 'AllKos',
  fullName: 'AllKos (All for Anak Kos)',
  siteUrl: 'https://allkos.app',
  contactEmail: 'halo@allkos.app',
  githubRepoUrl: 'https://github.com/XenchinRyu7/AllKos-Landing',
  discussionsUrl: 'https://github.com/XenchinRyu7/AllKos-Landing/discussions',
  issuesUrl: 'https://github.com/XenchinRyu7/AllKos-Landing/issues',
  defaultOgImage: '/og-cover.png',
} as const;

export const PRIMARY_NAV: readonly NavItem[] = [
  { label: 'Modul', href: '/#modul' },
  { label: 'Arsitektur', href: '/#arsitektur' },
  { label: 'Tentang', href: '/about' },
  { label: 'Komunitas', href: '/community' },
  { label: 'FAQ', href: '/#faq' },
];

export const FOOTER_PRODUCT_LINKS: readonly NavItem[] = [
  { label: 'Beranda', href: '/' },
  { label: 'Enam Modul Utama', href: '/#modul' },
  { label: 'Privasi Local-First', href: '/#arsitektur' },
  { label: 'Tentang AllKos', href: '/about' },
  { label: 'Komunitas & Rilis', href: '/community' },
];

export const FOOTER_LEGAL_LINKS: readonly NavItem[] = [
  { label: 'Kebijakan Privasi', href: '/privacy' },
  { label: 'Syarat dan Ketentuan', href: '/terms' },
];
