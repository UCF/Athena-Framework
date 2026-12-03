// Documentation versions
//
// Lists every version of the docs that the GitHub Pages build publishes. The
// version marked 'stable' is served at the site root
// (ucf.github.io/Athena-Framework/); every other version is served from a
// subdirectory named after its id (ucf.github.io/Athena-Framework/v2/).
//
// Exactly one version has no `ref`: it is built by Eleventy from this branch's
// _docs folder. Versions with a `ref` are archives, copied from the built
// /docs folder at that git tag and rewritten for their new location.
//
// Statuses:
//   'stable'     - the current release; served at the root
//   'prerelease' - an alpha, beta or release candidate, previewed ahead of
//                  its release
//   'archived'   - a previous major version
//
// To make v2 the primary docs, set v2's status to 'stable' and v1's to
// 'archived', then run `npx gulp gh-pages`.
//
// Used by Eleventy (as `docsVersions` in templates), .eleventy.js and
// gulpfile.js.

const pkg = require('../../package.json');

const base = '/Athena-Framework';

const versions = [
  {
    id: 'v2',
    label: `v${pkg.version}`,
    status: 'prerelease'
  },
  {
    id: 'v1',
    label: 'v1.3.2',
    status: 'stable',
    ref: 'v1.3.2'
  }
];

// Derived values. Nothing below needs to change when versions are added or
// their statuses switched.

const stableCount = versions.filter((version) => version.status === 'stable').length;
const buildCount = versions.filter((version) => !version.ref).length;

if (stableCount !== 1 || buildCount !== 1) {
  throw new Error('docsVersions.js needs exactly one stable version and exactly one version without a ref.');
}

const rootVersion = versions.find((version) => version.status === 'stable');

for (const version of versions) {
  version.isRoot = version === rootVersion;
  version.path = version.isRoot ? '' : `/${version.id}`;
  version.href = `${base}${version.path}/`;
}

module.exports = {
  base: base,
  versions: versions,
  root: rootVersion,
  current: versions.find((version) => !version.ref)
};
