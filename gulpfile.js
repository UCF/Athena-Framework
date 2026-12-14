/* eslint no-sync: "off", no-console: "off" */

const exec         = require('child_process').exec;
const execFileSync = require('child_process').execFileSync;
const esbuild      = require('esbuild');
const fs           = require('fs');
const gulp         = require('gulp');
const autoprefixer = require('gulp-autoprefixer');
const cleanCSS     = require('gulp-clean-css');
const eslint       = require('gulp-eslint-new');
const isFixed      = require('gulp-eslint-if-fixed');
const header       = require('gulp-header');
const gulpif       = require('gulp-if');
const rename       = require('gulp-rename');
const replace      = require('gulp-replace');
const sass         = require('gulp-sass')(require('sass'));
const lunr         = require('lunr');
const merge        = require('merge');
const os           = require('os');
const path         = require('path');
const docsVersions = require('./_docs/_data/docsVersions.js');


let config = {
  src: {
    scssPath: './src/scss',
    jsPath: './src/js',
    fontPath: './src/fonts'
  },
  dist: {
    cssPath: './dist/css',
    jsPath: './dist/js',
    fontPath: './dist/fonts'
  },
  docs: {
    src: {
      scssPath: './_docs/_src/scss',
      jsPath: './_docs/_src/js'
    },
    dist: {
      cssPath: './_docs/static/css',
      fontPath: './_docs/static/fonts',
      jsPath: './_docs/static/js'
    },
    dataPath: './_docs/_data',
    srcPath: './_docs/_src',
    distPath: './_docs/static',
    rootPath: './_docs'
  },
  docsLocalPath: './docs-local',
  ghPagesPath: './docs',
  examplesPath: './_examples',
  packagesPath: './node_modules',
  pkg: getAthenaPackage(),
  prj: {
    yearRange: getAthenaYearRange(),
    header: getAthenaHeader()
  },
  sync: false,
  syncOptions: {},
  examplesBaseURL: '/examples',
  docSync: false,
  docSyncOptions: {},
  docBaseURL: '/docs-local',
  docNoIndex: false
};

if (fs.existsSync('./gulp-config.json')) {
  const overrides = JSON.parse(fs.readFileSync('./gulp-config.json'));
  config = merge(config, overrides);
}


//
// Helper functions
//

// Base scss linting function
// NOTE: see global linter rules and excluded files in .stylelintrc.json
async function lintSCSS(src) {
  const stylelint = (await import('stylelint')).default;
  const result = await stylelint.lint({
    files: src,
    formatter: 'string'
  });

  if (result.report) {
    console.log(result.report);
  }

  if (result.errored) {
    throw new Error('Stylelint found errors in SCSS files.');
  }
}

// Compile scss files
function buildCSS(src, filename, dest, applyHeader) {
  dest = dest || config.dist.cssPath;
  applyHeader = applyHeader || false;

  return gulp.src(src)
    .pipe(sass({
      loadPaths: [config.src.scssPath, config.packagesPath],
      // Bootstrap 5.3 still uses `@import` and Sass's global functions, so
      // Athena must too until Bootstrap 6 (Athena v3). Silence only these
      // known deprecations; any other warning still prints.
      quietDeps: true,
      silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function']
    })
      .on('error', function (error) {
        sass.logError.call(this, error);
        process.exitCode = 1;
      }))
    .pipe(cleanCSS())
    .pipe(autoprefixer({
      // Supported browsers added in package.json ("browserslist")
      cascade: false
    }))
    .pipe(gulpif(applyHeader, header(config.prj.header, {
      config: config
    })))
    // Remove charset rule (if present) and add to the first
    // line of the stylesheet (@charset must be on the first line)
    .pipe(replace('@charset "UTF-8";', ''))
    .pipe(header('@charset "UTF-8";\n'))
    .pipe(rename(filename))
    .pipe(gulp.dest(dest));
}

// Base JS linting function (with eslint). Fixes problems in-place.
// NOTE: see global linter rules in .eslintrc.json and excluded files
// in .eslintignore
function lintJS(src, dest) {
  dest = dest || config.src.jsPath;

  return gulp.src(src)
    .pipe(eslint({
      fix: true
    }))
    .pipe(eslint.format())
    .pipe(isFixed(dest));
}

// Generates a search index for the documentation.
function buildDocsIndex(dataPath, indexPath, done) {
  dataPath = dataPath || `${config.docsLocalPath}/search-data.json`;
  indexPath = indexPath || `${config.docsLocalPath}/search-index.json`;

  const documents = JSON.parse(fs.readFileSync(dataPath));

  // Generate index
  const idx = lunr(function () {
    this.ref('id');
    this.field('title');

    documents.forEach(function (doc) {
      this.add(doc);
    }, this);
  });

  const searchIndex = JSON.stringify(idx);

  // Save search index
  fs.writeFileSync(indexPath, searchIndex);

  done();
}


//
// Header/metadata appending
//

function getAthenaPackage() {
  return JSON.parse(fs.readFileSync('./package.json'));
}

function getAthenaYearRange() {
  let year = '';
  const startYear = 2017;
  const currentYear = new Date().getFullYear();
  if (startYear === currentYear) {
    year += startYear;
  } else {
    year += `${startYear}-${currentYear}`;
  }
  return year;
}

function getAthenaHeader() {
  return ['/*!',
    ' * Athena Framework v<%= config.pkg.version %> (<%= config.pkg.homepage %>)',
    ' * Copyright <%= config.prj.yearRange %> <%= config.pkg.author.name %>',
    ' * Licensed under <%= config.pkg.license %>',
    ' */',
    ''].join('\n');
}


//
// Installation of components/dependencies
//

// Web font processing: copy brand font files (and their licenses) to dist
gulp.task('move-components-fonts', () => {
  return gulp.src(`${config.src.fontPath}/**/*`, { encoding: false })
    .pipe(gulp.dest(config.dist.fontPath));
});

// Run all component-related tasks
gulp.task('components', gulp.parallel('move-components-fonts'));


//
// CSS
//

// Lint scss files. Do not perform linting on vendor scss files.
gulp.task('scss-lint', () => {
  return lintSCSS([
    `${config.src.scssPath}/**/*.scss`,
    `!${config.src.scssPath}/bootstrap/**/*.scss`
  ]);
});

// Compile framework scss files
gulp.task('scss-build', () => {
  return buildCSS(`${config.src.scssPath}/framework.scss`, 'framework.min.css', config.dist.cssPath, true);
});

// Compile the opt-in v1 compatibility stylesheet
gulp.task('scss-build-compat', () => {
  return buildCSS(`${config.src.scssPath}/framework-v1-compat.scss`, 'framework-v1-compat.min.css', config.dist.cssPath, true);
});

// Fail when compiled CSS contains a `+` or `-` glued to `var(`, such as
// `3px-var(--bs-border-width)` or `-var(--bs-border-width)`. Sass emits
// these when it's asked to do arithmetic on a CSS variable it can't resolve,
// and browsers drop the whole declaration. Inside calc(), `+` and `-` need
// whitespace on both sides; `*` and `/` don't, so they aren't matched here.
gulp.task('css-check', (done) => {
  const pattern = /[-+]var\(--/g;
  const problems = [];

  fs.readdirSync(config.dist.cssPath)
    .filter((file) => file.endsWith('.css'))
    .forEach((file) => {
      const contents = fs.readFileSync(path.join(config.dist.cssPath, file), 'utf8');
      for (const match of contents.matchAll(pattern)) {
        const context = contents.slice(Math.max(0, match.index - 40), match.index + 30);
        problems.push(`  ${file}: …${context}…`);
      }
    });

  if (problems.length) {
    console.log(problems.join('\n'));
    done(new Error(`Found ${problems.length} operator(s) glued to var() in compiled CSS. Do the arithmetic inside calc() with spaces around the operator.`));
    return;
  }

  done();
});

// All css-related tasks
gulp.task('css', gulp.series('scss-lint', gulp.parallel('scss-build', 'scss-build-compat'), 'css-check'));


//
// JavaScript
//

// Run eslint on js files in src.jsPath. Do not perform linting
// on vendor js files. See .eslintignore for globally ignored files.
gulp.task('es-lint', () => {
  return lintJS(`${config.src.jsPath}/**/*.js`, config.src.jsPath);
});

// Bundle framework js with esbuild. Bootstrap's plugins and Athena's modules
// are ES modules; the output is a single minified IIFE that exposes them on
// `window.bootstrap`.
gulp.task('js-build', () => {
  const banner = config.prj.header
    .replace('<%= config.pkg.version %>', config.pkg.version)
    .replace('<%= config.pkg.homepage %>', config.pkg.homepage)
    .replace('<%= config.prj.yearRange %>', config.prj.yearRange)
    .replace('<%= config.pkg.author.name %>', config.pkg.author.name)
    .replace('<%= config.pkg.license %>', config.pkg.license);

  return esbuild.build({
    entryPoints: [`${config.src.jsPath}/framework.js`],
    outfile: `${config.dist.jsPath}/framework.min.js`,
    bundle: true,
    format: 'iife',
    globalName: 'bootstrap',
    minify: true,
    sourcemap: false,
    legalComments: 'inline',
    // ES2019 is the lowest syntax level Bootstrap 5's source can be lowered
    // to; it covers the browsers in package.json's browserslist.
    target: 'es2019',
    banner: { js: banner.trim() }
  });
});

// Bundle the opt-in v1 compatibility shim
gulp.task('js-build-compat', () => {
  return esbuild.build({
    entryPoints: [`${config.src.jsPath}/framework-v1-compat.js`],
    outfile: `${config.dist.jsPath}/framework-v1-compat.min.js`,
    bundle: true,
    format: 'iife',
    minify: true,
    legalComments: 'inline',
    target: 'es2019'
  });
});

// All js-related tasks
gulp.task('js', gulp.series('es-lint', gulp.parallel('js-build', 'js-build-compat')));


//
// GitHub Pages Build
//

// Generates a Jekyll config file based off of the project's package.json for
// the project docs.
// Allows us to not have to re-define values such as the project version number
// within Jekyll.
gulp.task('docs-config', () => {
  return gulp.src('./package.json')
    .pipe(gulp.dest(config.docs.dataPath));
});

// Web font processing
gulp.task('docs-move-components-athena-fonts', () => {
  return gulp.src(`${config.dist.fontPath}/**/*`, { encoding: false })
    .pipe(gulp.dest(config.docs.dist.fontPath));
});

// All component-related tasks for docs
gulp.task('docs-components', gulp.series('docs-move-components-athena-fonts'));

// Process scss files
gulp.task('docs-scss', () => {
  return buildCSS(`${config.docs.src.scssPath}/docs.scss`, 'docs.min.css', config.docs.dist.cssPath, true);
});

// Bundle docs js with esbuild, and copy the framework bundle alongside it
gulp.task('docs-js', gulp.parallel(
  () => {
    return esbuild.build({
      entryPoints: [`${config.docs.src.jsPath}/docs.js`],
      outfile: `${config.docs.dist.jsPath}/docs.min.js`,
      bundle: true,
      format: 'iife',
      minify: true,
      legalComments: 'inline',
      target: 'es2019'
    });
  },
  () => {
    return gulp.src(`${config.dist.jsPath}/*.js`)
      .pipe(gulp.dest(config.docs.dist.jsPath));
  }
));

// Default task for docs.  Runs all preliminary docs-related tasks that do not
// actually build the docs.
gulp.task('docs-default', gulp.series('docs-config', 'docs-components', gulp.parallel('docs-scss', 'docs-js')));

// Generates a new local build of the docs.
gulp.task('docs-local-build', gulp.series(
  gulp.series('docs-default'),
  (done) => {
    exec(
      'ELEVENTY_ENV=development npx @11ty/eleventy',
      {
        cwd: `${__dirname}/_docs`
      },
      (error, stdout, stderr) => {
        console.log(stdout);
        done(error);
      }
    );
  }
));

// Generates a search index for the documentation's search feature.
gulp.task('docs-local-index', (done) => {
  return buildDocsIndex(`${config.docsLocalPath}/search-data.json`, `${config.docsLocalPath}/search-index.json`, done);
});

// Run all local documentation-related tasks.
gulp.task('docs-local', gulp.series('docs-local-build', 'docs-local-index'));

// Spins up a new environment for previewing changes to the docs.
// Watches for file changes.
gulp.task('docs-watch', () => {
  gulp.watch(
    [
      `${config.docs.src.scssPath}/**/*.scss`,
      `${config.src.scssPath}/**/*.scss`
    ],
    gulp.series('docs-scss')
  );
  gulp.watch(
    [
      `${config.docs.src.jsPath}/**/*.js`,
      `${config.src.jsPath}/**/*.js`
    ],
    gulp.series('docs-js')
  );

  // TODO make optional with gulp-config setting?
  return exec(
    'npx @11ty/eleventy --serve',
    {
      cwd: `${__dirname}/_docs`
    }
  ).stdout.on('data', (data) => {
    console.log(data);
  });
});

// Copies the built docs of an archived version (see _docs/_data/docsVersions.js)
// out of git at the version's tag, rewrites their links for the version's
// place on the docs site, and adds a notice pointing between versions.
const ARCHIVE_MAX_BYTES = 1073741824; // 1 GiB; git archive output is buffered

function buildDocsArchive(version) {
  const tmpPath = fs.mkdtempSync(path.join(os.tmpdir(), 'athena-docs-'));
  const destPath = `${config.ghPagesPath}${version.path}`;
  const archivePath = path.join(tmpPath, 'docs');

  try {
    const tarball = execFileSync('git', ['archive', '--format=tar', version.ref, 'docs'], {
      maxBuffer: ARCHIVE_MAX_BYTES
    });
    execFileSync('tar', ['-x', '-C', tmpPath], {
      input: tarball
    });

    const notice = getDocsArchiveNotice(version);
    const files = fs.readdirSync(archivePath, {
      recursive: true
    })
      .filter((file) => /\.(html|json)$/.test(file));

    for (const file of files) {
      const filePath = path.join(archivePath, file);
      let contents = fs.readFileSync(filePath, 'utf8');

      // Site-relative and absolute links to the docs site: "/Athena-Framework/,
      // '/Athena-Framework/, url=/Athena-Framework/ and
      // https://ucf.github.io/Athena-Framework/. Links to the GitHub repo
      // (github.com/UCF/Athena-Framework/) don't match.
      if (version.path) {
        contents = contents.replace(/(["'=]|ucf\.github\.io)\/Athena-Framework\//g, `$1${docsVersions.base}${version.path}/`);
      }

      if (file.endsWith('.html')) {
        if (notice) {
          contents = contents.replace(/<body[^>]*>/, (body) => `${body}\n${notice}`);
        }
        if (config.docNoIndex) {
          contents = contents.replace('<head>', '<head>\n<meta name="robots" content="noindex, nofollow">');
        }
      }

      fs.writeFileSync(filePath, contents);
    }

    fs.cpSync(archivePath, destPath, {
      recursive: true
    });
  } finally {
    fs.rmSync(tmpPath, {
      recursive: true,
      force: true
    });
  }
}

// The notice shown at the top of an archived version's pages. Written with
// the archived version's own CSS classes, which may predate Athena v2.
function getDocsArchiveNotice(version) {
  const prerelease = docsVersions.versions.find((v) => v.status === 'prerelease');
  let message;

  if (version.status === 'stable') {
    if (!prerelease) {
      return '';
    }
    message = `Athena ${prerelease.label} is available for testing. <a href="${prerelease.href}" style="color: inherit; text-decoration: underline;">Preview the ${prerelease.label} documentation</a>.`;
  } else {
    const kind = version.status === 'prerelease' ? 'a prerelease that isn\'t ready for production sites' : 'a previous version';
    message = `You're viewing the documentation for Athena ${version.label}, ${kind}. <a href="${docsVersions.root.href}" style="color: inherit; text-decoration: underline;">View the documentation for the current release, ${docsVersions.root.label}</a>.`;
  }

  return `<div class="bg-primary py-2" role="region" aria-label="Documentation version"><div class="container"><p class="mb-0">${message}</p></div></div>`;
}

// Clears the GitHub Pages folder so versions that moved or were removed
// don't leave stale pages behind. Everything in it is generated.
gulp.task('gh-pages-clean', (done) => {
  fs.rmSync(config.ghPagesPath, {
    recursive: true,
    force: true
  });
  done();
});

// Copies every archived version of the docs into place.
gulp.task('gh-pages-archives', (done) => {
  docsVersions.versions
    .filter((version) => version.ref)
    .forEach(buildDocsArchive);
  done();
});

// Generates a new production-ready build of the docs.
gulp.task('gh-pages-build', gulp.series(
  'docs-default',
  (done) => {
    exec(
      'ELEVENTY_ENV=production npx @11ty/eleventy',
      {
        cwd: `${__dirname}/_docs`,
        env: {
          ...process.env,
          DOCS_NOINDEX: config.docNoIndex ? 'true' : ''
        }
      },
      (error, stdout, stderr) => {
        console.log(stdout);
        done(error);
      }
    );
  }
));

// Generates a search index for production-ready documentation.
gulp.task('gh-pages-index', (done) => {
  const versionPath = `${config.ghPagesPath}${docsVersions.current.path}`;
  buildDocsIndex(`${versionPath}/search-data.json`, `${versionPath}/search-index.json`, done);
});

// Builds the example pages into this branch's docs version (for example,
// docs/v2/examples/), with a copy of dist/ for them to load.
gulp.task('gh-pages-examples', gulp.series(
  (done) => {
    exec(
      'ELEVENTY_ENV=production npx @11ty/eleventy',
      {
        cwd: `${__dirname}/_examples`
      },
      (error, stdout) => {
        console.log(stdout);
        done(error);
      }
    );
  },
  () => {
    return gulp.src('./dist/**/*', {
      encoding: false
    })
      .pipe(gulp.dest(`${config.ghPagesPath}${docsVersions.current.path}/examples/dist`));
  }
));

// Runs all tasks necessary to generate production-ready (Github Pages)
// documentation: archived versions first, then this branch's docs and
// examples.
gulp.task('gh-pages', gulp.series('gh-pages-clean', 'gh-pages-archives', 'gh-pages-build', 'gh-pages-examples', 'gh-pages-index'));


//
// Local examples build
//

// Generates a new local build of example files.
gulp.task('examples-build', (done) => {
  exec(
    'npx @11ty/eleventy',
    {
      cwd: `${__dirname}/_examples`
    },
    (error, stdout, stderr) => {
      console.log(stdout);
      done(error);
    }
  );
});

// All examples-related tasks.
gulp.task('examples', gulp.series('examples-build'));


//
// Rerun tasks when files change.
//

gulp.task('watch', () => {
  gulp.watch(`${config.src.scssPath}/**/*.scss`, gulp.series('css'));
  gulp.watch(`${config.src.jsPath}/**/*.js`, gulp.series('js'));

  // TODO make optional with gulp-config setting?
  return exec(
    'npx @11ty/eleventy --serve',
    {
      cwd: `${__dirname}/_examples`
    }
  ).stdout.on('data', (data) => {
    console.log(data);
  });
});


//
// Default task
//

gulp.task('default', gulp.series('components', 'css', 'js'));


//
// Initial setup task for the project
//

gulp.task('setup', gulp.series('default', 'docs-local', 'examples'));
