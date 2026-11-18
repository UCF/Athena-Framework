---
layout: docs
title: Typography
description: Documentation and examples for Athena typography, including the UCF brand typefaces, global settings, headings, body text, lists, and more.
tags: content
---

Athena includes typography for headings, body text, lists, and more, set in the 2026 UCF brand typefaces. When more control is needed, see the [text utilities]({{ '/utilities/typography' | url }}).


## Contents

{:toc}


## Typefaces

Athena uses the three web typefaces from the 2026 UCF brand:

- **Oswald** is the heading and display face. Every heading, `.h1`–`.h6` class, and `.display-*` class uses it by default. Apply it elsewhere with `.font-condensed`.
- **Montserrat** is the body and interface face. It's set on `<body>` and inherited everywhere else. Apply it explicitly with `.font-sans-serif`.
- **Roboto Mono** is for code, data, specifications, and figure captions. `<code>`, `<pre>`, `<kbd>`, `<samp>`, and every `<figcaption>` use it. Apply it elsewhere with `.font-monospace`.

All three are licensed under the SIL Open Font License, which permits self-hosting. Athena ships them as WOFF2 files in `dist/fonts`, so pages don't call a third-party font service. Each is a variable font split into Latin and Latin Extended subsets; browsers download a subset only when the page uses characters from it.

The brand's print typefaces, Gotham and URW DIN Condensed, are licensed through Adobe Fonts and must not be self-hosted. Athena does not ship them.

v1's serif and slab-serif faces, and the `.font-serif` and `.font-slab-serif` classes, are retired. See the [migration guide]({{ '/migration' | url }}).

{% example %}
<p class="h3">Oswald for headings</p>
<p>Montserrat for body text and interface elements.</p>
<p class="font-monospace">Roboto Mono for data: 4000 Central Florida Blvd.</p>
{% endexample %}


## Global settings

Athena sets basic global display, typography, and link styles. Specifically, it:

- **Uses Montserrat as the body font.** See [Resets]({{ '/content/resets' | url }}#font-stack) for the full font stack.
- **Assumes the browser default root `font-size`** (typically 16px), so visitors can change it in their browser settings.
- **Sets body text to `.875rem` below the `md` breakpoint and `1rem` from `md` up**, through Bootstrap's `--bs-body-font-size` custom property, with a `line-height` of 1.5.
- **Underlines links at all times.** v1 underlined links only on hover. Links use a darker Horizon Blue (`#376D91`) on light surfaces and Horizon Blue (`#4A8FBA`) on dark ones.
- **Sets a white `background-color` on `<body>`**, which switches to black inside a `data-bs-theme="dark"` section.

These styles are in Bootstrap's `_reboot.scss` and Athena's `_type.scss` and `_root.scss`.


## Headings

All HTML headings, `<h1>` through `<h6>`, are available. Headings are Oswald at weight 600 with a tight `line-height` of 1.1. Athena sizes them up at the `md` breakpoint instead of using Bootstrap 5's fluid heading sizes.

<div class="afd-example afd-example-type">
  <table class="table">
    <thead>
      <tr>
        <th scope="col">Heading</th>
        <th scope="col">Below md</th>
        <th scope="col">md and up</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><h1>h1. Athena heading</h1></td>
        <td class="type-info">2rem (32px)</td>
        <td class="type-info">2.5rem (40px)</td>
      </tr>
      <tr>
        <td><h2>h2. Athena heading</h2></td>
        <td class="type-info">1.7rem (27.2px)</td>
        <td class="type-info">2rem (32px)</td>
      </tr>
      <tr>
        <td><h3>h3. Athena heading</h3></td>
        <td class="type-info">1.45rem (23.2px)</td>
        <td class="type-info">1.75rem (28px)</td>
      </tr>
      <tr>
        <td><h4>h4. Athena heading</h4></td>
        <td class="type-info">1.2rem (19.2px)</td>
        <td class="type-info">1.5rem (24px)</td>
      </tr>
      <tr>
        <td><h5>h5. Athena heading</h5></td>
        <td class="type-info">1rem (16px)</td>
        <td class="type-info">1.25rem (20px)</td>
      </tr>
      <tr>
        <td><h6>h6. Athena heading</h6></td>
        <td class="type-info">.75rem (12px)</td>
        <td class="type-info">1rem (16px)</td>
      </tr>
    </tbody>
  </table>
</div>

{% highlight 'html' %}
<h1>h1. Athena heading</h1>
<h2>h2. Athena heading</h2>
<h3>h3. Athena heading</h3>
<h4>h4. Athena heading</h4>
<h5>h5. Athena heading</h5>
<h6>h6. Athena heading</h6>
{% endhighlight %}

`.h1` through `.h6` classes are also available, for when you want the styling of a heading but can't use the associated HTML element.

{% example %}
<p class="h1">h1. Athena heading</p>
<p class="h2">h2. Athena heading</p>
<p class="h3">h3. Athena heading</p>
<p class="h4">h4. Athena heading</p>
<p class="h5">h5. Athena heading</p>
<p class="h6">h6. Athena heading</p>
{% endexample %}

### Customizing headings

Use the utility classes to add smaller secondary text to a heading.

{% example %}
<h3>
  Fancy display heading
  <small class="text-body-secondary">With faded secondary text</small>
</h3>
{% endexample %}

### Montserrat headings

For the occasional heading that needs to be set in the body face, add `.font-sans-serif`. Montserrat sets larger than Oswald at the same size, so Athena scales these headings to 90% to keep the hierarchy balanced.

{% example %}
<h2 class="font-sans-serif">Heading 2</h2>
<h3 class="font-sans-serif">Heading 3</h3>
<h4 class="font-sans-serif">Heading 4</h4>
{% endexample %}

### Display headings

When a heading needs to stand out more than a standard heading, use a **display heading**. Display headings are Oswald at weight 600.

`.display-1` through `.display-4` use fluid sizes (`vw` units) below the `sm` breakpoint so they fit narrow screens while staying as large as possible, then fixed sizes at `sm` and `md`. `.display-5` and `.display-6` use fixed sizes at every breakpoint.

<div class="afd-example afd-example-type">
  <table class="table">
    <tbody>
      <tr>
        <td><span class="display-1">Display 1</span></td>
      </tr>
      <tr>
        <td><span class="display-2">Display 2</span></td>
      </tr>
      <tr>
        <td><span class="display-3">Display 3</span></td>
      </tr>
      <tr>
        <td><span class="display-4">Display 4</span></td>
      </tr>
      <tr>
        <td><span class="display-5">Display 5</span></td>
      </tr>
      <tr>
        <td><span class="display-6">Display 6</span></td>
      </tr>
    </tbody>
  </table>
</div>

{% highlight 'html' %}
<h1 class="display-1">Display 1</h1>
<h1 class="display-2">Display 2</h1>
<h1 class="display-3">Display 3</h1>
<h1 class="display-4">Display 4</h1>
<h1 class="display-5">Display 5</h1>
<h1 class="display-6">Display 6</h1>
{% endhighlight %}

| Class | Below sm | sm | md and up |
| --- | --- | --- | --- |
| `.display-1` | 14vw | 5rem | 6rem |
| `.display-2` | 12vw | 4.5rem | 5.5rem |
| `.display-3` | 9.5vw | 3.5rem | 4.5rem |
| `.display-4` | 7vw | 2.5rem | 3.5rem |
| `.display-5` | 6vw | 2.25rem | 3rem |
| `.display-6` | 5vw | 2rem | 2.5rem |

{% callout 'info' %}
#### Carried forward past Bootstrap 6

Bootstrap 6 removes `.display-*` and `.lead`. Athena defines its own sizes for both rather than relying on Bootstrap's, so these classes will keep working when Athena moves to Bootstrap 6.
{% endcallout %}

### Underline headings

`.heading-underline` adds a short gold rule beneath a heading. `.heading-underline-inverse` uses a white rule, for use on gold backgrounds.

These classes are opinionated: they set the heading face, uppercase text, and block-level display. They're Athena's own and not part of Bootstrap.

{% example %}
<h2 class="heading-underline">Heading 2</h2>
<div class="bg-primary mt-4 p-3">
  <h2 class="heading-underline-inverse mb-0">Heading 2</h2>
</div>
<div class="bg-body mt-4 p-3" data-bs-theme="dark">
  <h2 class="heading-underline mb-0">Heading 2</h2>
</div>
{% endexample %}


## Lead

Make a paragraph stand out by adding `.lead`. Lead text is `1rem` below the `md` breakpoint and `1.4rem` from `md` up.

{% example %}
<p class="lead">
  Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Duis mollis, est non commodo luctus.
</p>
{% endexample %}

Keep `.lead` in Montserrat. Oswald is a display face and isn't suited to paragraph-length text, so don't combine `.lead` with `.font-condensed`.


## Inline text elements

Styling for common inline HTML elements.

{% example %}
<p>You can use the mark tag to <mark>highlight</mark> text.</p>
<p><del>This line of text is meant to be treated as deleted text.</del></p>
<p><s>This line of text is meant to be treated as no longer accurate.</s></p>
<p><ins>This line of text is meant to be treated as an addition to the document.</ins></p>
<p><small>This line of text is meant to be treated as fine print.</small></p>
<p><strong>This line rendered as bold text.</strong></p>
<p><em>This line rendered as italicized text.</em></p>
{% endexample %}

`.mark` and `.small` apply the same styles as `<mark>` and `<small>` without the semantic meaning of the tags.


## Text utilities

Change text alignment, transform, style, weight, line height, letter spacing, and color with the [text utilities]({{ '/utilities/typography' | url }}#text-alignment).


## Abbreviations

The `<abbr>` element shows the expanded form of an abbreviation or acronym on hover. Abbreviations with a `title` have a dotted underline and a help cursor.

Add `.initialism` to an abbreviation for a slightly smaller, uppercase font size.

{% example %}
<p><abbr title="attribute">attr</abbr></p>
<p><abbr title="HyperText Markup Language" class="initialism">HTML</abbr></p>
{% endexample %}


## Blockquotes

For quoting blocks of content from another source within your document, wrap `<blockquote class="blockquote">` around the quote. Blockquote text follows the `.lead` sizes: `1rem` below `md` and `1.4rem` from `md` up.

{% example %}
<blockquote class="blockquote">
  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.</p>
</blockquote>
{% endexample %}

### Naming a source

Add a `<footer class="blockquote-footer">` inside the blockquote to identify the source, and wrap the name of the source work in `<cite>`. Athena sets `<cite>` upright rather than italic and drops Bootstrap's leading em dash.

Bootstrap 5's documentation puts the attribution in a `<figcaption>` outside the blockquote instead. Athena's footer sizing and the `.blockquote-quotation-inverse` footer color are written for the footer-inside pattern shown here.

{% example %}
<blockquote class="blockquote">
  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.</p>
  <footer class="blockquote-footer">Someone famous in <cite title="Source Title">Source Title</cite></footer>
</blockquote>
{% endexample %}

### Alignment

Use [text alignment utilities]({{ '/utilities/typography' | url }}#text-alignment) to change the alignment of a blockquote. `.text-center` and `.text-end` replace v1's `.blockquote-reverse`.

{% example %}
<blockquote class="blockquote text-center">
  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.</p>
  <footer class="blockquote-footer">Someone famous in <cite title="Source Title">Source Title</cite></footer>
</blockquote>
{% endexample %}

{% example %}
<blockquote class="blockquote text-end">
  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.</p>
  <footer class="blockquote-footer">Someone famous in <cite title="Source Title">Source Title</cite></footer>
</blockquote>
{% endexample %}

### Stylized quotation blockquotes

`.blockquote-quotation` adds a large gold quotation mark, set in Oswald, to the left of a blockquote. `.blockquote-quotation-inverse` uses a white mark and a darker footer, for use on gold backgrounds. Both are Athena's own classes.

{% example %}
<blockquote class="blockquote blockquote-quotation">
  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.</p>
  <footer class="blockquote-footer">Someone famous in <cite title="Source Title">Source Title</cite></footer>
</blockquote>

<div class="bg-primary mt-4 p-3">
  <blockquote class="blockquote blockquote-quotation-inverse">
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.</p>
    <footer class="blockquote-footer">Someone famous in <cite title="Source Title">Source Title</cite></footer>
  </blockquote>
</div>
{% endexample %}


## Lists

### Unstyled

Remove the default `list-style` and left margin on list items. **This only applies to immediate children list items**, so add the class to any nested lists as well.

{% example %}
<ul class="list-unstyled">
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
{% endexample %}

Some browsers stop announcing a list as a list to screen readers once its bullets are removed. If the list semantics matter, add `role="list"` to the `<ul>` or `<ol>`.

### Inline

Remove a list's bullets and apply some light `margin` with `.list-inline` and `.list-inline-item`.

{% example %}
<ul class="list-inline">
  <li class="list-inline-item">Lorem ipsum</li>
  <li class="list-inline-item">Phasellus iaculis</li>
  <li class="list-inline-item">Nulla volutpat</li>
</ul>
{% endexample %}

### Description list alignment

Align terms and descriptions horizontally with the grid's predefined classes (or semantic mixins). For longer terms, add `.text-truncate` to truncate the text with an ellipsis.

{% example %}
<dl class="row">
  <dt class="col-sm-3">Description lists</dt>
  <dd class="col-sm-9">A description list is perfect for defining terms.</dd>

  <dt class="col-sm-3">Euismod</dt>
  <dd class="col-sm-9">
    <p>Vestibulum id ligula porta felis euismod semper eget lacinia odio sem nec elit.</p>
    <p>Donec id elit non mi porta gravida at eget metus.</p>
  </dd>

  <dt class="col-sm-3">Malesuada porta</dt>
  <dd class="col-sm-9">Etiam porta sem malesuada magna mollis euismod.</dd>

  <dt class="col-sm-3 text-truncate">Truncated term is truncated</dt>
  <dd class="col-sm-9">Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.</dd>

  <dt class="col-sm-3">Nesting</dt>
  <dd class="col-sm-9">
    <dl class="row">
      <dt class="col-sm-4">Nested definition list</dt>
      <dd class="col-sm-8">Aenean posuere, tortor sed cursus feugiat, nunc augue blandit nunc.</dd>
    </dl>
  </dd>
</dl>
{% endexample %}


## Responsive font sizes

Bootstrap 5 can scale font sizes with the viewport through its responsive font sizing (RFS) engine. Athena doesn't use RFS for type. Heading, display, lead, blockquote, and body sizes are set per element in `rem`s at specific breakpoints, which keeps sizes predictable and respects visitors' browser font size settings.
