---
layout: docs
title: Resets
description: Athena includes various cross-browser style resets to provide an elegant, consistent, and simple baseline to build upon.
tags: content
---

Part of Athena's job is to provide an elegant, consistent, and simple baseline to build upon. Athena combines [Bootstrap 5's Reboot](https://getbootstrap.com/docs/5.3/content/reboot/), a collection of element-specific CSS changes in a single file, with a short set of its own opinionated resets.

Reboot builds on [Normalize](https://necolas.github.io/normalize.css/), giving many HTML elements somewhat opinionated styles using only element selectors. Additional styling is done only with classes. For example, Reboot resets some `<table>` styles for a simpler baseline, and Athena then provides `.table`, `.table-bordered`, and more.


## Contents

{:toc}


## Approach

These are the guidelines behind Athena's element resets:

- Update some browser default values to use `rem`s instead of `em`s for scalable component spacing.
- Avoid `margin-top`. Vertical margins can collapse, yielding unexpected results. More importantly though, a single direction of `margin` is a simpler mental model.
- For easier scaling across device sizes, block elements should use `rem`s for `margin`s.
- Keep declarations of `font`-related properties to a minimum, using `inherit` whenever possible.


## Page defaults

The `<html>` and `<body>` elements are updated to provide better page-wide defaults:

- **`box-sizing` is `border-box` on every element**, including `*::before` and `*::after`, so padding and borders never push an element past its declared width.
- **No base `font-size` is set on `<html>`.** The browser default (usually 16px) is assumed, so visitors' own font size settings are respected.
- **Body text is responsive.** Athena sets `<body>` to `.875rem` below the `md` breakpoint and `1rem` from `md` up, through Bootstrap's `--bs-body-font-size` custom property. Athena does not use Bootstrap's responsive font sizing (RFS) for type; sizes are set per element in `rem`s instead.
- **`<body>` sets the global `font-family` (Montserrat), `line-height`, text color, and `background-color`.** Text and background colors come from CSS custom properties, so they switch automatically inside a `data-bs-theme="dark"` section.
- **Links are underlined.** Athena keeps the underline on links at all times, because color alone isn't enough to identify a link. Links use a darker Horizon Blue on light surfaces and Horizon Blue on dark ones.


## Focus and motion

Athena replaces Bootstrap 5's translucent box-shadow focus rings with a solid outline on links, buttons, form controls, and anything with a `tabindex`. The outline appears on `:focus-visible`, so it shows for keyboard users without flashing on mouse clicks.

- **On light surfaces the outline is black.** It's 3px wide with a 2px offset.
- **On dark surfaces the outline is Bold Gold.** This applies inside `data-bs-theme="dark"` and on `.bg-secondary`, `.bg-dark`, `.text-bg-secondary`, and `.text-bg-dark`.

Links and buttons get a short color transition when `$enable-transitions` is true. Athena turns those transitions off for visitors who set `prefers-reduced-motion: reduce` in their operating system. Bootstrap's own components follow the same preference.

Don't remove focus outlines with `outline: 0` or `outline: none`. If a design needs a different focus style, replace the outline with another visible indicator.


## Font stack

Athena self-hosts the brand's web typefaces rather than relying on system fonts. The base font family is Montserrat:

{% highlight 'scss' %}
$font-family-sans-serif: Montserrat, 'Helvetica Neue', Arial, sans-serif;
{% endhighlight %}

This `font-family` is applied to `<body>` and inherited throughout Athena. Headings use Oswald and code uses Roboto Mono; see [typography]({{ '/content/typography' | url }}#typefaces) for details.


## Headings and paragraphs

All heading elements, such as `<h1>`, and `<p>` have their `margin-top` removed. Headings have `margin-bottom: .5rem` and paragraphs `margin-bottom: 1rem` for easy spacing.

Headings are set in Oswald at weight 600. Like the base `<body>` font size, all headings increase in size at the `md` breakpoint.

{% example %}
<h1>h1 heading</h1>
<p>Curabitur blandit tempus porttitor. Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum.</p>

<h2>h2 heading</h2>
<p>Curabitur blandit tempus porttitor. Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum.</p>

<h3>h3 heading</h3>
<p>Curabitur blandit tempus porttitor. Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum.</p>

<h4>h4 heading</h4>
<p>Curabitur blandit tempus porttitor. Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum.</p>

<h5>h5 heading</h5>
<p>Curabitur blandit tempus porttitor. Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum.</p>

<h6>h6 heading</h6>
<p>Curabitur blandit tempus porttitor. Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum.</p>
{% endexample %}


## Lists

All lists—`<ul>`, `<ol>`, and `<dl>`—have their `margin-top` removed and a `margin-bottom: 1rem`. Nested lists have no `margin-bottom`.

{% example %}
<ul>
  <li>Lorem ipsum dolor sit amet</li>
  <li>Consectetur adipiscing elit</li>
  <li>Integer molestie lorem at massa</li>
  <li>Facilisis in pretium nisl aliquet</li>
  <li>Nulla volutpat aliquam velit
    <ul>
      <li>Phasellus iaculis neque</li>
      <li>Purus sodales ultricies</li>
      <li>Vestibulum laoreet porttitor sem</li>
      <li>Ac tristique libero volutpat at</li>
    </ul>
  </li>
  <li>Faucibus porta lacus fringilla vel</li>
  <li>Aenean sit amet erat nunc</li>
  <li>Eget porttitor lorem</li>
</ul>

<ol>
  <li>Lorem ipsum dolor sit amet</li>
  <li>Consectetur adipiscing elit</li>
  <li>Integer molestie lorem at massa</li>
  <li>Facilisis in pretium nisl aliquet</li>
  <li>Nulla volutpat aliquam velit</li>
  <li>Faucibus porta lacus fringilla vel</li>
  <li>Aenean sit amet erat nunc</li>
  <li>Eget porttitor lorem</li>
</ol>
{% endexample %}

For simpler styling, clear hierarchy, and better spacing, description lists have updated `margin`s. `<dd>`s reset `margin-left` to `0` and add `margin-bottom: .5rem`. `<dt>`s are bold.

{% example %}
<dl>
  <dt>Description lists</dt>
  <dd>A description list is perfect for defining terms.</dd>
  <dt>Euismod</dt>
  <dd>Vestibulum id ligula porta felis euismod semper eget lacinia odio sem.</dd>
  <dd>Donec id elit non mi porta gravida at eget metus.</dd>
  <dt>Malesuada porta</dt>
  <dd>Etiam porta sem malesuada magna mollis euismod.</dd>
</dl>
{% endexample %}


## Preformatted text

The `<pre>` element is reset to remove its `margin-top` and use `rem` units for its `margin-bottom`. It's set in Roboto Mono.

{% example %}
<pre>
.example-element {
  margin-bottom: 1rem;
}
</pre>
{% endexample %}


## Tables

Tables are slightly adjusted to style `<caption>`s, collapse borders, and ensure consistent `text-align` throughout. Captions sit below the table by default. Additional changes for borders, padding, and more come with [the `.table` class]({{ '/content/tables' | url }}).

<div class="afd-example">
  <table>
    <caption>
      This is an example table, and this is its caption to describe the contents.
    </caption>
    <thead>
      <tr>
        <th>Table heading</th>
        <th>Table heading</th>
        <th>Table heading</th>
        <th>Table heading</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Table cell</td>
        <td>Table cell</td>
        <td>Table cell</td>
        <td>Table cell</td>
      </tr>
      <tr>
        <td>Table cell</td>
        <td>Table cell</td>
        <td>Table cell</td>
        <td>Table cell</td>
      </tr>
      <tr>
        <td>Table cell</td>
        <td>Table cell</td>
        <td>Table cell</td>
        <td>Table cell</td>
      </tr>
    </tbody>
  </table>
</div>


## Forms

Various form elements have been rebooted for simpler base styles. Here are some of the most notable changes:

- **`<fieldset>`s have no borders, padding, or margin**, so they can be used as wrappers for individual inputs or groups of inputs.
- **`<legend>`s are restyled to display as a heading of sorts.**
- **`<label>`s are set to `display: inline-block`** so `margin` can be applied.
- **`<input>`s, `<select>`s, `<textarea>`s, and `<button>`s inherit the font.** Reboot removes their `margin` and sets `font-family`, `font-size`, and `line-height` to `inherit`.
- **`<textarea>`s only resize vertically**, because horizontal resizing often breaks page layout.
- **`<button>`s and `<input>` button elements get `cursor: pointer`** when they're not disabled.

These changes, and more, are demonstrated below.

<form class="afd-example">
  <fieldset>
    <legend>Example legend</legend>

    <p>
      <label for="input">Example input</label>
      <input type="text" id="input" placeholder="Example input">
    </p>

    <p>
      <label for="select">Example select</label>
      <select id="select">
        <option value="">Choose...</option>
        <optgroup label="Option group 1">
          <option value="">Option 1</option>
          <option value="">Option 2</option>
          <option value="">Option 3</option>
        </optgroup>
        <optgroup label="Option group 2">
          <option value="">Option 4</option>
          <option value="">Option 5</option>
          <option value="">Option 6</option>
        </optgroup>
      </select>
    </p>

    <p>
      <label>
        <input type="checkbox" value="">
        Check this checkbox
      </label>
    </p>

    <p>
      <label>
        <input type="radio" name="optionsRadios" id="optionsRadios1" value="option1" checked>
        Option one is this and that
      </label>
      <label>
        <input type="radio" name="optionsRadios" id="optionsRadios2" value="option2">
        Option two is something else that's also super long to demonstrate the wrapping of these fancy form controls.
      </label>
      <label>
        <input type="radio" name="optionsRadios" id="optionsRadios3" value="option3" disabled>
        Option three is disabled
      </label>
    </p>

    <p>
      <label for="textarea">Example textarea</label>
      <textarea id="textarea" rows="3"></textarea>
    </p>

    <p>
      <label for="time">Example temporal</label>
      <input type="datetime-local" id="time">
    </p>

    <p>
      <label for="output">Example output</label>
      <output name="result" id="output">100</output>
    </p>

    <p>
      <button type="submit">Button submit</button>
      <input type="submit" value="Input submit button">
      <input type="button" value="Input button">
    </p>

    <p>
      <button type="submit" disabled>Button submit</button>
      <input type="submit" value="Input submit button" disabled>
      <input type="button" value="Input button" disabled>
    </p>
  </fieldset>
</form>


## Misc elements

### Address

The `<address>` element's browser default `font-style` is reset from `italic` to `normal`. `line-height` is inherited, and `margin-bottom: 1rem` is added. `<address>`s are for presenting contact information for the nearest ancestor (or an entire body of work). Preserve formatting by ending lines with `<br>`.

<div class="afd-example">
  <address>
    <strong>University of Central Florida</strong><br>
    4000 Central Florida Blvd.<br>
    Orlando, FL 32816<br>
    <abbr title="Phone">P:</abbr> (407) 823-2000
  </address>

  <address>
    <strong>Full Name</strong><br>
    <a href="mailto:first.last@example.com">first.last@example.com</a>
  </address>
</div>

### Blockquote

The default `margin` on blockquotes is `1em 40px`, so we reset that to `0 0 1rem` for something more consistent with other elements.

Athena sets `<cite>` to `font-style: normal`. Browsers italicize it by default.

<div class="afd-example">
  <blockquote class="blockquote">
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.</p>
    <footer class="blockquote-footer">Someone famous in <cite title="Source Title">Source Title</cite></footer>
  </blockquote>
</div>

### Inline elements

The `<abbr>` element with a `title` gets a dotted underline and a help cursor to make it stand out among paragraph text.

<div class="afd-example">
  Nulla <abbr title="attribute">attr</abbr> vitae elit libero, a pharetra augue.
</div>

## HTML `[hidden]` attribute

The [`hidden` attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/hidden) is styled as `display: none` by default. Reboot makes it `[hidden] { display: none !important; }` so its `display` can't be accidentally overridden.

{% highlight 'html' %}
<input type="text" hidden>
{% endhighlight %}

Toggle it from JavaScript with `element.hidden = true` or `false`. To hide an element visually while keeping it in the document flow, use [the `.invisible` class]({{ '/utilities/visibility-property' | url }}) instead.
