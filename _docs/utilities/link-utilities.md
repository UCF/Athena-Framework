---
layout: docs
title: Link utilities
description: Change link color, underline color, underline offset, and opacity, and pair links with icons.
tags: utilities
---

Bootstrap 5.3's link utilities change a link's color, opacity, and underline. They work on Athena's default link color: darker Horizon Blue (`#376D91`) on light surfaces, and Horizon Blue (`#4A8FBA`) inside `data-bs-theme="dark"` sections.

{% callout 'danger' %}
#### Keep links underlined and readable

Links in body text must stay underlined and meet 4.5:1 contrast. Use these utilities to adjust a link's look, not to hide the cues that make it a link. Most links need none of them.
{% endcallout %}


## Contents

{:toc}


## Link color

`.link-{color}` sets the color of a link and its underline, with hover and focus colors. It's the replacement for putting `.text-{color}` classes on links.

{% example %}
<p><a href="#" class="link-body-emphasis">Body emphasis link</a></p>
<p><a href="#" class="link-default">Default gray link</a></p>
<p><a href="#" class="link-secondary">Secondary (black) link</a></p>
<div class="bg-secondary p-2">
  <a href="#" class="link-primary">Bold Gold link on black</a>
</div>
{% endexample %}

Unlike Bootstrap's, Athena's colored link utilities use each color's `-text-emphasis` value, so they meet 4.5:1 on white and light grays, and switch to lighter values on dark backgrounds (`data-bs-theme="dark"`, `.bg-secondary`, `.bg-dark`).


## Link opacity

`.link-opacity-{10,25,50,75,100}` changes the opacity of the link color. Add `-hover` for a hover state, such as `.link-opacity-75-hover`.

{% example %}
<p><a class="link-opacity-100" href="#">Link opacity 100</a></p>
<p><a class="link-opacity-75" href="#">Link opacity 75</a></p>
<p><a class="link-opacity-75 link-opacity-100-hover" href="#">Link opacity 75, 100 on hover</a></p>
{% endexample %}

Lower opacities reduce contrast, and even `.link-opacity-75` fails 4.5:1 on white with Athena's link color. Use these only for hover effects or decorative links that also appear elsewhere at full strength.


## Underline color

`.link-underline-{color}` changes the underline color separately from the text.

{% example %}
<p><a href="#" class="link-underline-primary">Bold Gold underline</a></p>
<p><a href="#" class="link-underline-secondary">Black underline</a></p>
<p><a href="#" class="link-underline-default">Gray underline</a></p>
{% endexample %}


## Underline opacity

`.link-underline` resets the underline to the link color, and `.link-underline-opacity-{0,10,25,50,75,100}` sets its opacity. Add `-hover` for a hover state. Use `.link-underline-opacity-0` only on links that have another clear cue, like those in a navigation menu.

{% example %}
<p><a class="link-underline link-underline-opacity-25" href="#">Underline opacity 25</a></p>
<p><a class="link-underline link-underline-opacity-50" href="#">Underline opacity 50</a></p>
<p><a class="link-underline link-underline-opacity-25 link-underline-opacity-100-hover" href="#">Underline opacity 25, 100 on hover</a></p>
{% endexample %}


## Underline offset

`.link-offset-{1,2,3}` moves the underline away from the text. Add `-hover` for a hover state.

{% example %}
<p><a href="#">Default link</a></p>
<p><a class="link-offset-1" href="#">Offset 1 link</a></p>
<p><a class="link-offset-2" href="#">Offset 2 link</a></p>
<p><a class="link-offset-3" href="#">Offset 3 link</a></p>
{% endexample %}


## Icon link

`.icon-link` lines up an SVG icon with link text. Give the icon the `.bi` class so it's sized to `1em`, and `aria-hidden="true"` so screen readers skip it. Add `.icon-link-hover` to nudge the icon to the right on hover and focus.

{% example %}
<a class="icon-link icon-link-hover" href="#">
  Apply now
  <svg xmlns="http://www.w3.org/2000/svg" class="bi" viewBox="0 0 16 16" aria-hidden="true">
    <path fill-rule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"/>
  </svg>
</a>
{% endexample %}

`.icon-link` draws its underline at 50% opacity. If the link sits in body text, add `.link-underline-opacity-100` so the underline stays clear. Athena doesn't include an icon set; use your project's icons or inline SVG.


## Focus ring

`.focus-ring` adds a custom focus outline to any element. Athena's default focus indicator is black on light surfaces and Bold Gold on dark ones, so most elements don't need this. `.focus-ring-{color}` changes the ring color.

{% example %}
<a href="#" class="d-inline-flex focus-ring py-1 px-2 text-decoration-none border">Custom focus ring</a>
{% endexample %}

Don't remove focus styles. If you replace one, the new indicator must have 3:1 contrast against the background.
