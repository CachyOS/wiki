
import { defineConfig } from '@lunariajs/core/config';

export default defineConfig({
  repository: {
    name: 'CachyOS/wiki',
    branch: 'next',
  },

  files: [
    {
      include: ['src/content/docs/**/*.{md,mdx}'],
      pattern: {
        source: 'src/content/docs/@path',
        locales: 'src/content/docs/@lang/@path',
      },
      type: 'universal',
      exclude: [
        'node_modules',
        'src/content/docs/{cs,de,el,es,fr,ja,ko,pl,ru,sk,pt,bg,zh}/**/*',
        'src/content/**/changelogs/**',
      ],
    },
  ],


  dashboard: {
    title: 'CachyOS Wiki Localization Status',
    description: 'Localization status dashboard for the CachyOS Wiki.',
    basesToHide: ['src/content/docs/'],
    favicon: {
      external: [
        {
          link: 'https://wiki.cachyos.org/favicon.svg',
          type: 'image/svg+xml',
        },
      ],
    },
  },

  sourceLocale: {
    label: 'English',
    lang: 'en',
  },

  locales: [
    { label: 'Čeština', lang: 'cs' },
    { label: 'Deutsch', lang: 'de' },
    { label: 'Ελληνικά', lang: 'el' },
    { label: 'Español', lang: 'es' },
    { label: 'Français', lang: 'fr' },
    { label: 'Magyar', lang: 'hu' },
    { label: '日本語', lang: 'ja' },
    { label: '한국어', lang: 'ko' },
    { label: 'Polski', lang: 'pl' },
    { label: 'Русский', lang: 'ru' },
    { label: 'Slovensky', lang: 'sk' },
    { label: 'Português', lang: 'pt' },
    { label: 'Български', lang: 'bg' },
    { label: '中文（简体）', lang: 'zh' },
  ],
});
