---
layout: docs
title: Scrollspy
description: Automatically update navigation or list group components based on scroll position to indicate which link is currently active in the viewport.
tags: components
---

## Contents

{:toc}


## How it works

Scrollspy toggles the `.active` class on anchor (`<a>`) elements when the element with the `id` referenced by the anchor's `href` is scrolled into view. Scrollspy is best used in conjunction with a [nav]({{ '/components/navs' | url }}) or [list group]({{ '/components/list-group' | url }}), but it will also work with any anchor elements in the current page. Here's how it works.

- To start, scrollspy requires two things: a navigation, list group, or a simple set of links, plus a scrollable container. The scrollable container can be the `<body>` or a custom element with a set `height` and `overflow-y: scroll`.
- On the scrollable container, add `data-bs-spy="scroll"` and `data-bs-target="#navId"`, where `navId` is the unique `id` of the associated navigation. Include `tabindex="0"` so the container can receive keyboard focus.
- As you scroll the "spied" container, an `.active` class is added and removed from anchor links within the associated navigation. Links must have resolvable `id` targets, otherwise they're ignored. For example, a `<a href="#home">home</a>` must correspond to something in the DOM like `<div id="home"></div>`.
- Target elements that are not visible will be ignored.
- Scrollspy uses the browser's [Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) to find when targets come into view. v1 measured scroll offsets with jQuery instead, and its `offset` option is replaced by `rootMargin`.

The scrollspy plugin is part of `framework.min.js` and is available as `bootstrap.ScrollSpy`. It does not use jQuery.


## Example in navbar

Scroll the area below the navbar and watch the active class change.

{% example %}
<nav id="navbar-example2" class="navbar bg-body-tertiary px-3 mb-3">
  <a class="navbar-brand" href="#">Navbar</a>
  <ul class="nav nav-pills">
    <li class="nav-item">
      <a class="nav-link" href="#scrollspyHeading1">First</a>
    </li>
    <li class="nav-item">
      <a class="nav-link" href="#scrollspyHeading2">Second</a>
    </li>
    <li class="nav-item">
      <a class="nav-link" href="#scrollspyHeading3">Third</a>
    </li>
  </ul>
</nav>
<div data-bs-spy="scroll" data-bs-target="#navbar-example2" data-bs-root-margin="0px 0px -40%" data-bs-smooth-scroll="true" class="scrollspy-example bg-body-tertiary p-3" tabindex="0">
  <h4 id="scrollspyHeading1">First heading</h4>
  <p>This is some placeholder content for the scrollspy page. Note that as you scroll down the page, the appropriate navigation link is highlighted. It's repeated throughout the component example. We keep adding some more example copy here to emphasize the scrolling and highlighting.</p>
  <h4 id="scrollspyHeading2">Second heading</h4>
  <p>This is some placeholder content for the scrollspy page. Note that as you scroll down the page, the appropriate navigation link is highlighted. It's repeated throughout the component example. We keep adding some more example copy here to emphasize the scrolling and highlighting.</p>
  <h4 id="scrollspyHeading3">Third heading</h4>
  <p>This is some placeholder content for the scrollspy page. Note that as you scroll down the page, the appropriate navigation link is highlighted. It's repeated throughout the component example. We keep adding some more example copy here to emphasize the scrolling and highlighting.</p>
  <p>This is some placeholder content for the scrollspy page. Note that as you scroll down the page, the appropriate navigation link is highlighted. It's repeated throughout the component example. We keep adding some more example copy here to emphasize the scrolling and highlighting.</p>
</div>
{% endexample %}


## Example with list group

Scrollspy also works with `.list-group`s. Scroll the area next to the list group and watch the active class change.

{% example %}
<div class="row">
  <div class="col-4">
    <div id="list-example" class="list-group">
      <a class="list-group-item list-group-item-action" href="#list-item-1">Item 1</a>
      <a class="list-group-item list-group-item-action" href="#list-item-2">Item 2</a>
      <a class="list-group-item list-group-item-action" href="#list-item-3">Item 3</a>
    </div>
  </div>
  <div class="col-8">
    <div data-bs-spy="scroll" data-bs-target="#list-example" data-bs-smooth-scroll="true" class="scrollspy-example" tabindex="0">
      <h4 id="list-item-1">Item 1</h4>
      <p>This is some placeholder content for the scrollspy page. Note that as you scroll down the page, the appropriate navigation link is highlighted. It's repeated throughout the component example.</p>
      <h4 id="list-item-2">Item 2</h4>
      <p>This is some placeholder content for the scrollspy page. Note that as you scroll down the page, the appropriate navigation link is highlighted. It's repeated throughout the component example.</p>
      <h4 id="list-item-3">Item 3</h4>
      <p>This is some placeholder content for the scrollspy page. Note that as you scroll down the page, the appropriate navigation link is highlighted. It's repeated throughout the component example.</p>
      <p>This is some placeholder content for the scrollspy page. Note that as you scroll down the page, the appropriate navigation link is highlighted. It's repeated throughout the component example.</p>
    </div>
  </div>
</div>
{% endexample %}


## Usage

### Via data attributes

To add scrollspy behavior to your topbar navigation, add `data-bs-spy="scroll"` to the element you want to spy on (most typically this would be the `<body>`). Then add the `data-bs-target` attribute with the `id` or class name of the parent element of any `.nav` component.

{% highlight 'html' %}
<body data-bs-spy="scroll" data-bs-target="#navbar-example">
  ...
  <div id="navbar-example">
    <ul class="nav nav-tabs" role="tablist">
      ...
    </ul>
  </div>
  ...
</body>
{% endhighlight %}

### Via JavaScript

{% highlight 'js' %}
const scrollSpy = new bootstrap.ScrollSpy(document.body, {
  target: '#navbar-example'
});
{% endhighlight %}

{% callout 'danger' %}
#### Resolvable ID targets required

Navbar links must have resolvable `id` targets. For example, a `<a href="#home">home</a>` must correspond to something in the DOM like `<div id="home"></div>`.
{% endcallout %}

{% callout 'info' %}
#### Non-visible target elements ignored

Target elements that are not visible will be ignored, and their corresponding nav items won't receive an `.active` class. Scrollspy instances initialized in a non-visible wrapper will ignore all target elements. Use the `refresh` method to check for observable elements once the wrapper becomes visible.
{% endcallout %}

### Options

Options can be passed via data attributes or JavaScript. For data attributes, append the option name to `data-bs-`, as in `data-bs-root-margin="0px 0px -40%"`. Use kebab case for multi-word option names.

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
      <td><code>rootMargin</code></td>
      <td>string</td>
      <td><code>0px 0px -25%</code></td>
      <td>Intersection Observer <a href="https://developer.mozilla.org/en-US/docs/Web/API/IntersectionObserver/rootMargin"><code>rootMargin</code></a> valid units, when calculating scroll position.</td>
    </tr>
    <tr>
      <td><code>smoothScroll</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
      <td>Enables smooth scrolling when a user clicks on a link that refers to a scrollspy observable.</td>
    </tr>
    <tr>
      <td><code>target</code></td>
      <td>string, DOM element</td>
      <td><code>null</code></td>
      <td>Specifies the element to apply the scrollspy plugin to.</td>
    </tr>
    <tr>
      <td><code>threshold</code></td>
      <td>array</td>
      <td><code>[0.1, 0.5, 1]</code></td>
      <td><code>IntersectionObserver</code> <a href="https://developer.mozilla.org/en-US/docs/Web/API/IntersectionObserver/IntersectionObserver#threshold">threshold</a> valid input, when calculating scroll position.</td>
    </tr>
  </tbody>
</table>

### Methods

<table class="table table-bordered table-striped">
  <thead>
    <tr>
      <th>Method</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>dispose</code></td>
      <td>Destroys an element's scrollspy. (Removes stored data on the DOM element.)</td>
    </tr>
    <tr>
      <td><code>getInstance</code></td>
      <td>Static method to get the scrollspy instance associated with a DOM element.</td>
    </tr>
    <tr>
      <td><code>getOrCreateInstance</code></td>
      <td>Static method to get the scrollspy instance associated with a DOM element, or to create a new one in case it wasn't initialized.</td>
    </tr>
    <tr>
      <td><code>refresh</code></td>
      <td>When adding or removing elements in the DOM, you'll need to call the refresh method.</td>
    </tr>
  </tbody>
</table>

Here's an example using the refresh method:

{% highlight 'js' %}
document.querySelectorAll('[data-bs-spy="scroll"]').forEach((dataSpyEl) => {
  bootstrap.ScrollSpy.getOrCreateInstance(dataSpyEl).refresh();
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
      <td><code>activate.bs.scrollspy</code></td>
      <td>This event fires on the scroll element whenever an anchor is activated by the scrollspy.</td>
    </tr>
  </tbody>
</table>

{% highlight 'js' %}
const firstScrollSpyEl = document.querySelector('[data-bs-spy="scroll"]');

firstScrollSpyEl.addEventListener('activate.bs.scrollspy', () => {
  // do something...
});
{% endhighlight %}
