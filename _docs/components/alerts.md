---
layout: docs
title: Alerts
description: Provide contextual feedback messages for typical user actions with the handful of available and flexible alert messages.
tags: components
---

Provide contextual feedback messages for typical user actions with the handful of available and flexible alert messages.


## Contents

{:toc}


## Examples

Alerts are available for any length of text, as well as an optional dismiss button. Add one of the contextual classes (for example, `.alert-success`) for styling. Inline dismissal is [handled using JavaScript](#dismissing).

{% example %}
<div class="alert alert-success" role="alert">
  <strong>Well done!</strong> You successfully read this important alert message.
</div>
<div class="alert alert-info" role="alert">
  <strong>Heads up!</strong> This alert needs your attention, but it's not super important.
</div>
<div class="alert alert-warning" role="alert">
  <strong>Warning!</strong> Better check yourself, you're not looking too good.
</div>
<div class="alert alert-danger" role="alert">
  <strong>Oh snap!</strong> Change a few things up and try submitting again.
</div>
{% endexample %}

Alert variants are generated for every theme color, so `.alert-primary`, `.alert-secondary`, `.alert-default`, `.alert-light`, and `.alert-dark` are also available. Use the four functional colors above for status messages.

{% example %}
<div class="alert alert-primary" role="alert">A primary alert.</div>
<div class="alert alert-secondary" role="alert">A secondary alert.</div>
<div class="alert alert-default" role="alert">A default alert.</div>
<div class="alert alert-light" role="alert">A light alert.</div>
<div class="alert alert-dark" role="alert">A dark alert.</div>
{% endexample %}

{% include callout-warning-color-assistive-technologies.md %}

### Link color

Use the `.alert-link` class to give links inside an alert a matching color.

{% example %}
<div class="alert alert-success" role="alert">
  <strong>Well done!</strong> You successfully read <a href="#" class="alert-link">this important alert message</a>.
</div>
<div class="alert alert-info" role="alert">
  <strong>Heads up!</strong> This <a href="#" class="alert-link">alert needs your attention</a>, but it's not super important.
</div>
<div class="alert alert-warning" role="alert">
  <strong>Warning!</strong> Better check yourself, you're <a href="#" class="alert-link">not looking too good</a>.
</div>
<div class="alert alert-danger" role="alert">
  <strong>Oh snap!</strong> <a href="#" class="alert-link">Change a few things up</a> and try submitting again.
</div>
{% endexample %}

### Additional content

Alerts can also contain additional HTML elements like headings, paragraphs and dividers.

{% example %}
<div class="alert alert-success" role="alert">
  <h4 class="alert-heading">Well done!</h4>
  <p>Aww yeah, you successfully read this important alert message. This example text is going to run a bit longer so that you can see how spacing within an alert works with this kind of content.</p>
  <hr>
  <p class="mb-0">Whenever you need to, be sure to use margin utilities to keep things nice and tidy.</p>
</div>
{% endexample %}

### Dismissing

Athena's JavaScript can dismiss any alert inline:

- Be sure Athena's JavaScript is [included on your page correctly]({{ '/getting-started/quick-start' | url }}#3-add-javascript).
- Add the `.alert-dismissible` class, which adds padding to the right of the alert and positions the close button.
- Add a close button (`.btn-close`) with the `data-bs-dismiss="alert"` attribute, which triggers the JavaScript. Use a `<button>` element for proper behavior across devices.
- To animate alerts when dismissing them, add the `.fade` and `.show` classes.

{% example %}
<div class="alert alert-warning alert-dismissible fade show" role="alert">
  <strong>Holy guacamole!</strong> You should check in on some of those fields below.
  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
</div>
{% endexample %}

When an alert is dismissed, the element is removed from the page. If a keyboard user dismisses the alert, focus is lost. Consider moving focus to a sensible place by listening for the `closed.bs.alert` event.


## JavaScript behavior

### Triggers

Enable dismissal of an alert with JavaScript:

{% highlight 'js' %}
document.querySelectorAll('.alert').forEach((el) => new bootstrap.Alert(el));
{% endhighlight %}

Or with `data-bs-dismiss="alert"` on a button **within the alert**, as demonstrated above:

{% highlight 'html' %}
<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
{% endhighlight %}

The button can also live outside the alert if it includes `data-bs-target` pointing to the alert:

{% highlight 'html' %}
<button type="button" class="btn-close" data-bs-dismiss="alert" data-bs-target="#my-alert" aria-label="Close"></button>
{% endhighlight %}

Closing an alert removes it from the DOM.

### Methods

| Method | Description |
| --- | --- |
| `close()` | Closes an alert by removing it from the DOM. If the `.fade` and `.show` classes are present, the alert fades out before it is removed. |
| `dispose()` | Destroys the alert instance. |
| `bootstrap.Alert.getInstance(element)` | Returns the alert instance associated with an element, or `null`. |
| `bootstrap.Alert.getOrCreateInstance(element)` | Returns the alert instance associated with an element, or creates one. |

{% highlight 'js' %}
const alert = bootstrap.Alert.getOrCreateInstance('#my-alert');
alert.close();
{% endhighlight %}

### Events

| Event | Description |
| --- | --- |
| `close.bs.alert` | Fires immediately when the `close()` method is called. |
| `closed.bs.alert` | Fires when the alert has been closed and CSS transitions have finished. |

{% highlight 'js' %}
const myAlert = document.getElementById('my-alert');

myAlert.addEventListener('closed.bs.alert', () => {
  // Move focus somewhere sensible, for example the page heading.
});
{% endhighlight %}
