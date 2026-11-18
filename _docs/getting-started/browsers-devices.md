---
layout: docs
title: Browsers and devices
description: Learn which browsers and devices are supported by Athena.
tags: getting-started
date: 2020-01-06 # for ordering purposes only
---

Athena v2 supports the same browsers as Bootstrap 5.3: the latest releases of all major browsers, plus some older versions.

## Contents

{:toc}

## Supported browsers

Athena's CSS and JavaScript are built for the browsers in this [browserslist](https://github.com/browserslist/browserslist) configuration, taken from Bootstrap 5:

{% highlight 'plaintext' %}
>= 0.5%
last 2 major versions
not dead
Chrome >= 60
Firefox >= 60
Firefox ESR
iOS >= 12
Safari >= 12
not Explorer <= 11
not kaios <= 2.5
{% endhighlight %}

### Mobile browser support

- Chrome (Android)
- Safari and Chrome (iOS 12 and later)
- Firefox (Android and iOS)

### Desktop browser support

- Chrome, Edge and Firefox (Windows and macOS)
- Safari (macOS)

### Internet Explorer

**Internet Explorer is not supported.** Athena v1 supported Internet Explorer 11; v2 does not. Microsoft retired Internet Explorer in 2022.

### Other browsers

Alternative browsers built on current versions of WebKit, Blink or Gecko aren't explicitly supported, but Athena should display and function correctly in them. Proxy browsers (such as Opera Mini and UC Browser Mini) are not supported.


## Looking ahead: Athena v3

Bootstrap 6 requires Chrome and Edge 130, Firefox 132 and Safari 18 (iOS 18), with no fallbacks for older browsers. Athena v3 will be built on Bootstrap 6, so its browser floor will rise accordingly. We'll decide on v3's floor once Bootstrap 6 reaches beta, after checking UCF's own analytics.


## Cross-browser quirks

For known browser bugs that affect Bootstrap-based components, including modals and dropdowns on iOS, see [Bootstrap's browser and device notes](https://getbootstrap.com/docs/5.3/getting-started/browsers-devices/).
