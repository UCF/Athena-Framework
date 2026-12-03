---
layout: docs
title: Popovers
description: Documentation and examples for adding popovers, like those found in iOS, to any element on your site.
tags: components
---

Add small overlay content, like those found in iOS, to any element for housing secondary information.


## Contents

{:toc}


## Overview

Things to know when using the popover plugin:

- Popovers are positioned with [Popper](https://popper.js.org/), which is bundled into `framework.min.js`. v1 required a separate Tether script; Tether is no longer used and you don't need to load anything extra.
- Popovers require the [tooltip plugin]({{ '/components/tooltips' | url }}), which is also part of `framework.min.js`.
- Popovers are opt-in for performance reasons, so **you must initialize them yourself**.
- Zero-length `title` and `content` values will never show a popover.
- Specify `container: 'body'` to avoid rendering problems in more complex components (like input groups and button groups).
- Triggering popovers on hidden elements will not work.
- Popovers for `.disabled` or `disabled` elements must be triggered on a wrapper element.
- When triggered from anchors that wrap across multiple lines, popovers will be centered between the anchors' overall width. Use `.text-nowrap` on your `<a>`s to avoid this behavior.
- Popovers must be hidden before their corresponding elements have been removed from the DOM.
- The plugin uses plain JavaScript. There is no jQuery interface in v2.

Athena's popovers have square corners.

Got all that? Great, let's see how they work with some examples.


## Examples

### Enable popovers

One way to initialize all popovers on a page is to select them by their `data-bs-toggle` attribute:

{% highlight 'js' %}
document.querySelectorAll('[data-bs-toggle="popover"]').forEach((el) => new bootstrap.Popover(el));
{% endhighlight %}

### Live demo

{% example %}
<button type="button" class="btn btn-lg btn-primary" data-bs-toggle="popover" data-bs-title="Popover title" data-bs-content="And here's some amazing content. It's very engaging. Right?">Click to toggle popover</button>
{% endexample %}

### Static popover

The popover's markup, shown without the plugin. The plugin sets the `.bs-popover-{top|end|bottom|start}` class and positions the arrow for you; this static demo positions the arrows with inline styles.

<div class="afd-example afd-example-popover-static">
  <div class="popover bs-popover-top" role="tooltip">
    <div class="popover-arrow" style="left: calc(50% - .5rem)"></div>
    <h3 class="popover-header">Popover top</h3>
    <div class="popover-body">
      <p class="mb-0">Sed posuere consectetur est at lobortis. Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum.</p>
    </div>
  </div>

  <div class="popover bs-popover-end" role="tooltip">
    <div class="popover-arrow" style="top: calc(50% - .5rem)"></div>
    <h3 class="popover-header">Popover end</h3>
    <div class="popover-body">
      <p class="mb-0">Sed posuere consectetur est at lobortis. Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum.</p>
    </div>
  </div>

  <div class="popover bs-popover-bottom" role="tooltip">
    <div class="popover-arrow" style="left: calc(50% - .5rem)"></div>
    <h3 class="popover-header">Popover bottom</h3>
    <div class="popover-body">
      <p class="mb-0">Sed posuere consectetur est at lobortis. Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum.</p>
    </div>
  </div>

  <div class="popover bs-popover-start" role="tooltip">
    <div class="popover-arrow" style="top: calc(50% - .5rem)"></div>
    <h3 class="popover-header">Popover start</h3>
    <div class="popover-body">
      <p class="mb-0">Sed posuere consectetur est at lobortis. Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum.</p>
    </div>
  </div>

  <div class="clearfix"></div>
</div>

v1's `.popover-title`, `.popover-content`, and `.popover-{top|right|bottom|left}` are now `.popover-header`, `.popover-body`, and `.bs-popover-{top|end|bottom|start}`.

### Four directions

Four options are available: top, right, bottom, and left.

<div class="afd-example">
  <div class="afd-example-popovers">
    <button type="button" class="btn btn-default" data-bs-container="body" data-bs-toggle="popover" data-bs-placement="top" data-bs-content="Top popover">
      Popover on top
    </button>
    <button type="button" class="btn btn-default" data-bs-container="body" data-bs-toggle="popover" data-bs-placement="right" data-bs-content="Right popover">
      Popover on right
    </button>
    <button type="button" class="btn btn-default" data-bs-container="body" data-bs-toggle="popover" data-bs-placement="bottom" data-bs-content="Bottom popover">
      Popover on bottom
    </button>
    <button type="button" class="btn btn-default" data-bs-container="body" data-bs-toggle="popover" data-bs-placement="left" data-bs-content="Left popover">
      Popover on left
    </button>
  </div>
</div>

{% highlight 'html' %}
<button type="button" class="btn btn-default" data-bs-container="body" data-bs-toggle="popover" data-bs-placement="top" data-bs-content="Top popover">
  Popover on top
</button>
<button type="button" class="btn btn-default" data-bs-container="body" data-bs-toggle="popover" data-bs-placement="right" data-bs-content="Right popover">
  Popover on right
</button>
<button type="button" class="btn btn-default" data-bs-container="body" data-bs-toggle="popover" data-bs-placement="bottom" data-bs-content="Bottom popover">
  Popover on bottom
</button>
<button type="button" class="btn btn-default" data-bs-container="body" data-bs-toggle="popover" data-bs-placement="left" data-bs-content="Left popover">
  Popover on left
</button>
{% endhighlight %}

### Custom `container`

When you have some styles on a parent element that interfere with a popover, you'll want to specify a custom `container` so that the popover's HTML appears within that element instead. This is common in responsive tables, input groups, and the like.

{% highlight 'js' %}
const popover = new bootstrap.Popover('.example-popover', {
  container: 'body'
});
{% endhighlight %}

Another situation where you'll want to set an explicit custom `container` is popovers inside a [modal dialog]({{ '/components/modal' | url }}), to make sure that the popover itself is appended to the modal.

### Dismiss on next click

Use the `focus` trigger to dismiss popovers on the user's next click of a different element.

{% callout 'danger' %}
#### Specific markup required for dismiss-on-next-click

For proper cross-browser and cross-platform behavior, you must use the `<a>` tag, _not_ the `<button>` tag, and you also must include a [`tabindex`](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/tabindex) attribute.
{% endcallout %}

{% example %}
<a tabindex="0" class="btn btn-lg btn-primary" role="button" data-bs-toggle="popover" data-bs-trigger="focus" data-bs-title="Dismissible popover" data-bs-content="And here's some amazing content. It's very engaging. Right?">Dismissible popover</a>
{% endexample %}

{% highlight 'js' %}
const popover = new bootstrap.Popover('.popover-dismiss', {
  trigger: 'focus'
});
{% endhighlight %}

### Disabled elements

Elements with the `disabled` attribute aren't interactive, meaning users cannot hover or click them to trigger a popover (or tooltip). As a workaround, trigger the popover from a wrapper `<div>` or `<span>`, ideally made keyboard-focusable using `tabindex="0"`.

For disabled popover triggers, you may also prefer `data-bs-trigger="hover focus"` so that the popover appears as immediate visual feedback to your users, as they may not expect to _click_ on a disabled element.

{% example %}
<span class="d-inline-block" tabindex="0" data-bs-toggle="popover" data-bs-trigger="hover focus" data-bs-content="Disabled popover">
  <button class="btn btn-primary" type="button" disabled>Disabled button</button>
</span>
{% endexample %}


## Usage

Enable popovers via JavaScript:

{% highlight 'js' %}
const exampleEl = document.getElementById('example');
const popover = new bootstrap.Popover(exampleEl, options);
{% endhighlight %}

{% callout 'warning' %}
#### Making popovers work for keyboard and assistive technology users

To allow keyboard users to activate your popovers, you should only add them to HTML elements that are traditionally keyboard-focusable and interactive (such as links or form controls). While the plugin makes the trigger reference its popover with `aria-describedby`, the content of a popover is not announced as part of the trigger's accessible name. Avoid putting interactive content, such as form controls or links, inside a popover; if you need it, consider a [modal]({{ '/components/modal' | url }}) or [offcanvas]({{ '/components/offcanvas' | url }}) instead.
{% endcallout %}

### Options

Options can be passed via data attributes or JavaScript. For data attributes, append the option name to `data-bs-`, as in `data-bs-animation="false"`. Use kebab case for multi-word option names, such as `data-bs-custom-class="beautifier"` for `customClass`.

Popovers accept all of the [tooltip options]({{ '/components/tooltips' | url }}#options), plus `content`. The defaults that differ from tooltips are listed here.

<table class="table table-bordered table-striped">
  <thead>
    <tr>
      <th style="width: 100px;">Name</th>
      <th style="width: 100px;">Type</th>
      <th style="width: 50px;">Default</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>content</code></td>
      <td>string, element, function</td>
      <td><code>''</code></td>
      <td>The popover's text content. If a function is given, it will be called with its <code>this</code> reference set to the element that the popover is attached to.</td>
    </tr>
    <tr>
      <td><code>offset</code></td>
      <td>number, string, function</td>
      <td><code>[0, 8]</code></td>
      <td>Offset of the popover relative to its target. You can pass a string in data attributes with comma-separated values like: <code>data-bs-offset="10,20"</code>.</td>
    </tr>
    <tr>
      <td><code>placement</code></td>
      <td>string, function</td>
      <td><code>'right'</code></td>
      <td>How to position the popover: auto, top, bottom, left, right. When <code>auto</code> is specified, it will dynamically reorient the popover.</td>
    </tr>
    <tr>
      <td><code>template</code></td>
      <td>string</td>
      <td><code>'&lt;div class="popover" role="tooltip"&gt;&lt;div class="popover-arrow"&gt;&lt;/div&gt;&lt;h3 class="popover-header"&gt;&lt;/h3&gt;&lt;div class="popover-body"&gt;&lt;/div&gt;&lt;/div&gt;'</code></td>
      <td>Base HTML to use when creating the popover. The popover's <code>title</code> will be injected into the <code>.popover-header</code>, and its <code>content</code> into the <code>.popover-body</code>. <code>.popover-arrow</code> will become the popover's arrow. The outermost wrapper element should have the <code>.popover</code> class and <code>role="tooltip"</code>.</td>
    </tr>
    <tr>
      <td><code>trigger</code></td>
      <td>string</td>
      <td><code>'click'</code></td>
      <td>How the popover is triggered: click, hover, focus, manual. You may pass multiple triggers; separate them with a space. <code>manual</code> cannot be combined with any other trigger.</td>
    </tr>
  </tbody>
</table>

v1's Tether-based `constraints` option and string `offset` format are gone.

### Methods

All API methods are asynchronous and start a transition. They return to the caller as soon as the transition is started, but before it ends.

<table class="table table-bordered table-striped">
  <thead>
    <tr>
      <th>Method</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>disable</code></td>
      <td>Removes the ability for an element's popover to be shown. The popover will only be able to be shown if it is re-enabled.</td>
    </tr>
    <tr>
      <td><code>dispose</code></td>
      <td>Hides and destroys an element's popover (removes stored data on the DOM element). Popovers that use delegation (which are created using the <code>selector</code> option) cannot be individually destroyed on descendant trigger elements.</td>
    </tr>
    <tr>
      <td><code>enable</code></td>
      <td>Gives an element's popover the ability to be shown. Popovers are enabled by default.</td>
    </tr>
    <tr>
      <td><code>getInstance</code></td>
      <td>Static method which allows you to get the popover instance associated with a DOM element.</td>
    </tr>
    <tr>
      <td><code>getOrCreateInstance</code></td>
      <td>Static method which allows you to get the popover instance associated with a DOM element, or create a new one in case it wasn't initialized.</td>
    </tr>
    <tr>
      <td><code>hide</code></td>
      <td>Hides an element's popover. <strong>Returns to the caller before the popover has actually been hidden</strong> (before the <code>hidden.bs.popover</code> event occurs). This is considered a "manual" triggering of the popover.</td>
    </tr>
    <tr>
      <td><code>setContent</code></td>
      <td>Gives a way to change the popover's content after its initialization.</td>
    </tr>
    <tr>
      <td><code>show</code></td>
      <td>Reveals an element's popover. <strong>Returns to the caller before the popover has actually been shown</strong> (before the <code>shown.bs.popover</code> event occurs). This is considered a "manual" triggering of the popover. Popovers whose title and content are both zero-length are never displayed.</td>
    </tr>
    <tr>
      <td><code>toggle</code></td>
      <td>Toggles an element's popover. <strong>Returns to the caller before the popover has actually been shown or hidden</strong> (before the <code>shown.bs.popover</code> or <code>hidden.bs.popover</code> event occurs). This is considered a "manual" triggering of the popover.</td>
    </tr>
    <tr>
      <td><code>toggleEnabled</code></td>
      <td>Toggles the ability for an element's popover to be shown or hidden.</td>
    </tr>
    <tr>
      <td><code>update</code></td>
      <td>Updates the position of an element's popover.</td>
    </tr>
  </tbody>
</table>

{% highlight 'js' %}
// getOrCreateInstance example
const popover = bootstrap.Popover.getOrCreateInstance('#example');

// setContent example
popover.setContent({
  '.popover-header': 'another title',
  '.popover-body': 'another content'
});
{% endhighlight %}

### Events

<table class="table table-bordered table-striped">
  <thead>
    <tr>
      <th style="width: 150px;">Event type</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>hide.bs.popover</code></td>
      <td>This event is fired immediately when the <code>hide</code> instance method has been called.</td>
    </tr>
    <tr>
      <td><code>hidden.bs.popover</code></td>
      <td>This event is fired when the popover has finished being hidden from the user (will wait for CSS transitions to complete).</td>
    </tr>
    <tr>
      <td><code>inserted.bs.popover</code></td>
      <td>This event is fired after the <code>show.bs.popover</code> event when the popover template has been added to the DOM.</td>
    </tr>
    <tr>
      <td><code>show.bs.popover</code></td>
      <td>This event fires immediately when the <code>show</code> instance method is called.</td>
    </tr>
    <tr>
      <td><code>shown.bs.popover</code></td>
      <td>This event is fired when the popover has been made visible to the user (will wait for CSS transitions to complete).</td>
    </tr>
  </tbody>
</table>

{% highlight 'js' %}
const myPopoverTrigger = document.getElementById('myPopover');

myPopoverTrigger.addEventListener('hidden.bs.popover', () => {
  // do something...
});
{% endhighlight %}
