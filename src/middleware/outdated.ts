
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { createLunaria } from '@lunariajs/core';
import lunariaConfig from '../../lunaria.config.mjs';

const lunaria = await createLunaria({ config: lunariaConfig });
const status = await lunaria.getFullStatus();

const normalizePathToRoot = (path: string, locale: string): string => {
  return path.replace(`/${locale}/`, '/');
};

/**
 * Middleware to display a banner for outdated localized files.
 * It checks if the current locale's file is outdated and displays a banner
 * with a link to the root path of the localized file.
 *
 * @see https://starlight.astro.build/reference/frontmatter/#banner
 */
export const onRequest = defineRouteMiddleware((context) => {
  const locale = context.currentLocale ?? '';

if (!locale || locale === 'en') {
  return;
}

const { entry } = context.locals.starlightRoute;
const { filePath } = entry;

const rootOriginPathname = normalizePathToRoot(
  context.originPathname,
  locale
);

// Find the file using its localized path.
const fileStatus = status.find((file) =>
file.localizations.some(
  (localization) =>
  localization.lang === locale &&
  localization.path.endsWith(filePath)
)
);

if (!fileStatus) {
  return;
}

const localizationStatus = fileStatus.localizations.find(
  (localization) =>
  localization.lang === locale &&
  localization.path.endsWith(filePath)
);

if (localizationStatus?.status !== 'outdated') {
  return;
}

const origin = context.url.origin;
const redirectUrl = new URL(`${origin}${rootOriginPathname}`);

entry.data.banner = {
  content: context.locals.t('banner.outdated', {
    url: `<a href="${redirectUrl.href}">${rootOriginPathname}</a>`,
    interpolation: { escapeValue: false },
  }),
};
});
