// Provides access to the current build environment
// in templates (via {{ build.environment }}).
// noIndex is set by the `docNoIndex` option in gulp-config.json,
// for builds (such as forks) that should stay out of search engines.
module.exports = {
  environment: process.env.ELEVENTY_ENV,
  noIndex: process.env.DOCS_NOINDEX === 'true'
};
