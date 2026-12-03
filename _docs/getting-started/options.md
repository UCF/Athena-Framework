---
layout: docs
title: Customization options
description: Customize Athena with Sass variables, easily toggling global preferences with a quick recompile.
tags: getting-started
date: 2020-01-04 # for ordering purposes only
---

Customize Athena's CSS with Sass variables and recompile.

## Contents

{:toc}

## How Athena's Sass is organized

Athena compiles Bootstrap 5.3 from `node_modules` together with its own Sass. Three files hold nearly everything you'd want to change:

| File | What it holds |
| --- | --- |
| `_athena-tokens.scss` | The UCF brand values: colors, font stacks and corner radii. Every other file derives from these. |
| `_variables.scss` | Overrides of Bootstrap's variables, plus Athena's own variables (marked `// athena`). |
| `_utilities.scss` | Athena's additions to Bootstrap's [utilities API](https://getbootstrap.com/docs/5.3/utilities/api/). |

`_config.scss` imports all of these in the order Bootstrap requires, without emitting any CSS.

## Customizing variables

Athena's variables use `!default`, so you can set your own values **before** importing Athena's Sass. In your project's entry file:

{% highlight 'scss' %}
// Your overrides first...
$athena-font-path: '/assets/fonts';
$grid-gutter-width: 24px;

// ...then Athena
@import 'ucf-athena-framework/src/scss/framework';
{% endhighlight %}

Your build needs `node_modules` on its Sass load path so that Athena can import Bootstrap. See the [build tools notes]({{ '/getting-started/build-tools' | url }}).

{% callout 'warning' %}
#### Change brand tokens with care
The values in `_athena-tokens.scss` implement the UCF brand guidelines, and Athena's color and contrast choices were checked against them. Overriding tokens on a UCF site will usually take it off-brand, and may break the contrast that Athena's text and link colors were chosen to meet.
{% endcallout %}

## Global options

You shouldn't need to change Bootstrap's global options; they're already set for UCF's brand. Options worth reviewing per project:

| Variable | Default | Description |
| --- | --- | --- |
| `$athena-font-path` | `'../fonts'` | Where the compiled CSS loads Athena's font files from, relative to the compiled CSS file. |
| `$enable-dark-mode` | `true` | Generates Bootstrap's dark color mode (`data-bs-theme="dark"`), used for dark sections. |
| `$enable-print-styles` | `true` | Includes Athena's print stylesheet. |
| `$enable-negative-margins` | `true` | Generates negative margin utilities such as `.mt-n1`. |

See [Bootstrap's options documentation](https://getbootstrap.com/docs/5.3/customize/options/) for the rest.

## CSS custom properties

Athena exposes its brand tokens as CSS custom properties, alongside Bootstrap's `--bs-*` properties, so you can use them without Sass:

{% highlight 'css' %}
.my-callout {
  border-left: 3px solid var(--athena-gold);
  font-family: var(--athena-font-condensed);
}
{% endhighlight %}

Available properties include `--athena-black`, `--athena-gold`, `--athena-white`, `--athena-horizon-blue`, `--athena-link`, `--athena-link-on-dark`, `--athena-focus-color`, `--athena-font-sans`, `--athena-font-condensed` and `--athena-font-mono`.
