---
layout: docs
title: Tooltips
description: Documentation and examples for adding tooltips with CSS and JavaScript, using CSS3 for animations and data-bs-attributes for local title storage.
tags: components
---

## Contents

{:toc}


## Overview

Things to know when using the tooltip plugin:

- Tooltips are positioned with [Popper](https://popper.js.org/), which is bundled into `framework.min.js`. v1 required a separate Tether script; Tether is no longer used and you don't need to load anything extra.
- Tooltips are opt-in for performance reasons, so **you must initialize them yourself**.
- Tooltips with zero-length titles are never displayed.
- Specify `container: 'body'` to avoid rendering problems in more complex components (like input groups and button groups).
- Triggering tooltips on hidden elements will not work.
- Tooltips for `.disabled` or `disabled` elements must be triggered on a wrapper element.
- When triggered from hyperlinks that span multiple lines, tooltips will be centered. Use `white-space: nowrap;` on your `<a>`s to avoid this behavior.
- Tooltips must be hidden before their corresponding elements have been removed from the DOM.
- The plugin uses plain JavaScript. There is no jQuery interface in v2.

Athena's tooltips are black at 90% opacity with square corners, and their text grows slightly from the `sm` breakpoint up.

Got all that? Great, let's see how they work with some examples.


## Examples

### Enable tooltips

One way to initialize all tooltips on a page is to select them by their `data-bs-toggle` attribute:

{% highlight 'js' %}
document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el) => new bootstrap.Tooltip(el));
{% endhighlight %}

### Tooltips on links

Hover over the links below to see tooltips:

<div class="afd-example tooltip-demo">
  <p class="mb-0">Placeholder text to demonstrate some <a href="#" data-bs-toggle="tooltip" data-bs-title="Default tooltip">inline links</a> with tooltips. This is now just filler, no killer. Content placed here just to mimic the presence of <a href="#" data-bs-toggle="tooltip" data-bs-title="Another tooltip">real text</a>. And all that just to give you an idea of how tooltips would look when used in real-world situations. So hopefully you've now seen how <a href="#" data-bs-toggle="tooltip" data-bs-title="Another one here too">these tooltips on links</a> can work in practice, once you use them on <a href="#" data-bs-toggle="tooltip" data-bs-title="The last tip!">your own</a> site or project.</p>
</div>

{% highlight 'html' %}
<a href="#" data-bs-toggle="tooltip" data-bs-title="Default tooltip">inline links</a>
{% endhighlight %}

Use `data-bs-title` rather than `title`. Either works, but `data-bs-title` keeps the browser from showing its own native tooltip alongside the plugin's.

### Directions

Hover over the buttons below to see the four tooltip directions: top, right, bottom, and left.

<div class="afd-example tooltip-demo">
  <div class="afd-example-tooltips">
    <button type="button" class="btn btn-default" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-title="Tooltip on top">Tooltip on top</button>
    <button type="button" class="btn btn-default" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="Tooltip on right">Tooltip on right</button>
    <button type="button" class="btn btn-default" data-bs-toggle="tooltip" data-bs-placement="bottom" data-bs-title="Tooltip on bottom">Tooltip on bottom</button>
    <button type="button" class="btn btn-default" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Tooltip on left">Tooltip on left</button>
    <button type="button" class="btn btn-default" data-bs-toggle="tooltip" data-bs-html="true" data-bs-title="<em>Tooltip</em> <u>with</u> <b>HTML</b>">Tooltip with HTML</button>
  </div>
</div>

{% highlight 'html' %}
<button type="button" class="btn btn-default" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-title="Tooltip on top">
  Tooltip on top
</button>
<button type="button" class="btn btn-default" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="Tooltip on right">
  Tooltip on right
</button>
<button type="button" class="btn btn-default" data-bs-toggle="tooltip" data-bs-placement="bottom" data-bs-title="Tooltip on bottom">
  Tooltip on bottom
</button>
<button type="button" class="btn btn-default" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Tooltip on left">
  Tooltip on left
</button>
{% endhighlight %}

And with custom HTML added:

{% highlight 'html' %}
<button type="button" class="btn btn-default" data-bs-toggle="tooltip" data-bs-html="true" data-bs-title="<em>Tooltip</em> <u>with</u> <b>HTML</b>">
  Tooltip with HTML
</button>
{% endhighlight %}

### Disabled elements

Elements with the `disabled` attribute aren't interactive, meaning users cannot focus, hover, or click them to trigger a tooltip. As a workaround, trigger the tooltip from a wrapper `<div>` or `<span>`, ideally made keyboard-focusable using `tabindex="0"`.

<div class="afd-example tooltip-demo">
  <span class="d-inline-block" tabindex="0" data-bs-toggle="tooltip" data-bs-title="Disabled tooltip">
    <button class="btn btn-primary" type="button" disabled>Disabled button</button>
  </span>
</div>

{% highlight 'html' %}
<span class="d-inline-block" tabindex="0" data-bs-toggle="tooltip" data-bs-title="Disabled tooltip">
  <button class="btn btn-primary" type="button" disabled>Disabled button</button>
</span>
{% endhighlight %}


## Usage

The tooltip plugin generates content and markup on demand, and by default places tooltips after their trigger element. Trigger the tooltip via JavaScript:

{% highlight 'js' %}
const exampleEl = document.getElementById('example');
const tooltip = new bootstrap.Tooltip(exampleEl, options);
{% endhighlight %}

{% callout 'warning' %}
#### Overflow `auto` and `scroll`

Tooltip position attempts to automatically change when a **parent container** has `overflow: auto` or `overflow: scroll`, but still keeps the original placement's positioning. Set the `boundary` option to anything other than its default value, `'clippingParents'`, such as `document.body`, to resolve the issue.
{% endcallout %}

### Markup

The required markup for a tooltip is only a `data-bs-toggle` attribute and a `data-bs-title` (or `title`) on the HTML element you wish to have a tooltip. The generated markup of a tooltip is simple, though it does require a position (by default, set to `top` by the plugin).

{% callout 'warning' %}
#### Making tooltips work for keyboard and assistive technology users

You should only add tooltips to HTML elements that are traditionally keyboard-focusable and interactive (such as links or form controls). Although arbitrary HTML elements (such as `<span>`s) can be made focusable by adding the `tabindex="0"` attribute, this will add potentially annoying and confusing tab stops on non-interactive elements for keyboard users, and most assistive technologies currently do not announce the tooltip in this situation. Additionally, do not rely solely on `hover` as the trigger for your tooltip, as this will make your tooltips impossible to trigger for keyboard users.
{% endcallout %}

{% highlight 'html' %}
<!-- HTML to write -->
<a href="#" data-bs-toggle="tooltip" data-bs-title="Some tooltip text!">Hover over me</a>

<!-- Generated tooltip markup -->
<div class="tooltip bs-tooltip-auto" role="tooltip">
  <div class="tooltip-arrow"></div>
  <div class="tooltip-inner">
    Some tooltip text!
  </div>
</div>
{% endhighlight %}

v1's `.tooltip-top` style placement classes are replaced by `.bs-tooltip-{top|end|bottom|start}`, which the plugin sets for you.

### Options

Options can be passed via data attributes or JavaScript. For data attributes, append the option name to `data-bs-`, as in `data-bs-animation="false"`. Use kebab case for multi-word option names, such as `data-bs-custom-class="beautifier"` for `customClass`.

{% callout 'warning' %}
#### Sanitizer

Options such as `title` with `html: true` are run through a built-in sanitizer that strips unsafe tags and attributes. Leave `sanitize` turned on unless you fully control the content.
{% endcallout %}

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
      <td><code>animation</code></td>
      <td>boolean</td>
      <td><code>true</code></td>
      <td>Apply a CSS fade transition to the tooltip.</td>
    </tr>
    <tr>
      <td><code>boundary</code></td>
      <td>string, element</td>
      <td><code>'clippingParents'</code></td>
      <td>Overflow constraint boundary of the tooltip (applies only to Popper's preventOverflow modifier).</td>
    </tr>
    <tr>
      <td><code>container</code></td>
      <td>string, element, false</td>
      <td><code>false</code></td>
      <td>Appends the tooltip to a specific element. Example: <code>container: 'body'</code>. This option is particularly useful in that it allows you to position the tooltip in the flow of the document near the triggering element, which prevents the tooltip from floating away from the triggering element during a window resize.</td>
    </tr>
    <tr>
      <td><code>customClass</code></td>
      <td>string, function</td>
      <td><code>''</code></td>
      <td>Add classes to the tooltip when it is shown. Separate multiple classes with spaces.</td>
    </tr>
    <tr>
      <td><code>delay</code></td>
      <td>number, object</td>
      <td><code>0</code></td>
      <td>Delay showing and hiding the tooltip (ms); does not apply to the manual trigger type. If a number is supplied, the delay is applied to both hide and show. Object structure is: <code>delay: { "show": 500, "hide": 100 }</code>.</td>
    </tr>
    <tr>
      <td><code>fallbackPlacements</code></td>
      <td>array</td>
      <td><code>['top', 'right', 'bottom', 'left']</code></td>
      <td>Define fallback placements by providing a list of placements in array (in order of preference).</td>
    </tr>
    <tr>
      <td><code>html</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
      <td>Allow HTML in the tooltip. If true, HTML tags in the tooltip's <code>title</code> will be rendered. If false, <code>innerText</code> is used to insert content into the DOM. Use text if you're worried about XSS attacks.</td>
    </tr>
    <tr>
      <td><code>offset</code></td>
      <td>array, string, function</td>
      <td><code>[0, 6]</code></td>
      <td>Offset of the tooltip relative to its target. You can pass a string in data attributes with comma-separated values like: <code>data-bs-offset="10,20"</code>.</td>
    </tr>
    <tr>
      <td><code>placement</code></td>
      <td>string, function</td>
      <td><code>'top'</code></td>
      <td>How to position the tooltip: auto, top, bottom, left, right. When <code>auto</code> is specified, it will dynamically reorient the tooltip.</td>
    </tr>
    <tr>
      <td><code>popperConfig</code></td>
      <td>null, object, function</td>
      <td><code>null</code></td>
      <td>To change Bootstrap's default Popper config, see <a href="https://popper.js.org/docs/v2/constructors/#options">Popper's configuration</a>.</td>
    </tr>
    <tr>
      <td><code>sanitize</code></td>
      <td>boolean</td>
      <td><code>true</code></td>
      <td>Enable content sanitization.</td>
    </tr>
    <tr>
      <td><code>selector</code></td>
      <td>string, false</td>
      <td><code>false</code></td>
      <td>If a selector is provided, tooltip objects will be delegated to the specified targets. In practice, this is used to also apply tooltips to dynamically added DOM elements.</td>
    </tr>
    <tr>
      <td><code>template</code></td>
      <td>string</td>
      <td><code>'&lt;div class="tooltip" role="tooltip"&gt;&lt;div class="tooltip-arrow"&gt;&lt;/div&gt;&lt;div class="tooltip-inner"&gt;&lt;/div&gt;&lt;/div&gt;'</code></td>
      <td>Base HTML to use when creating the tooltip. The tooltip's <code>title</code> will be injected into the <code>.tooltip-inner</code>. <code>.tooltip-arrow</code> will become the tooltip's arrow. The outermost wrapper element should have the <code>.tooltip</code> class and <code>role="tooltip"</code>.</td>
    </tr>
    <tr>
      <td><code>title</code></td>
      <td>string, element, function</td>
      <td><code>''</code></td>
      <td>The tooltip title. If a function is given, it will be called with its <code>this</code> reference set to the element that the tooltip is attached to.</td>
    </tr>
    <tr>
      <td><code>trigger</code></td>
      <td>string</td>
      <td><code>'hover focus'</code></td>
      <td>How the tooltip is triggered: click, hover, focus, manual. You may pass multiple triggers; separate them with a space. <code>'manual'</code> indicates that the tooltip will be triggered programmatically via the <code>.show()</code>, <code>.hide()</code> and <code>.toggle()</code> methods; this value cannot be combined with any other trigger.</td>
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
      <td>Removes the ability for an element's tooltip to be shown. The tooltip will only be able to be shown if it is re-enabled.</td>
    </tr>
    <tr>
      <td><code>dispose</code></td>
      <td>Hides and destroys an element's tooltip (removes stored data on the DOM element). Tooltips that use delegation (which are created using the <code>selector</code> option) cannot be individually destroyed on descendant trigger elements.</td>
    </tr>
    <tr>
      <td><code>enable</code></td>
      <td>Gives an element's tooltip the ability to be shown. Tooltips are enabled by default.</td>
    </tr>
    <tr>
      <td><code>getInstance</code></td>
      <td>Static method which allows you to get the tooltip instance associated with a DOM element.</td>
    </tr>
    <tr>
      <td><code>getOrCreateInstance</code></td>
      <td>Static method which allows you to get the tooltip instance associated with a DOM element, or create a new one in case it wasn't initialized.</td>
    </tr>
    <tr>
      <td><code>hide</code></td>
      <td>Hides an element's tooltip. <strong>Returns to the caller before the tooltip has actually been hidden</strong> (before the <code>hidden.bs.tooltip</code> event occurs). This is considered a "manual" triggering of the tooltip.</td>
    </tr>
    <tr>
      <td><code>setContent</code></td>
      <td>Gives a way to change the tooltip's content after its initialization.</td>
    </tr>
    <tr>
      <td><code>show</code></td>
      <td>Reveals an element's tooltip. <strong>Returns to the caller before the tooltip has actually been shown</strong> (before the <code>shown.bs.tooltip</code> event occurs). This is considered a "manual" triggering of the tooltip. Tooltips with zero-length titles are never displayed.</td>
    </tr>
    <tr>
      <td><code>toggle</code></td>
      <td>Toggles an element's tooltip. <strong>Returns to the caller before the tooltip has actually been shown or hidden</strong> (before the <code>shown.bs.tooltip</code> or <code>hidden.bs.tooltip</code> event occurs). This is considered a "manual" triggering of the tooltip.</td>
    </tr>
    <tr>
      <td><code>toggleEnabled</code></td>
      <td>Toggles the ability for an element's tooltip to be shown or hidden.</td>
    </tr>
    <tr>
      <td><code>update</code></td>
      <td>Updates the position of an element's tooltip.</td>
    </tr>
  </tbody>
</table>

{% highlight 'js' %}
const tooltip = bootstrap.Tooltip.getOrCreateInstance('#example');

// setContent example
tooltip.setContent({ '.tooltip-inner': 'another title' });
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
      <td><code>hide.bs.tooltip</code></td>
      <td>This event is fired immediately when the <code>hide</code> instance method has been called.</td>
    </tr>
    <tr>
      <td><code>hidden.bs.tooltip</code></td>
      <td>This event is fired when the tooltip has finished being hidden from the user (will wait for CSS transitions to complete).</td>
    </tr>
    <tr>
      <td><code>inserted.bs.tooltip</code></td>
      <td>This event is fired after the <code>show.bs.tooltip</code> event when the tooltip template has been added to the DOM.</td>
    </tr>
    <tr>
      <td><code>show.bs.tooltip</code></td>
      <td>This event fires immediately when the <code>show</code> instance method is called.</td>
    </tr>
    <tr>
      <td><code>shown.bs.tooltip</code></td>
      <td>This event is fired when the tooltip has been made visible to the user (will wait for CSS transitions to complete).</td>
    </tr>
  </tbody>
</table>

{% highlight 'js' %}
const myTooltipEl = document.getElementById('myTooltip');
const tooltip = bootstrap.Tooltip.getOrCreateInstance(myTooltipEl);

myTooltipEl.addEventListener('hidden.bs.tooltip', () => {
  // do something...
});

tooltip.hide();
{% endhighlight %}
