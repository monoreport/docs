import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputPath = path.join(root, 'static', 'third-party-notices.txt');

// Browser packages reported by the client webpack compilation. Keep this list
// aligned with the client bundle when Docusaurus or search dependencies change;
// --check validates this declared list and installed license files, not newly
// introduced webpack modules.
const BUNDLED_PACKAGES = [
  '@algolia/autocomplete-core',
  '@algolia/autocomplete-js',
  '@algolia/autocomplete-plugin-algolia-insights',
  '@algolia/autocomplete-preset-algolia',
  '@algolia/autocomplete-shared',
  '@algolia/autocomplete-theme-classic',
  '@babel/runtime',
  '@cmfcmf/docusaurus-search-local',
  '@docusaurus/core',
  '@docusaurus/plugin-content-docs',
  '@docusaurus/theme-classic',
  '@docusaurus/theme-common',
  '@docusaurus/utils-common',
  '@mdx-js/react',
  'clsx',
  'copy-text-to-clipboard',
  'history',
  'hoist-non-react-statics',
  'htm',
  'infima',
  'invariant',
  'isarray',
  'lunr-languages',
  'mark.js',
  'nprogress',
  'parse-numeric-range',
  'path-to-regexp',
  'preact',
  'prism-react-renderer',
  'prismjs',
  'prop-types',
  'react',
  'react-dom',
  'react-fast-compare',
  'react-helmet-async',
  'react-is',
  'react-loadable',
  'react-router',
  'react-router-config',
  'react-router-dom',
  'resolve-pathname',
  'scheduler',
  'shallowequal',
  'tiny-invariant',
  'tiny-warning',
  'tslib',
  'value-equal',
];

const MIT_STANDARD = `Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`;

const ALGOLIA_MIT = `The MIT License (MIT)

Copyright (c) 2015-present Algolia, Inc.

${MIT_STANDARD}`;

const LICENSE_OVERRIDES = {
  infima: `MIT License

Copyright (c) Facebook, Inc. and its affiliates.

${MIT_STANDARD}`,
  isarray: `The MIT License (MIT)

Copyright (c) 2013 Julian Gruber <julian@juliangruber.com>

${MIT_STANDARD}`,
};

const EMBEDDED_NOTICES = [
  {
    name: 'lunr (embedded in @cmfcmf/docusaurus-search-local/lib/lunr.js)',
    version: '2.3.9',
    license: 'MIT',
    source: 'https://github.com/olivernn/lunr.js',
    notes:
      'The search plugin bundles a modified copy of lunr.js ("Adjusted from lunr.js to support literal fields"). The original copyright and license notice are reproduced below.',
    text: `The MIT License (MIT)

Copyright (C) 2020 Oliver Nightingale

${MIT_STANDARD}`,
  },
];

function normalizeText(text) {
  return text.replace(/\r\n?/g, '\n').trim();
}

function findLicenseFile(packageDir) {
  return fs
    .readdirSync(packageDir)
    .filter((file) => /^(licen[cs]e|copying|notice)(\..*)?$/i.test(file))
    .sort()[0];
}

function sourceUrl(packageName, packageJson) {
  const repository =
    typeof packageJson.repository === 'string'
      ? packageJson.repository
      : packageJson.repository?.url;

  if (repository) {
    const url = repository
      .replace(/^git\+/, '')
      .replace(/^git:\/\//, 'https://')
      .replace(/\.git$/, '');
    return /^[\w.-]+\/[\w.-]+$/.test(url) ? `https://github.com/${url}` : url;
  }

  return `https://www.npmjs.com/package/${packageName}/v/${packageJson.version}`;
}

function packageSection(packageName) {
  const packageDir = path.join(root, 'node_modules', packageName);
  const packageJson = JSON.parse(
    fs.readFileSync(path.join(packageDir, 'package.json'), 'utf8'),
  );
  const license =
    typeof packageJson.license === 'string'
      ? packageJson.license
      : Array.isArray(packageJson.licenses)
        ? packageJson.licenses.map((entry) => entry.type).join(' OR ')
        : 'UNKNOWN';

  let text;
  if (packageName.startsWith('@algolia/')) {
    text = ALGOLIA_MIT;
  } else if (LICENSE_OVERRIDES[packageName]) {
    text = LICENSE_OVERRIDES[packageName];
  } else {
    const licenseFile = findLicenseFile(packageDir);
    if (!licenseFile) {
      throw new Error(`No license file found for bundled package ${packageName}`);
    }
    text = fs.readFileSync(path.join(packageDir, licenseFile), 'utf8');
  }

  const source = sourceUrl(packageName, packageJson);
  const npmUrl = `https://www.npmjs.com/package/${packageName}/v/${packageJson.version}`;

  let extra = '';
  if (packageName === 'lunr-languages') {
    extra = `MPL-1.1 source code notice:
  The browser search bundle includes executable (minified) forms of the
  unmodified lunr-languages 1.24.0 files lunr.multi.js, lunr.ru.js, and
  lunr.stemmer.support.js. The Source Code version is available under the
  Mozilla Public License 1.1 at:
  https://registry.npmjs.org/lunr-languages/-/lunr-languages-1.24.0.tgz
  https://github.com/MihaiValentin/lunr-languages
  No modifications were made to lunr-languages by MonoReport Documentation.
`;
  }

  return `Package: ${packageName}
Version: ${packageJson.version}
License: ${license}
Source: ${source}
Package URL: ${npmUrl}
${extra}--------------------------------------------------------------------------------
${normalizeText(text)}`;
}

function buildNotices() {
  const sections = BUNDLED_PACKAGES.map(packageSection);

  const embeddedSections = EMBEDDED_NOTICES.map(
    (notice) => `Package: ${notice.name}
Version: ${notice.version}
License: ${notice.license}
Source: ${notice.source}
Notes: ${notice.notes}
--------------------------------------------------------------------------------
${normalizeText(notice.text)}`,
  );

  return `MonoReport Documentation — Third-Party Notices
================================================================================

This file lists the declared third-party packages included in the client-side
JavaScript and CSS bundles of the published documentation site, together with
their license notices. Package versions match package-lock.json. The package
list is declared in scripts/generate-third-party-notices.mjs and was verified
against the client webpack compilation; re-check the compilation when changing
dependencies.

Fonts: IBM Plex Sans and IBM Plex Mono are distributed under the SIL Open Font
License 1.1. The license texts are distributed with the fonts at
fonts/IBMPlexSans-LICENSE.txt and fonts/IBMPlexMono-LICENSE.txt, and the font
source is available at https://github.com/IBM/plex.

Generated by scripts/generate-third-party-notices.mjs. Run
\`npm run licenses:generate\` after dependency changes and
\`npm run licenses:check\` to verify this file.

================================================================================
BUNDLED BROWSER PACKAGES
================================================================================

${sections.map((section) => `${section}\n`).join('\n================================================================================\n')}

================================================================================
ADDITIONAL EMBEDDED CODE
================================================================================

${embeddedSections.join('\n\n================================================================================\n')}
`;
}

const generated = buildNotices();
if (process.argv.includes('--check')) {
  const current = fs.existsSync(outputPath) ? fs.readFileSync(outputPath, 'utf8') : '';
  if (current !== generated) {
    console.error(
      'Third-party notices are out of date. Run `npm run licenses:generate`.',
    );
    process.exit(1);
  }
  console.log(
    'Third-party notices match the declared browser package list and installed license files.',
  );
} else {
  fs.mkdirSync(path.dirname(outputPath), {recursive: true});
  fs.writeFileSync(outputPath, generated);
  console.log(`Wrote ${path.relative(root, outputPath)}.`);
}
