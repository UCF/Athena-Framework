const build = require('./_data/build.js');

module.exports = function (eleventyConfig) {
  //
  // Eleventy configuration
  //
  eleventyConfig.setLiquidOptions({
    root: [
      '_includes'
    ],
    dynamicPartials: false
  });

  eleventyConfig.addWatchTarget('../src/scss/');
  eleventyConfig.addWatchTarget('../src/js/');

  eleventyConfig.setBrowserSyncConfig({
    startPath: '/Athena-Framework/examples',
    server: {
      baseDir: '../../'
    }
  });

  //
  // Build options
  //
  return {
    pathPrefix: build.pathPrefix,
    dir: {
      input: './', // Equivalent to Jekyll's source property
      output: build.outputPath, // Equivalent to Jekyll's destination property
      layouts: '_layouts'
    }
  };
};
