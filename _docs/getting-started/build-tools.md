---
layout: docs
title: Build tools
description: Details on how to compile custom Athena builds and more.
tags: getting-started
date: 2020-01-03 # for ordering purposes only
---

If you choose to utilize Athena's source files in your project, they should be included using whatever build tools best suit your project, such as [Gulp](https://gulpjs.com/), [Vite](https://vitejs.dev/) or a plain [Sass](https://sass-lang.com/) command. However, regardless of the build tools you choose, they will need to build your project's front-end assets in such a way that preserves Athena's core code while applying your overrides in a non-destructive way. We've outlined some examples below using Gulp.


## Contents

{:toc}


## Tooling Setup

To utilize Athena's source files in your project, we recommend picking a set of build tools that automates the process of:
1. Downloading Athena (and any other third-party packages for your project)
2. Copying Athena's font files from Athena into your project
3. Processing Sass and JS:
  - Processing Sass and generating a minified CSS file
  - Processing and generating a minified JavaScript file, or copying Athena's minified JavaScript into your project

We'll be using npm for downloading packages and Gulp for processing files in the rest of the examples below.

The rest of these examples will assume you have basic knowledge of setting up your tool(s) of choice.

## Running Tasks

Assuming a basic project structure that looks something like this:
<pre><code class="nohighlight"> ├── dist/
 ├── src/
 │   └── scss/
 │       ├── my-project.scss
 │       ├── _my-project-variables.scss
 │       └── _my-project-styles.scss
 ├── gulpfile.js
 └── package.json
</code></pre>

...a sample Gulp file that copies Athena's font files and minified JS, and generates a single, minified CSS file, might look like this:

{% highlight 'js' %}
const gulp = require('gulp');
const cleanCSS = require('gulp-clean-css');
const rename = require('gulp-rename');
const sass = require('gulp-sass')(require('sass'));

// Config
let config = {
  src: {
    scssPath: './src/scss'
  },
  dist: {
    cssPath:  './static/css',
    jsPath:   './static/js',
    fontPath: './static/fonts'
  },
  packagesPath: './node_modules'
};

// Fonts
gulp.task('fonts', () => {
  return gulp.src(`${config.packagesPath}/ucf-athena-framework/dist/fonts/**/*`)
    .pipe(gulp.dest(config.dist.fontPath));
});

// CSS
gulp.task('css', () => {
  return gulp.src(`${config.src.scssPath}/my-project.scss`)
    .pipe(sass({
      // node_modules must be on the load path: Athena imports Bootstrap 5
      // from it.
      loadPaths: [config.src.scssPath, config.packagesPath],
      // Bootstrap 5.3 (and therefore Athena v2) still uses @import and
      // Sass's global functions; silence those known deprecations.
      quietDeps: true,
      silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function']
    })
      .on('error', sass.logError))
    .pipe(cleanCSS())
    .pipe(rename('my-project.min.css'))
    .pipe(gulp.dest(config.dist.cssPath));
});

// JS
gulp.task('js', () => {
  return gulp.src(`${config.packagesPath}/ucf-athena-framework/dist/js/framework.min.js`)
    .pipe(gulp.dest(config.dist.jsPath));
});

// Default
gulp.task('default', gulp.series('fonts', 'css', 'js'));

{% endhighlight %}

With this setup, you could automate the process of setting up your front-end assets by:
- running `npm install` to install all the packages in your `package.json` file (which should include `ucf-athena-framework`, `bootstrap@5.3.9`, `gulp`, `gulp-clean-css`, `gulp-rename`, `gulp-sass` and `sass` as dependencies),
- then running `npx gulp` to perform all the file processing tasks in the gulpfile.

After running those build steps, your project would look something like:

<pre><code class="nohighlight"> ├── dist/
 │   ├── css/
 │   │   └── my-project.min.css
 │   ├── js/
 │   │   └── framework.min.js
 │   └── fonts/
 │       ├── tulia/
 │       ├── ucf-condensed-alt/
 │       └── ucf-sans-serif-alt/
 ├── node_modules/
 ├── src/
 │   └── scss/
 │       ├── my-project.scss
 │       ├── _my-project-variables.scss
 │       └── _my-project-styles.scss
 ├── gulpfile.js
 └── package.json
</code></pre>

The generated files in your project's `/dist/` directory would then be ready to include in your project's templates (assuming `my-project.scss` [imports Athena's Sass files](#sass)).

You could easily extend this sample gulpfile with extra steps that watch changes to your project's files, perform linting/sanitization, and more, depending on your project's needs.

## Sass

To utilize Athena's Sass files in your project, your workflow must include Sass processing. Projects utilizing Athena's Sass should also be written entirely with Sass (not Less or vanilla CSS).

To have access to Athena's variables and mixins within your Sass files, you'll need to use a specific import order in your project's main Sass file:
1. Your project's variables (including Athena variable overrides)
2. Athena assets
3. Your project's styles

Your project's variables _must_ be included before anything else to ensure they override Athena's variables properly.

### Including all Athena styles in your project

The following sample Sass file imports _all_ of Athena's styles into the project's stylesheet:

{% highlight 'scss' %}
// Project-specific variables
@import 'my-project-variables';

// Package assets
@import 'ucf-athena-framework/src/scss/framework';
// @import './some-other-vendor-package/some-stylesheet';

// Project styles
@import 'my-project-styles';
{% endhighlight %}

### Including _just_ Athena variables and mixins in your project

To keep Athena's CSS in its own file but still use its variables and mixins in your Sass, import Athena's configuration file. It loads Athena's tokens and variables along with Bootstrap's functions, variables, maps and mixins, in the correct order, without emitting any CSS.

{% highlight 'scss' %}
// Project-specific variables
@import 'my-project-variables';

// Athena and Bootstrap variables, functions and mixins (no CSS output)
@import 'ucf-athena-framework/src/scss/config';

// Project styles
@import 'my-project-styles';
{% endhighlight %}

{% callout 'warning' %}
#### Sass `@import` and Athena v3
Bootstrap 5.3 uses Sass's `@import`, so Athena v2 does too, and Dart Sass prints deprecation warnings for it unless they're silenced as shown above. Bootstrap 6 moves to `@use` and `@forward`; Athena v3 will follow. Keep your own Sass free of dependencies on Athena's internal partials beyond `framework` and `config` to make that move easier.
{% endcallout %}
