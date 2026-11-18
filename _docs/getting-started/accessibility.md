---
layout: docs
title: Accessibility
description: A brief overview of Athena's features and limitations for the creation of accessible content.
tags: getting-started
date: 2020-01-07 # for ordering purposes only
---

The Athena Framework provides a rich suite of tools for building accessible websites and applications--but it's important that developers and content editors understand how to implement these tools to meet Section 508 and <abbr title="Web Content Accessibility Guidelines">WCAG</abbr> 2.1 AA requirements. WCAG 2.1 AA is also the minimum standard set by the UCF brand guidelines.

{% callout 'info' %}
## Accessibility Basics
The Athena Framework provides utilities and pre-styled components that are designed to be accessible, but **it is the responsibility of the developers and content editors using the framework to implement them appropriately**.

Please see our [Additional Resources](#additional-resources) section for further reading on accessibility requirements.
{% endcallout %}


## Contents

{:toc}


## Overview and limitations

The overall accessibility of any project built with Athena depends in large part on the author's markup, additional styling, and scripting they've included. However, provided that these have been implemented correctly, websites and applications using Athena should be able to fulfill WCAG 2.1 AA and Section 508 accessibility requirements.

### Structural markup

Athena's styling and layout can be applied to a wide range of markup structures. Athena's documentation aims to provide developers with best practice examples to demonstrate the use of Athena itself and illustrate appropriate semantic markup, including ways in which potential accessibility concerns can be addressed.

### Interactive components

Athena's interactive components—such as modal dialogs, dropdown menus and custom tooltips—are designed to work for touch, mouse and keyboard users. Through the use of relevant [<abbr title="Web Accessibility Initiative">WAI</abbr> <abbr title="Accessible Rich Internet Applications">ARIA</abbr>](https://www.w3.org/WAI/intro/aria) roles and attributes, these components should also be understandable and operable using assistive technologies (such as screen readers).

Because Athena's components are purposely designed to be fairly generic, authors may need to include further <abbr title="Accessible Rich Internet Applications">ARIA</abbr> roles and attributes, as well as JavaScript behavior, to more accurately convey the precise nature and functionality of their component. This is usually noted in the documentation.

### Color contrast

Athena's colors follow the 2026 UCF brand palette and were chosen to meet [WCAG 2.1 AA contrast requirements](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html): at least 4.5:1 for body text, and 3:1 for large text and interface components. A few things to know:

- **Bold Gold text fails on white** (1.83:1). Use `.text-primary` only on dark backgrounds; on light ones, use `.text-primary-emphasis`.
- **Horizon Blue measures 3.54:1 on white**, below the 4.5:1 text minimum. Athena uses it for links on dark surfaces only, and a darker Horizon Blue for links on light surfaces.
- Every theme color's `.text-*-emphasis` variant meets 4.5:1 on white and on Athena's light grays.
- Athena's `.bg-*` utilities set an accessible text color automatically.

Projects that override Athena's colors should test contrast case by case.

### Focus indicators

Athena draws keyboard focus as a solid 3px outline: black on light surfaces and Bold Gold on dark ones (inside `data-bs-theme="dark"`, `.bg-secondary` or `.bg-dark`). Don't remove focus outlines.

### Reduced motion

Athena's transitions and animations, like Bootstrap's, respect the user's `prefers-reduced-motion` setting.

### Visually hidden content

Content which should be visually hidden, but remain accessible to assistive technologies such as screen readers, can be styled using the `.visually-hidden` class. This can be useful in situations where additional visual information or cues (such as meaning denoted through the use of color) need to also be conveyed to non-visual users.

{% highlight 'html' %}
<p class="text-danger">
  <span class="visually-hidden">Danger: </span>
  This action is not reversible
</p>
{% endhighlight %}

For visually hidden interactive controls, such as traditional "skip" links, use the `.visually-hidden-focusable` class. This will ensure that the control becomes visible once focused (for sighted keyboard users).

{% highlight 'html' %}
<a class="visually-hidden-focusable" href="#content">Skip to main content</a>
{% endhighlight %}


## Additional resources

### Further reading
- [The A11Y Project](http://a11yproject.com/)
- [The Section 508 Refresh and What It Means for Higher Education](https://er.educause.edu/articles/2017/12/the-section-508-refresh-and-what-it-means-for-higher-education)
- [MDN accessibility documentation](https://developer.mozilla.org/en-US/docs/Web/Accessibility)

### Accessibility validation tools
- [WAVE accessibility evaluation tool (browser extensions available)](https://wave.webaim.org/)
- [WebAIM Color Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [axe DevTools browser extension](https://www.deque.com/axe/devtools/)
- [Lighthouse accessibility audits (built into Chrome)](https://developer.chrome.com/docs/lighthouse/accessibility/)
- [NoCoffee vision impairment simulator (Chrome extension)](https://chrome.google.com/webstore/detail/nocoffee/jjeeggmbnhckmgdhmgdckeigabjfbddl?hl=en-US)
- ["HTML Codesniffer" bookmarklet for identifying accessibility issues](https://github.com/squizlabs/HTML_CodeSniffer)
