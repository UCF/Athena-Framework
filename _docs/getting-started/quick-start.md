---
layout: docs
title: Quick start
description: Get started with Athena using these quick setup steps.
tags: getting-started
date: 2020-01-01 # for ordering purposes only
---

It's easy to get started with the Athena Framework. The steps below outline the minimum requirements for getting Athena set up using CDN assets.

{% callout 'info' %}

## A Note about Bootstrap

Athena v2 is built on [Bootstrap 5.3](https://getbootstrap.com/docs/5.3/) and replaces it completely. If you are already using Bootstrap on an existing project, [remove Bootstrap's CSS and JavaScript]({{ '/getting-started/download-install' | url }}#adding-to-an-existing-project-using-bootstrap) before adding Athena. Athena is designed to run as a standalone framework.

Upgrading from Athena v1? Start with the [migration guide]({{ '/migration' | url }}).

{% endcallout %}


## Contents

{:toc}


## 1. Add required document metadata

### HTML5 doctype

Athena requires the HTML5 doctype. Make sure it's at the very top of your document.

{% highlight 'html' %}
<!DOCTYPE html>
<html lang="en">
  ...
</html>
{% endhighlight %}

### Responsive meta tag

Athena is developed *mobile first*: code is optimized for small screens first, then scaled up with media queries. To ensure proper rendering and touch zooming on all devices, **add the responsive viewport meta tag** to your `<head>`.

{% highlight 'html' %}
<meta name="viewport" content="width=device-width, initial-scale=1">
{% endhighlight %}


## 2. Add the stylesheet

Add the Athena stylesheet before all other stylesheets in your document `<head>`.

{% highlight 'html' %}
<link rel="stylesheet" href="{{ site.cdn }}v{{ package.version }}/css/framework.min.css">
{% endhighlight %}

The UCF brand's web typefaces (Oswald, Montserrat and Roboto Mono) are included with Athena and load automatically from the same location as the stylesheet. There is no separate font service to configure.


## 3. Add JavaScript

Add Athena's JavaScript right before the closing `</body>` tag. It bundles Bootstrap's plugins and Popper, so nothing else is required. Athena v2 does not depend on jQuery.

{% highlight 'html' %}
<script src="{{ site.cdn }}v{{ package.version }}/js/framework.min.js"></script>
{% endhighlight %}


## 4. Add the UCF header

The UCF brand guidelines require the [official UCF header](https://universityheader.ucf.edu/) on every page of a UCF website. Add it according to its own instructions. Athena's [navbar]({{ '/components/navbar' | url }}) is for your site's own navigation and is never a replacement for the UCF header.


## Starter template

Following the steps above, a basic starter template looks like this:

{% highlight 'html' %}
<!DOCTYPE html>
<html lang="en">
  <head>
    <!-- Required meta tags -->
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <!-- Athena CSS -->
    <link rel="stylesheet" href="{{ site.cdn }}v{{ package.version }}/css/framework.min.css">

    <title>Hello, world!</title>
  </head>
  <body>
    <!-- Official UCF header goes here -->

    <h1>Hello, world!</h1>

    <!-- Athena JS -->
    <script src="{{ site.cdn }}v{{ package.version }}/js/framework.min.js"></script>
  </body>
</html>
{% endhighlight %}

That's all you need for overall page requirements. Visit the [Layout docs]({{ '/layout/overview' | url }}) to start laying out your site's content and components.
