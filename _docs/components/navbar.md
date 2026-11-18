---
layout: docs
title: Navbar
description: Documentation and examples for Athena's responsive navigation header, the navbar.
tags: components
---

The navbar is a wrapper that positions branding, navigation, and other elements in a concise header. Every UCF theme builds its site navigation on it, and it collapses behind a toggle button on small screens using the [collapse plugin]({{ '/components/collapse' | url }}).


## Contents

{:toc}


{% callout 'warning' %}
#### The navbar does not replace the UCF header

Use the navbar for your site's own navigation. It is never a replacement for the official UCF header bar, which the brand requires at the top of every UCF page. Load the header from [universityheader.ucf.edu](https://universityheader.ucf.edu/) and place your navbar below it.
{% endcallout %}


## How it works

Here's what you need to know before getting started with the navbar:

- Navbars require a wrapping `.navbar` with `.navbar-expand{-sm|-md|-lg|-xl}` for responsive collapsing and [color scheme](#color-schemes) classes.
- Navbars and their contents are fluid by default. Use a [container](#containers) to limit their horizontal width.
- Use [spacing]({{ '/utilities/spacing' | url }}) and [flex]({{ '/utilities/flexbox' | url }}) utilities to control spacing and alignment within navbars.
- Navbars are responsive by default, but you can modify them to change that. Responsive behavior depends on the collapse plugin in `framework.min.js`.
- Ensure accessibility by using a `<nav>` element or, if using a more generic element such as a `<div>`, add `role="navigation"` to every navbar to explicitly identify it as a landmark region for users of assistive technologies.
- Indicate the current item with `aria-current="page"` on the active link.

{% callout 'info' %}
#### Changed in v2

v1's `.navbar-toggleable{-bp}` classes are gone. Bootstrap 5's `.navbar-expand{-bp}` names the breakpoint where the navbar **expands**, while v1 named the breakpoint where it **collapsed**. The two are off by one breakpoint: v1's `.navbar-toggleable-md` (collapsed through `md`) corresponds to v2's `.navbar-expand-lg` (expanded from `lg` up). `.navbar-inverse` and `.bg-faded` are also gone; see [color schemes](#color-schemes). The [migration guide]({{ '/migration' | url }}) has the full list.
{% endcallout %}


## Athena's navbar design

Athena keeps Bootstrap 5's navbar markup but changes how it looks:

- **Nav links are bold, small, and uppercase.** Athena sets a slightly wider letter spacing to keep them readable.
- **Links fill the full height of an expanded navbar.** Each link is a tall, easy-to-hit target, and hovering, focusing, or activating a link fills it with a translucent highlight. The highlight darkens on light and gold navbars and lightens on dark ones.
- **Collapsed menus get a divider.** When the menu opens on a small screen, a border separates it from the brand and toggler, and dropdown menus sit inline with the other links rather than floating.
- **The toggler is square and fills in when the menu is open.** It can also carry a text label with `.navbar-toggler-text`. See [toggler](#toggler).


## Supported content

Navbars come with built-in support for a handful of sub-components. Choose from the following as needed:

- `.navbar-brand` for your department, organization, or project name.
- `.navbar-nav` for a full-height and lightweight navigation (including support for dropdowns).
- `.navbar-toggler` for use with the collapse plugin and other [navigation toggling](#responsive-behaviors) behaviors.
- Flex and spacing utilities for any form controls and actions.
- `.navbar-text` for adding vertically centered strings of text.
- `.collapse.navbar-collapse` for grouping and hiding navbar contents by a parent breakpoint.
- `.navbar-nav-scroll` to set a maximum height and enable vertical scrolling within the toggleable contents of a collapsed navbar.

Here's an example of all the sub-components included in a responsive light-themed navbar that collapses below the `lg` (large) breakpoint.

{% example %}
<nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Navbar</a>
    <button class="navbar-toggler collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav me-auto">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="#">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Link</a>
        </li>
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Dropdown
          </a>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="#">Action</a></li>
            <li><a class="dropdown-item" href="#">Another action</a></li>
            <li><hr class="dropdown-divider"></li>
            <li><a class="dropdown-item" href="#">Something else here</a></li>
          </ul>
        </li>
        <li class="nav-item">
          <a class="nav-link disabled" aria-disabled="true">Disabled</a>
        </li>
      </ul>
      <form class="d-flex my-2 my-lg-0" role="search">
        <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search">
        <button class="btn btn-outline-secondary" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
{% endexample %}

The toggler carries the `.collapsed` class in its initial markup because the menu starts closed. Athena's toggler styles key off that class, so include it.

### Brand

The `.navbar-brand` can be applied to most elements, but an anchor works best, as some elements might require utility classes or custom styles.

{% example %}
<!-- As a link -->
<nav class="navbar bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Navbar</a>
  </div>
</nav>

<!-- As a heading -->
<nav class="navbar bg-body-tertiary">
  <div class="container-fluid">
    <span class="navbar-brand mb-0 h1">Navbar</span>
  </div>
</nav>
{% endexample %}

You can replace the text within the `.navbar-brand` with an image. Size the image with utilities or custom styles, and give it alt text that names your unit.

{% example %}
<nav class="navbar bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">
      <img src="//via.placeholder.com/30x30" width="30" height="30" alt="Department name">
    </a>
  </div>
</nav>
{% endexample %}

{% example %}
<nav class="navbar bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand d-flex align-items-center" href="#">
      <img src="//via.placeholder.com/30x30" width="30" height="30" class="me-2" alt="">
      Athena
    </a>
  </div>
</nav>
{% endexample %}

### Nav

Navbar navigation links build on the `.nav` options with their own modifier class. Use `.navbar-nav` for the list, and `.nav-item` and `.nav-link` for its items. **Navigation in navbars will grow to occupy as much horizontal space as possible** to keep your navbar contents securely aligned.

Add `.active` and `aria-current="page"` to the `.nav-link` for the current page. In Athena, the active link gets the same highlight as a hovered link.

{% example %}
<nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Navbar</a>
    <button class="navbar-toggler collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="#">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Features</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Pricing</a>
        </li>
        <li class="nav-item">
          <a class="nav-link disabled" aria-disabled="true">Disabled</a>
        </li>
      </ul>
    </div>
  </div>
</nav>
{% endexample %}

Because the navs use classes, you can avoid the list-based approach entirely if you like.

{% example %}
<nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Navbar</a>
    <button class="navbar-toggler collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
      <div class="navbar-nav">
        <a class="nav-link active" aria-current="page" href="#">Home</a>
        <a class="nav-link" href="#">Features</a>
        <a class="nav-link" href="#">Pricing</a>
        <a class="nav-link disabled" aria-disabled="true">Disabled</a>
      </div>
    </div>
  </div>
</nav>
{% endexample %}

You can also use dropdowns in your navbar. Dropdown menus require a wrapping element for positioning, so be sure to use separate and nested elements for `.nav-item` and `.nav-link` as shown below. Once the navbar expands, menus float below their links; while it's collapsed, they open inline.

{% example %}
<nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Navbar</a>
    <button class="navbar-toggler collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNavDropdown">
      <ul class="navbar-nav">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="#">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Features</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Pricing</a>
        </li>
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Dropdown link
          </a>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="#">Action</a></li>
            <li><a class="dropdown-item" href="#">Another action</a></li>
            <li><a class="dropdown-item" href="#">Something else here</a></li>
          </ul>
        </li>
      </ul>
    </div>
  </div>
</nav>
{% endexample %}

### Forms

Place various form controls and components within a navbar. v1's `.form-inline` is gone; use a flex container such as `.d-flex` instead.

{% example %}
<nav class="navbar bg-body-tertiary">
  <div class="container-fluid">
    <form class="d-flex" role="search">
      <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search">
      <button class="btn btn-outline-secondary" type="submit">Search</button>
    </form>
  </div>
</nav>
{% endexample %}

Immediate child elements of `.navbar` use flex layout and default to `justify-content: space-between`. Use [flex utilities]({{ '/utilities/flexbox' | url }}) as needed to adjust this behavior.

{% example %}
<nav class="navbar bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Navbar</a>
    <form class="d-flex" role="search">
      <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search">
      <button class="btn btn-outline-secondary" type="submit">Search</button>
    </form>
  </div>
</nav>
{% endexample %}

Input groups work, too. If your navbar is an entire form, or mostly a form, you can use the `<form>` element as the container.

{% example %}
<nav class="navbar bg-body-tertiary">
  <form class="container-fluid">
    <div class="input-group">
      <span class="input-group-text" id="basic-addon1">@</span>
      <input type="text" class="form-control" placeholder="Username" aria-label="Username" aria-describedby="basic-addon1">
    </div>
  </form>
</nav>
{% endexample %}

Various buttons are supported as part of these navbar forms, too. This is also a reminder that vertical alignment utilities can be used to align different sized elements.

{% example %}
<nav class="navbar bg-body-tertiary">
  <form class="container-fluid justify-content-start">
    <button class="btn btn-outline-secondary me-2" type="button">Main button</button>
    <button class="btn btn-sm btn-outline-secondary" type="button">Smaller button</button>
  </form>
</nav>
{% endexample %}

### Text

Navbars may contain bits of text with the help of `.navbar-text`. This class adjusts vertical alignment and horizontal spacing for strings of text.

{% example %}
<nav class="navbar bg-body-tertiary">
  <div class="container-fluid">
    <span class="navbar-text">
      Navbar text with an inline element
    </span>
  </div>
</nav>
{% endexample %}

Mix and match with other components and utilities as needed.

{% example %}
<nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Navbar w/ text</a>
    <button class="navbar-toggler collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarText">
      <ul class="navbar-nav me-auto">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="#">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Features</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Pricing</a>
        </li>
      </ul>
      <span class="navbar-text">
        Navbar text with an inline element
      </span>
    </div>
  </div>
</nav>
{% endexample %}


## Color schemes

Navbars are light by default: black text and a black toggler icon. Set the background with a [background utility]({{ '/utilities/colors' | url }}). `.bg-body-tertiary` gives a light gray, and `.bg-primary` gives Bold Gold. Athena darkens the link highlight on gold navbars so it stays visible.

For a dark navbar, add `data-bs-theme="dark"` to the `.navbar` and pair it with `.bg-secondary` or `.bg-dark`. The brand uses black as its dark surface for navigation, and in Athena both of those classes are black. The color mode switches the text, toggler icon, and link highlight to their light versions. `.navbar-dark` still works but is deprecated in Bootstrap 5.3, and v1's `.navbar-inverse` and `.bg-inverse` are gone.

{% example %}
<nav class="navbar navbar-expand-lg bg-secondary" data-bs-theme="dark">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Navbar</a>
    <button class="navbar-toggler collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#navbarColor01" aria-controls="navbarColor01" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarColor01">
      <ul class="navbar-nav me-auto">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="#">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Features</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Pricing</a>
        </li>
      </ul>
      <form class="d-flex my-2 my-lg-0" role="search">
        <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search">
        <button class="btn btn-primary" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
{% endexample %}

{% example %}
<nav class="navbar navbar-expand-lg bg-primary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Navbar</a>
    <button class="navbar-toggler collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#navbarColor02" aria-controls="navbarColor02" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarColor02">
      <ul class="navbar-nav me-auto">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="#">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Features</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Pricing</a>
        </li>
      </ul>
      <form class="d-flex my-2 my-lg-0" role="search">
        <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search">
        <button class="btn btn-secondary" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
{% endexample %}

{% highlight 'html' %}
<nav class="navbar bg-secondary" data-bs-theme="dark">
  <!-- Navbar content -->
</nav>

<nav class="navbar bg-dark" data-bs-theme="dark">
  <!-- Navbar content -->
</nav>

<nav class="navbar bg-primary">
  <!-- Navbar content -->
</nav>

<nav class="navbar bg-body-tertiary">
  <!-- Navbar content -->
</nav>
{% endhighlight %}


## Containers

Although it's not required, you can wrap a navbar in a `.container` to center it on a page. Note that an inner container is still required.

{% example %}
<div class="container">
  <nav class="navbar navbar-expand-lg bg-body-tertiary">
    <div class="container-fluid">
      <a class="navbar-brand" href="#">Navbar</a>
    </div>
  </nav>
</div>
{% endexample %}

Use a `.container` inside the navbar to center its contents with the rest of the page while the background stays full width. This is the usual pattern on UCF sites.

{% example %}
<nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container">
    <a class="navbar-brand" href="#">Navbar</a>
  </div>
</nav>
{% endexample %}


## Placement

Use [position utilities]({{ '/utilities/position' | url }}) to place navbars in non-static positions. Choose from fixed to the top, fixed to the bottom, stickied to the top (scrolls with the page until it reaches the top, then stays there), or stickied to the bottom. Fixed navbars use `position: fixed`, meaning they're pulled from the normal flow of the DOM and may require custom CSS (for example, `padding-top` on the `<body>`) to prevent overlap with other elements.

On UCF sites, keep in mind that the UCF header sits above your navbar. A `.fixed-top` navbar will cover it; `.sticky-top` lets the header scroll away first.

{% example %}
<nav class="navbar bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Default</a>
  </div>
</nav>
{% endexample %}

{% highlight 'html' %}
<nav class="navbar fixed-top bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Fixed top</a>
  </div>
</nav>

<nav class="navbar fixed-bottom bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Fixed bottom</a>
  </div>
</nav>

<nav class="navbar sticky-top bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Sticky top</a>
  </div>
</nav>

<nav class="navbar sticky-bottom bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Sticky bottom</a>
  </div>
</nav>
{% endhighlight %}

Athena's responsive variants, such as `.fixed-lg-top` and `.position-md-fixed-top`, let you fix the navbar only at some breakpoints.


## Scrolling

Add `.navbar-nav-scroll` to a `.navbar-nav` (or other navbar sub-component) to enable vertical scrolling within the toggleable contents of a collapsed navbar. By default, scrolling kicks in at `75vh`, but you can override that with the `--bs-scroll-height` custom property or custom styles. At larger viewports when the navbar is expanded, content appears as it does in a default navbar.

{% highlight 'html' %}
<ul class="navbar-nav me-auto navbar-nav-scroll" style="--bs-scroll-height: 100px;">
  ...
</ul>
{% endhighlight %}


## Responsive behaviors

Navbars can use `.navbar-toggler`, `.navbar-collapse`, and `.navbar-expand{-sm|-md|-lg|-xl}` classes to determine when their content collapses behind a button. In combination with other utilities, you can choose when to show or hide particular elements. Athena has no `xxl` breakpoint, so there is no `.navbar-expand-xxl`.

For navbars that never collapse, add the `.navbar-expand` class on the navbar. For navbars that always collapse, don't add any `.navbar-expand` class.

<table class="table table-bordered">
  <thead>
    <tr>
      <th>Class</th>
      <th>Collapsed</th>
      <th>Expanded</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>(none)</td>
      <td>Always</td>
      <td>Never</td>
    </tr>
    <tr>
      <td><code>.navbar-expand-sm</code></td>
      <td>Below 576px</td>
      <td>576px and up</td>
    </tr>
    <tr>
      <td><code>.navbar-expand-md</code></td>
      <td>Below 768px</td>
      <td>768px and up</td>
    </tr>
    <tr>
      <td><code>.navbar-expand-lg</code></td>
      <td>Below 992px</td>
      <td>992px and up</td>
    </tr>
    <tr>
      <td><code>.navbar-expand-xl</code></td>
      <td>Below 1200px</td>
      <td>1200px and up</td>
    </tr>
    <tr>
      <td><code>.navbar-expand</code></td>
      <td>Never</td>
      <td>Always</td>
    </tr>
  </tbody>
</table>

### Toggler

Navbar togglers are left-aligned by default, but should they follow a sibling element like a `.navbar-brand`, they'll automatically be aligned to the far right. Reversing your markup will reverse the placement of the toggler. Below are examples of different toggle styles.

With no `.navbar-brand` shown at the smallest breakpoint:

{% example %}
<nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    <button class="navbar-toggler collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo01" aria-controls="navbarTogglerDemo01" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarTogglerDemo01">
      <a class="navbar-brand" href="#">Hidden brand</a>
      <ul class="navbar-nav me-auto">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="#">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Link</a>
        </li>
        <li class="nav-item">
          <a class="nav-link disabled" aria-disabled="true">Disabled</a>
        </li>
      </ul>
    </div>
  </div>
</nav>
{% endexample %}

With a brand name shown on the left and toggler on the right:

{% example %}
<nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Navbar</a>
    <button class="navbar-toggler collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo02" aria-controls="navbarTogglerDemo02" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarTogglerDemo02">
      <ul class="navbar-nav me-auto">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="#">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Link</a>
        </li>
        <li class="nav-item">
          <a class="nav-link disabled" aria-disabled="true">Disabled</a>
        </li>
      </ul>
    </div>
  </div>
</nav>
{% endexample %}

#### Toggler text

Athena adds `.navbar-toggler-text` for a visible label inside the toggler, such as "Menu." A word next to the icon helps visitors who don't recognize the three-line icon. The label is small, bold, and uppercase. When the menu is open, the toggler fills with the navbar's text color and the label and icon invert to match.

{% example %}
<nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Navbar</a>
    <button class="navbar-toggler collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo03" aria-controls="navbarTogglerDemo03" aria-expanded="false">
      <span class="navbar-toggler-text">Menu</span>
      <span class="navbar-toggler-icon" aria-hidden="true"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarTogglerDemo03">
      <ul class="navbar-nav me-auto">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="#">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Link</a>
        </li>
        <li class="nav-item">
          <a class="nav-link disabled" aria-disabled="true">Disabled</a>
        </li>
      </ul>
    </div>
  </div>
</nav>
{% endexample %}

When the toggler has visible text, it no longer needs `aria-label`; the text names the button.

### External content

Sometimes you may want to use the [collapse plugin]({{ '/components/collapse' | url }}) to trigger a container element for content that structurally sits outside of the `.navbar`. Because the plugin works on the `id` and `data-bs-target` matching, that's done with the same markup.

{% example %}
<div class="collapse" id="navbarToggleExternalContent" data-bs-theme="dark">
  <div class="bg-secondary p-4">
    <h5 class="text-body-emphasis h4">Collapsed content</h5>
    <span class="text-body-secondary">Toggleable via the navbar toggler.</span>
  </div>
</div>
<nav class="navbar bg-secondary" data-bs-theme="dark">
  <div class="container-fluid">
    <button class="navbar-toggler collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#navbarToggleExternalContent" aria-controls="navbarToggleExternalContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
  </div>
</nav>
{% endexample %}

When you do this, we recommend including additional JavaScript to move the focus programmatically to the container when it is opened. Otherwise, keyboard users and users of assistive technologies will likely have a hard time finding the newly revealed content.

### Offcanvas

Transform your expanding and collapsing navbar into an [offcanvas]({{ '/components/offcanvas' | url }}) drawer. Swap the `.collapse.navbar-collapse` for an `.offcanvas` element, and set the toggler's `data-bs-toggle="offcanvas"` and `data-bs-target` to point at it. Add `.navbar-expand-{bp}` to show the links inline at larger breakpoints. Keep `.collapsed` on the toggler: the offcanvas plugin doesn't manage that class, and without it Athena would show the toggler in its filled, open state.

{% example %}
<nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Offcanvas navbar</a>
    <button class="navbar-toggler collapsed" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasNavbar" aria-controls="offcanvasNavbar" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="offcanvas offcanvas-end" tabindex="-1" id="offcanvasNavbar" aria-labelledby="offcanvasNavbarLabel">
      <div class="offcanvas-header">
        <h5 class="offcanvas-title" id="offcanvasNavbarLabel">Menu</h5>
        <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
      </div>
      <div class="offcanvas-body">
        <ul class="navbar-nav justify-content-end flex-grow-1">
          <li class="nav-item">
            <a class="nav-link active" aria-current="page" href="#">Home</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="#">Link</a>
          </li>
        </ul>
      </div>
    </div>
  </div>
</nav>
{% endexample %}
