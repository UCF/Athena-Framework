---
layout: docs
title: Toasts
description: Push notifications to your visitors with a toast, a lightweight and easily customizable alert message.
tags: components
---

Toasts are lightweight notifications designed to mimic the push notifications that have been popularized by mobile and desktop operating systems. They're built with flexbox, so they're easy to align and position. Toasts are new in Athena v2, from Bootstrap 5.


## Contents

{:toc}


## Overview

Things to know when using the toast plugin:

- Toasts are opt-in for performance reasons, so **you must initialize them yourself**.
- Toasts will automatically hide if you do not specify `autohide: false`.
- The plugin is part of `framework.min.js` and is available as `bootstrap.Toast`.
- The animation effect of this component is dependent on the `prefers-reduced-motion` media query.

Athena's toasts have square corners and a bold header.


## Examples

### Basic

To encourage extensible and predictable toasts, we recommend a header and body. Toast headers use `display: flex`, allowing easy alignment of content thanks to margin and flexbox utilities.

Toasts are as flexible as you need and have very little required markup. At a minimum, we require a single element to contain your "toasted" content and strongly encourage a dismiss button.

{% example %}
<div class="toast fade show" role="alert" aria-live="assertive" aria-atomic="true">
  <div class="toast-header">
    <strong class="me-auto">Athena</strong>
    <small>11 mins ago</small>
    <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
  </div>
  <div class="toast-body">
    Hello, world! This is a toast message.
  </div>
</div>
{% endexample %}

The examples on this page add `.show` so the toasts are visible without JavaScript. In your own pages, leave `.show` off and show the toast with the plugin.

### Live example

Toasts are hidden by default. Show one with the plugin, for example when a button is clicked:

{% example %}
<button type="button" class="btn btn-primary" id="liveToastBtn">Show live toast</button>

<div class="toast-container position-fixed bottom-0 end-0 p-3">
  <div id="liveToast" class="toast" role="alert" aria-live="assertive" aria-atomic="true">
    <div class="toast-header">
      <strong class="me-auto">Athena</strong>
      <small>11 mins ago</small>
      <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
    </div>
    <div class="toast-body">
      Hello, world! This is a toast message.
    </div>
  </div>
</div>
{% endexample %}

The JavaScript that shows it:

{% highlight 'js' %}
const toastTrigger = document.getElementById('liveToastBtn');
const toastLiveExample = document.getElementById('liveToast');

if (toastTrigger) {
  const toastBootstrap = bootstrap.Toast.getOrCreateInstance(toastLiveExample);

  toastTrigger.addEventListener('click', () => {
    toastBootstrap.show();
  });
}
{% endhighlight %}

### Translucent

Toasts are slightly translucent to blend in with what's below them.

{% example %}
<div class="bg-body-secondary p-3">
  <div class="toast fade show" role="alert" aria-live="assertive" aria-atomic="true">
    <div class="toast-header">
      <strong class="me-auto">Athena</strong>
      <small class="text-body-secondary">11 mins ago</small>
      <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
    </div>
    <div class="toast-body">
      Hello, world! This is a toast message.
    </div>
  </div>
</div>
{% endexample %}

### Stacking

You can stack toasts by wrapping them in a toast container, which will vertically add some spacing.

{% example %}
<div class="toast-container position-static">
  <div class="toast fade show" role="alert" aria-live="assertive" aria-atomic="true">
    <div class="toast-header">
      <strong class="me-auto">Athena</strong>
      <small class="text-body-secondary">just now</small>
      <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
    </div>
    <div class="toast-body">
      See? Just like this.
    </div>
  </div>

  <div class="toast fade show" role="alert" aria-live="assertive" aria-atomic="true">
    <div class="toast-header">
      <strong class="me-auto">Athena</strong>
      <small class="text-body-secondary">2 seconds ago</small>
      <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
    </div>
    <div class="toast-body">
      Heads up, toasts will stack automatically.
    </div>
  </div>
</div>
{% endexample %}

### Custom content

Customize your toasts by removing sub-components, tweaking them with utilities, or by adding your own markup. Here we've created a simpler toast by removing the default `.toast-header` and adding a close button with some flexbox utilities.

{% example %}
<div class="toast align-items-center fade show" role="alert" aria-live="assertive" aria-atomic="true">
  <div class="d-flex">
    <div class="toast-body">
      Hello, world! This is a toast message.
    </div>
    <button type="button" class="btn-close me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
  </div>
</div>
{% endexample %}

Alternatively, you can also add additional controls and components to toasts.

{% example %}
<div class="toast fade show" role="alert" aria-live="assertive" aria-atomic="true">
  <div class="toast-body">
    Hello, world! This is a toast message.
    <div class="mt-2 pt-2 border-top">
      <button type="button" class="btn btn-primary btn-sm">Take action</button>
      <button type="button" class="btn btn-default btn-sm" data-bs-dismiss="toast">Close</button>
    </div>
  </div>
</div>
{% endexample %}

### Color schemes

Building on the above example, you can create different toast color schemes with the [color]({{ '/utilities/colors' | url }}) and [background]({{ '/utilities/colors' | url }}#background-colors) utilities. Here we've added `.text-bg-secondary` to the `.toast` for a black toast, and set `data-bs-theme="dark"` so the close button switches to its light version.

{% example %}
<div class="toast align-items-center text-bg-secondary border-0 fade show" data-bs-theme="dark" role="alert" aria-live="assertive" aria-atomic="true">
  <div class="d-flex">
    <div class="toast-body">
      Hello, world! This is a toast message.
    </div>
    <button type="button" class="btn-close me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
  </div>
</div>
{% endexample %}

Use `.text-bg-primary` for a Bold Gold toast; its text is black.


## Placement

Place toasts with custom CSS or [position utilities]({{ '/utilities/position' | url }}) as you need them. The top right is often used for notifications, as is the top middle. If you're only ever going to show one toast at a time, put the positioning styles right on the `.toast`.

{% highlight 'html' %}
<div class="toast-container position-fixed top-0 end-0 p-3">
  <!-- Toasts go here -->
</div>
{% endhighlight %}

For systems that generate more notifications, consider using a wrapping element so they can easily stack.

On UCF sites, avoid placing toasts over the UCF header at the top of the page. The bottom-right corner is usually the safer choice.


## Accessibility

Toasts are intended to be small interruptions to your visitors or users, so to help those with screen readers and similar assistive technologies, you should wrap your toasts in an [`aria-live` region](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/ARIA_Live_Regions). Changes to live regions (such as injecting or updating a toast component) are automatically announced by screen readers without needing to move the user's focus or otherwise interrupt the user. Additionally, include `aria-atomic="true"` to ensure that the entire toast is always announced as a single (atomic) unit, rather than just announcing what was changed.

If the information needed is important for the process, such as a list of errors in a form, use the [alert component]({{ '/components/alerts' | url }}) instead of a toast.

Note that the live region needs to be present in the markup _before_ the toast is generated or updated. If you dynamically generate both at the same time and inject them into the page, they will generally not be announced by assistive technologies.

You also need to adapt the `role` and `aria-live` level depending on the content. If it's an important message like an error, use `role="alert" aria-live="assertive"`, otherwise use `role="status" aria-live="polite"` attributes.

As the content you're displaying changes, be sure to update the [`delay` timeout](#options) so that users have enough time to read the toast.

{% highlight 'html' %}
<div class="toast" role="alert" aria-live="polite" aria-atomic="true" data-bs-delay="10000">
  <div role="alert" aria-live="assertive" aria-atomic="true">...</div>
</div>
{% endhighlight %}

When using `autohide: false`, you must add a close button to allow users to dismiss the toast.

{% example %}
<div role="alert" aria-live="assertive" aria-atomic="true" class="toast fade show" data-bs-autohide="false">
  <div class="toast-header">
    <strong class="me-auto">Athena</strong>
    <small>11 mins ago</small>
    <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
  </div>
  <div class="toast-body">
    Hello, world! This is a toast message.
  </div>
</div>
{% endexample %}

While technically it's possible to add focusable or actionable controls (such as additional buttons or links) in your toast, you should avoid doing this for autohiding toasts. Even if you give the toast a long `delay` timeout, keyboard and assistive technology users may find it difficult to reach the toast in time to take action (since toasts don't receive focus when they are displayed). If you absolutely must have further controls, we recommend using a toast with `autohide: false`.


## Usage

Initialize toasts via JavaScript:

{% highlight 'js' %}
const toastElList = document.querySelectorAll('.toast');
const toastList = [...toastElList].map((toastEl) => new bootstrap.Toast(toastEl, option));
{% endhighlight %}

### Triggers

Dismissal can be achieved with the `data-bs-dismiss` attribute on a button within the toast:

{% highlight 'html' %}
<button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
{% endhighlight %}

### Options

Options can be passed via data attributes or JavaScript. For data attributes, append the option name to `data-bs-`, as in `data-bs-animation="false"`.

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
      <td>Apply a CSS fade transition to the toast.</td>
    </tr>
    <tr>
      <td><code>autohide</code></td>
      <td>boolean</td>
      <td><code>true</code></td>
      <td>Automatically hide the toast after the delay.</td>
    </tr>
    <tr>
      <td><code>delay</code></td>
      <td>number</td>
      <td><code>5000</code></td>
      <td>Delay in milliseconds before hiding the toast.</td>
    </tr>
  </tbody>
</table>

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
      <td><code>dispose</code></td>
      <td>Hides an element's toast. Your toast will remain on the DOM but won't show anymore.</td>
    </tr>
    <tr>
      <td><code>getInstance</code></td>
      <td>Static method which allows you to get the toast instance associated with a DOM element.</td>
    </tr>
    <tr>
      <td><code>getOrCreateInstance</code></td>
      <td>Static method which allows you to get the toast instance associated with a DOM element, or create a new one in case it wasn't initialized.</td>
    </tr>
    <tr>
      <td><code>hide</code></td>
      <td>Hides an element's toast. <strong>Returns to the caller before the toast has actually been hidden</strong> (before the <code>hidden.bs.toast</code> event occurs). You have to manually call this method if you made <code>autohide</code> false.</td>
    </tr>
    <tr>
      <td><code>isShown</code></td>
      <td>Returns a boolean according to the toast's visibility state.</td>
    </tr>
    <tr>
      <td><code>show</code></td>
      <td>Reveals an element's toast. <strong>Returns to the caller before the toast has actually been shown</strong> (before the <code>shown.bs.toast</code> event occurs). You have to manually call this method; your toast won't show otherwise.</td>
    </tr>
  </tbody>
</table>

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
      <td><code>hide.bs.toast</code></td>
      <td>This event is fired immediately when the <code>hide</code> instance method has been called.</td>
    </tr>
    <tr>
      <td><code>hidden.bs.toast</code></td>
      <td>This event is fired when the toast has finished being hidden from the user.</td>
    </tr>
    <tr>
      <td><code>show.bs.toast</code></td>
      <td>This event fires immediately when the <code>show</code> instance method is called.</td>
    </tr>
    <tr>
      <td><code>shown.bs.toast</code></td>
      <td>This event is fired when the toast has been made visible to the user.</td>
    </tr>
  </tbody>
</table>

{% highlight 'js' %}
const myToastEl = document.getElementById('myToast');

myToastEl.addEventListener('hidden.bs.toast', () => {
  // do something...
});
{% endhighlight %}
