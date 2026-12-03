// Provides the build environment to templates (as `build`).
//
// Local builds load the framework from the repo's dist/ folder by relative
// path. Production builds are published with the docs on GitHub Pages
// (gulp gh-pages), alongside the docs version built from this branch, with a
// copy of dist/ next to them.

const docsVersions = require('../../_docs/_data/docsVersions.js');

const production = process.env.ELEVENTY_ENV === 'production';

module.exports = {
  production: production,
  pathPrefix: production ? `${docsVersions.base}${docsVersions.current.path}/examples` : '/Athena-Framework/examples',
  outputPath: production ? `../docs${docsVersions.current.path}/examples` : '../examples'
};
