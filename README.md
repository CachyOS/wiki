# CachyOS Wiki

This repository contains the source code of our [wiki page](https://wiki.cachyos.org).

## 🙋 Contributing

### Requirements

- [bun](https://github.com/oven-sh/bun) - Run a local copy of the website to preview local changes
- [git](https://git-scm.com/downloads) - Avoid editing files from GitHub Web as much as possible. See [here](https://docs.github.com/en/get-started/using-git)
to get started on using git.
- A text editor - Ideally one that parses markdown correctly.

### Basic Guide

1. [Fork](https://github.com/CachyOS/wiki/fork) this repository so you have your own copy of this repository.
2. Clone the forked repository to your computer.

```shell
git clone https://github.com/<your-username>/wiki
```

3. To commit your changes, create a new branch. Do not commit directly to the master branch, regardless of whether it's your own fork.

```shell
git checkout -b <new-branch>
```

4. Now you can start editing the files you see fit.

5. Commit your changes.

```shell
git add <modified-files> # Alternatively you can use git add -A for all files or git add -u for untracked files
git commit # For a simple commit message, you can do git commit -m "Commit Message"
git push origin <new-branch>
```

### Previewing local changes

```bash
bun install # Install dependencies used by our wiki
bun run dev # Runs a local copy of the wiki, complete with your modifications!

bun run build # Builds the wiki for production to make sure everything works as expected
bun run preview # Preview the production build (lunaria might show an error if there are uncommitted changes, this is normal)
```

Finally, you can open a [pull request](https://github.com/CachyOS/wiki/compare) to get your changes reviewed and hopefully merged.

Happy contributing!

## 🧑‍🤝‍🧑 Translations

We are always open to community members contributing new translations to the CachyOS Wiki. This helps **immensely** for non-English speakers.

You can use our [localization tracker](https://wiki.cachyos.org/localization/) to check the status of existing translations and see which pages need attention.

### Getting started

If you want to contribute to an existing translation, you can simply start translating pages in the corresponding language directory.

If you want to introduce a new language, you first need to register it in `lunaria.config.mjs`.

Please refer to the [ISO 639-1 list of language codes](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes#Table) when choosing your language code.

Add your language to the `locales` array:

```js
// lunaria.config.mjs

export default defineConfig({
  // ...

  locales: [
    // Existing locales...
    {
      label: 'Your Language',
      lang: 'xx', // Two-letter ISO 639-1 language code.
    },
  ],

  // ...
});
```

Replace `xx` with your language's two-letter code and `Your Language` with its native name.

The corresponding Starlight locale is generated automatically from this configuration, so no additional locale registration in `astro.config.mjs` is necessary.

You should also add the corresponding translation strings to `src/content/i18n/xx.json`, following the existing language files.

### Adding translated pages

All English source documentation lives directly inside `src/content/docs/`. Translations are stored in language-specific subdirectories within that same directory.

To add a translation, create a directory using your language code and mirror the directory structure of the original English documentation.

For example:

```text
src/
└── content/
    ├── i18n/
    │   ├── en.json
    │   └── xx.json
    └── docs/
        ├── cachyos_basic/
        │   ├── download.mdx
        │   └── why_cachyos.md
        ├── installation/
        │   └── ...
        ├── xx/
        │   ├── cachyos_basic/
        │   │   ├── download.mdx
        │   │   └── why_cachyos.md
        │   └── installation/
        │       └── ...
        └── ...
```

**Important:** Keep the original directory structure and filenames intact. For example:

- English: `src/content/docs/cachyos_basic/why_cachyos.md`
- Translation: `src/content/docs/xx/cachyos_basic/why_cachyos.md`

This allows Lunaria to automatically associate translated pages with their English source documents.

You do not need to create an `en/` directory for English documentation.

### Translating navigation

The wiki has two navigation areas that contributors should be aware of:

**Left sidebar (Site navigation)**

The left sidebar contains the wiki's main navigation structure, including categories and page links.

Its labels are configured manually in `astro.config.mjs` through the `translations` property.

When introducing a new language, add its corresponding translations to the relevant sidebar entries.

For example:

```js
{
  label: 'Why CachyOS?',
  translations: {
    xx: 'Why CachyOS? in your language',
  },
  link: 'cachyos_basic/why_cachyos',
},
```

You do not need to add a translation for every entry immediately, but entries without a translation will continue to use their original English labels.

**Right sidebar (Table of contents)**

The right sidebar is generated automatically from the headings within each page.

To translate it, simply translate the headings in your Markdown or MDX document while keeping their original structure and meaning.

No additional navigation configuration is required for the right sidebar.

### Submitting your contribution

Please refer to our [basic guide](#basic-guide) for instructions on committing and pushing changes.

Once your translations are ready, open a [pull request](https://github.com/CachyOS/wiki/compare).

Happy translating!

### Keeping translations up to date

Lunaria tracks whether a translated page is up to date by comparing the **last Git commit date** of the English source file against the corresponding translated file.

If the English source has been updated more recently than its translation, Lunaria marks the translation as outdated. The wiki then displays an "This page is outdated" banner at the top of the translated page.

This means that simply editing a translation file is not enough — the changes must be **committed** so Git can record the modification date.

Likewise, whenever an English source page is updated and committed, its translated versions will become outdated until their translations are updated and committed as well.

You can use the [localization tracker](https://wiki.cachyos.org/localization/) to identify outdated translations and prioritize which pages need updating.
This means that simply editing a translation file is not enough — the changes must be **committed** so Git can record the modification date.

Likewise, whenever an English source page is updated and committed, its translated versions will become outdated until their translations are updated and committed as well.

You can use the [localization tracker](https://wiki.cachyos.org/localization/) to identify outdated translations and prioritize which pages need updating.
