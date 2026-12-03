---
layout: docs
title: Download & install
description: Download Athena's compiled CSS and JavaScript, source code, or include it with your favorite package manager.
tags: getting-started
date: 2020-01-02 # for ordering purposes only
---

For [quick usage]({{ '/getting-started/quick-start' | url }}), the Athena Framework is hosted on UCF's CDN. To use Athena's Sass variables and mixins directly, download Athena from [GitHub](https://github.com/{{ package.repository.url }}) or install it with npm.


## Contents

{:toc}


## Download options

### Direct download (.zip)
<a class="btn btn-outline-primary" href="https://github.com/{{ package.repository.url }}/archive/v{{ package.version }}.zip">
    <span class="fa fa-file-archive-o" aria-hidden="true"></span> Download Athena Framework <span class="small">v{{ package.version }}</span>
</a>

### CDN
Skip the download and use CDN-hosted files to deliver Athena's compiled CSS and JS to your project.

{% highlight 'html' %}
<link rel="stylesheet" href="{{ site.cdn }}v{{ package.version }}/css/framework.min.css">
<script src="{{ site.cdn }}v{{ package.version }}/js/framework.min.js"></script>
{% endhighlight %}

### GitHub
Clone a copy of the project locally:

<pre><code>git clone <a href="https://github.com/{{ package.repository.url }}/">git@github.com:{{ package.repository.url }}.git</a></code></pre>

### npm
`npm install --save ucf-athena-framework`


## What's included
The download contains minified files (`/dist/`) and source code (`/src/`).

### Minified, pre-compiled assets
The `/dist/` folder contains ready-to-use CSS, JavaScript and font files. Projects that use Athena without modifications can use these files directly; see [Installing minified files](#installing-minified-files).

<pre><code class="nohighlight">├── dist/
   ├── css/
   │   ├── framework.min.css
   │   └── framework-v1-compat.min.css   (optional; see the migration guide)
   ├── fonts/
   │   ├── montserrat/…
   │   ├── oswald/…
   │   └── roboto-mono/…
   └── js/
       ├── framework.min.js
       └── framework-v1-compat.min.js    (optional; see the migration guide)
</code></pre>

### Source files

The `/src/` folder contains Athena's Sass, JavaScript modules and font files. Projects that extend Athena or reference its Sass variables should use these files. See the [build tools notes]({{ '/getting-started/build-tools' | url }}) and [customization options]({{ '/getting-started/options' | url }}).

<pre><code class="nohighlight">├── src/
   ├── fonts/…
   ├── js/
   │   ├── athena/…
   │   └── framework.js
   └── scss/
       ├── _athena-tokens.scss   (brand colors, fonts and shape)
       ├── _variables.scss       (Bootstrap overrides and Athena variables)
       ├── _config.scss
       ├── …
       └── framework.scss
</code></pre>

Athena's Sass imports Bootstrap 5.3.9 from `node_modules`, so install Athena's npm dependencies before compiling from source.


## Installation

### Installing minified files

Add the CSS, JS and font files from `/dist/` to your project. **Keep the directory structure of `/dist/` intact**, because the stylesheet loads fonts from a relative path.

For embedding Athena's styles and scripts in your templates, or using CDN assets, see the [Quick start]({{ '/getting-started/quick-start' | url }}).

{% callout 'warning' %}
#### Relative font paths in `/dist/`
Athena's minified CSS loads fonts from a `fonts` folder one directory up from the stylesheet. If you can't keep that structure, compile Athena from [source](#source-files) with a different `$athena-font-path`.
{% endcallout %}

### Adding to an existing project using Bootstrap

Athena is a complete replacement for Bootstrap. Remove Bootstrap's CSS and JavaScript entirely before adding Athena's.

<pre><code><strike>&lt;link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css"&gt;</strike>
<span class="highlight-code">&lt;link rel="stylesheet" href="{{ site.cdn }}v{{ package.version }}/css/framework.min.css"&gt;</span>

&hellip;

<strike>&lt;script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/js/bootstrap.bundle.min.js"&gt;&lt;/script&gt;</strike>
<span class="highlight-code">&lt;script src="{{ site.cdn }}v{{ package.version }}/js/framework.min.js"&gt;&lt;/script&gt;</span>
</code></pre>

Upgrading from Athena v1? See the [migration guide]({{ '/migration' | url }}).


## Fonts

Athena ships the UCF brand's three web typefaces, self-hosted from the `fonts` folder:

- **Oswald** for headlines and display type
- **Montserrat** for body and interface text
- **Roboto Mono** for specifications, data, figure notes and very short captions

All three are licensed under the SIL Open Font License, which permits self-hosting; each font folder includes its license. Each is a variable font split into Latin and Latin Extended subsets, and browsers only download a subset when a page uses characters from it.

{% callout 'danger' %}
#### Print typefaces are not for self-hosting
Gotham and URW DIN Condensed are the brand's print typefaces. They are licensed through Adobe Fonts and must not be self-hosted. Athena does not include them, and doesn't need them: Montserrat and Oswald are the brand's approved web equivalents.
{% endcallout %}

Athena v1's fonts (UCF Sans Serif Alt, UCF Condensed Alt and UCF Slab Serif Alt) were removed in v2, and Athena no longer supports Cloud.typography.
