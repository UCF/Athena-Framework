---
layout: docs
title: Forms
description: Examples and usage guidelines for form controls, form layouts, and custom forms.
tags: components
---

Athena provides form control styles, layout options, and custom components for creating a wide variety of forms.


## Contents

{:toc}


## Overview

Athena's form controls expand on [our reset form styles]({{ '/content/resets' | url }}#forms) with classes. Use these classes to opt into their customized displays for more consistent rendering across browsers and devices.

Remember, since Athena uses the HTML5 doctype, **all inputs must have a `type` attribute**.

{% example %}
<form>
  <div class="mb-3">
    <label for="exampleInputEmail1" class="form-label">Email address</label>
    <input type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp">
    <div id="emailHelp" class="form-text">We'll never share your email with anyone else.</div>
  </div>
  <div class="mb-3">
    <label for="exampleInputPassword1" class="form-label">Password</label>
    <input type="password" class="form-control" id="exampleInputPassword1">
  </div>
  <div class="mb-3">
    <label for="exampleSelect1" class="form-label">Example select</label>
    <select class="form-select" id="exampleSelect1">
      <option>1</option>
      <option>2</option>
      <option>3</option>
    </select>
  </div>
  <div class="mb-3">
    <label for="exampleTextarea" class="form-label">Example textarea</label>
    <textarea class="form-control" id="exampleTextarea" rows="3"></textarea>
  </div>
  <fieldset class="mb-3">
    <legend class="fs-6">Radio buttons</legend>
    <div class="form-check">
      <input class="form-check-input" type="radio" name="optionsRadios" id="optionsRadios1" value="option1" checked>
      <label class="form-check-label" for="optionsRadios1">Option one is this and that&mdash;be sure to include why it's great</label>
    </div>
    <div class="form-check">
      <input class="form-check-input" type="radio" name="optionsRadios" id="optionsRadios2" value="option2">
      <label class="form-check-label" for="optionsRadios2">Option two can be something else and selecting it will deselect option one</label>
    </div>
  </fieldset>
  <div class="mb-3 form-check">
    <input type="checkbox" class="form-check-input" id="exampleCheck1">
    <label class="form-check-label" for="exampleCheck1">Check me out</label>
  </div>
  <button type="submit" class="btn btn-primary">Submit</button>
</form>
{% endexample %}

Below is a list of the form control classes Athena supports. Additional documentation is available for each group.

| Classes | Used for |
| --- | --- |
| `.form-label` | Labels for form controls |
| `.form-control` | Textual inputs (`text`, `password`, `email`, `url`, `search`, `tel`, `number`, date and time types), textareas, and file inputs |
| `.form-control-color` | Color inputs, used with `.form-control` |
| `.form-control-search` | Athena's search input with a magnifying glass icon |
| `.form-select` | Select menus |
| `.form-check` | Checkboxes, radios, and switches |
| `.form-range` | Range inputs |
| `.form-floating` | Floating labels |
| `.form-text` | Help text |

v1's `.form-group`, `.form-inline`, `.form-control-label`, `.form-control-file`, `.form-control-static`, and the `.custom-*` form controls are not part of v2. The sections below show what replaces each one, and the [migration guide]({{ '/migration' | url }}) has the full mapping.


## Form controls

Give textual form controls such as `<input>`s and `<textarea>`s an upgrade with custom styles, sizing, focus states, and more.

**Athena differs from Bootstrap here:** controls get a little extra vertical padding so they line up with buttons, which use a thicker border. Inside a dark section (`data-bs-theme="dark"`, `.bg-secondary`, or `.bg-dark`), controls get a white border so they stay visible.

### Textual inputs

Here is `.form-control` applied to each textual HTML5 `<input>` `type`.

{% example %}
<div class="row mb-3">
  <label for="example-text-input" class="col-2 col-form-label">Text</label>
  <div class="col-10">
    <input class="form-control" type="text" value="Artisanal kale" id="example-text-input">
  </div>
</div>
<div class="row mb-3">
  <label for="example-search-input" class="col-2 col-form-label">Search</label>
  <div class="col-10">
    <input class="form-control" type="search" value="How do I shoot web" id="example-search-input">
  </div>
</div>
<div class="row mb-3">
  <label for="example-email-input" class="col-2 col-form-label">Email</label>
  <div class="col-10">
    <input class="form-control" type="email" value="knightro@example.com" id="example-email-input">
  </div>
</div>
<div class="row mb-3">
  <label for="example-url-input" class="col-2 col-form-label">URL</label>
  <div class="col-10">
    <input class="form-control" type="url" value="https://www.ucf.edu" id="example-url-input">
  </div>
</div>
<div class="row mb-3">
  <label for="example-tel-input" class="col-2 col-form-label">Telephone</label>
  <div class="col-10">
    <input class="form-control" type="tel" value="1-(555)-555-5555" id="example-tel-input">
  </div>
</div>
<div class="row mb-3">
  <label for="example-password-input" class="col-2 col-form-label">Password</label>
  <div class="col-10">
    <input class="form-control" type="password" value="hunter2" id="example-password-input">
  </div>
</div>
<div class="row mb-3">
  <label for="example-number-input" class="col-2 col-form-label">Number</label>
  <div class="col-10">
    <input class="form-control" type="number" value="42" id="example-number-input">
  </div>
</div>
<div class="row mb-3">
  <label for="example-datetime-local-input" class="col-2 col-form-label">Date and time</label>
  <div class="col-10">
    <input class="form-control" type="datetime-local" value="2011-08-19T13:45:00" id="example-datetime-local-input">
  </div>
</div>
<div class="row mb-3">
  <label for="example-date-input" class="col-2 col-form-label">Date</label>
  <div class="col-10">
    <input class="form-control" type="date" value="2011-08-19" id="example-date-input">
  </div>
</div>
<div class="row">
  <label for="example-time-input" class="col-2 col-form-label">Time</label>
  <div class="col-10">
    <input class="form-control" type="time" value="13:45:00" id="example-time-input">
  </div>
</div>
{% endexample %}

### Sizing

Set heights using classes like `.form-control-lg` and `.form-control-sm`. Set widths with [grid columns](#column-sizing).

{% example %}
<input class="form-control form-control-lg mb-2" type="text" placeholder=".form-control-lg" aria-label=".form-control-lg example">
<input class="form-control mb-2" type="text" placeholder="Default input" aria-label="default input example">
<input class="form-control form-control-sm" type="text" placeholder=".form-control-sm" aria-label=".form-control-sm example">
{% endexample %}

### Disabled

Add the `disabled` boolean attribute on an input to prevent user interactions and make it appear lighter.

{% example %}
<input class="form-control mb-2" type="text" placeholder="Disabled input" aria-label="Disabled input example" disabled>
<input class="form-control" type="text" value="Disabled readonly input" aria-label="Disabled input example" disabled readonly>
{% endexample %}

### Readonly

Add the `readonly` boolean attribute on an input to prevent modification of the input's value. Readonly inputs can still be focused and selected.

{% example %}
<input class="form-control" type="text" value="Readonly input here..." aria-label="readonly input example" readonly>
{% endexample %}

### Readonly plain text

To style `readonly` fields as plain text, use `.form-control-plaintext` (v1's `.form-control-static`). This removes the default field styling and keeps the correct margin and padding.

{% example %}
<div class="mb-3 row">
  <label for="staticEmail" class="col-sm-2 col-form-label">Email</label>
  <div class="col-sm-10">
    <input type="text" readonly class="form-control-plaintext" id="staticEmail" value="email@example.com">
  </div>
</div>
<div class="mb-3 row">
  <label for="inputPassword" class="col-sm-2 col-form-label">Password</label>
  <div class="col-sm-10">
    <input type="password" class="form-control" id="inputPassword">
  </div>
</div>
{% endexample %}

### File input

File inputs use `.form-control`. v1's `.form-control-file` and `.custom-file` are no longer needed, and there are no strings to translate: the browser provides the button text.

{% example %}
<div class="mb-3">
  <label for="formFile" class="form-label">Default file input example</label>
  <input class="form-control" type="file" id="formFile">
</div>
<div class="mb-3">
  <label for="formFileMultiple" class="form-label">Multiple files input example</label>
  <input class="form-control" type="file" id="formFileMultiple" multiple>
</div>
<div class="mb-3">
  <label for="formFileDisabled" class="form-label">Disabled file input example</label>
  <input class="form-control" type="file" id="formFileDisabled" disabled>
</div>
<div class="mb-3">
  <label for="formFileSm" class="form-label">Small file input example</label>
  <input class="form-control form-control-sm" id="formFileSm" type="file">
</div>
<div>
  <label for="formFileLg" class="form-label">Large file input example</label>
  <input class="form-control form-control-lg" id="formFileLg" type="file">
</div>
{% endexample %}

### Color

Add `.form-control-color` to a `.form-control` with `type="color"`.

{% example %}
<label for="exampleColorInput" class="form-label">Color picker</label>
<input type="color" class="form-control form-control-color" id="exampleColorInput" value="#edb80d" title="Choose your color">
{% endexample %}


## Select

Use `.form-select` on `<select>` menus. It replaces both v1's `.form-control` on selects and `.custom-select`, and styles only the initial appearance of the select; the browser still renders the option list.

{% example %}
<select class="form-select" aria-label="Default select example">
  <option selected>Open this select menu</option>
  <option value="1">One</option>
  <option value="2">Two</option>
  <option value="3">Three</option>
</select>
{% endexample %}

### Sizing

Use `.form-select-lg` and `.form-select-sm` to match the text input sizes.

{% example %}
<select class="form-select form-select-lg mb-3" aria-label="Large select example">
  <option selected>Open this select menu</option>
  <option value="1">One</option>
  <option value="2">Two</option>
  <option value="3">Three</option>
</select>

<select class="form-select form-select-sm" aria-label="Small select example">
  <option selected>Open this select menu</option>
  <option value="1">One</option>
  <option value="2">Two</option>
  <option value="3">Three</option>
</select>
{% endexample %}

The `multiple` and `size` attributes are supported.

{% example %}
<select class="form-select" multiple aria-label="Multiple select example">
  <option selected>Open this select menu</option>
  <option value="1">One</option>
  <option value="2">Two</option>
  <option value="3">Three</option>
</select>
{% endexample %}

### Disabled

Add the `disabled` boolean attribute on a select to give it a grayed-out appearance and remove pointer events.

{% example %}
<select class="form-select" aria-label="Disabled select example" disabled>
  <option selected>Open this select menu</option>
  <option value="1">One</option>
  <option value="2">Two</option>
  <option value="3">Three</option>
</select>
{% endexample %}


## Checks and radios

Checkboxes and radios use `.form-check`, which replaces v1's `.custom-control`, `.custom-checkbox`, and `.custom-radio`. The browser default inputs are replaced with consistent, custom-styled ones. Checkboxes are for selecting one or several options in a list, while radios are for selecting one option from many.

**The markup has changed from v1.** The `<input>` is now a sibling of its `<label>`, not nested inside it, and the two are linked with `id` and `for`. The `.form-check-label` class goes on the `<label>`, and the indicator and description `<span>`s from v1's custom controls are gone.

### Checks

{% example %}
<div class="form-check">
  <input class="form-check-input" type="checkbox" value="" id="checkDefault">
  <label class="form-check-label" for="checkDefault">
    Default checkbox
  </label>
</div>
<div class="form-check">
  <input class="form-check-input" type="checkbox" value="" id="checkChecked" checked>
  <label class="form-check-label" for="checkChecked">
    Checked checkbox
  </label>
</div>
{% endexample %}

### Indeterminate

Checkboxes can use the `:indeterminate` pseudo class when manually set with JavaScript. There is no HTML attribute for it.

{% example %}
<div class="form-check">
  <input class="form-check-input" type="checkbox" value="" id="checkIndeterminate">
  <label class="form-check-label" for="checkIndeterminate">
    Indeterminate checkbox
  </label>
</div>
<script>
  document.getElementById('checkIndeterminate').indeterminate = true;
</script>
{% endexample %}

### Disabled

Add the `disabled` attribute and the associated `<label>`s are automatically styled to match with a lighter color.

{% example %}
<div class="form-check">
  <input class="form-check-input" type="checkbox" value="" id="checkDisabled" disabled>
  <label class="form-check-label" for="checkDisabled">
    Disabled checkbox
  </label>
</div>
<div class="form-check">
  <input class="form-check-input" type="checkbox" value="" id="checkCheckedDisabled" checked disabled>
  <label class="form-check-label" for="checkCheckedDisabled">
    Disabled checked checkbox
  </label>
</div>
{% endexample %}

### Radios

{% example %}
<div class="form-check">
  <input class="form-check-input" type="radio" name="radioDefault" id="radioDefault1">
  <label class="form-check-label" for="radioDefault1">
    Default radio
  </label>
</div>
<div class="form-check">
  <input class="form-check-input" type="radio" name="radioDefault" id="radioDefault2" checked>
  <label class="form-check-label" for="radioDefault2">
    Default checked radio
  </label>
</div>
<div class="form-check">
  <input class="form-check-input" type="radio" name="radioDefault" id="radioDefault3" disabled>
  <label class="form-check-label" for="radioDefault3">
    Disabled radio
  </label>
</div>
{% endexample %}

### Switches

A switch has the markup of a checkbox but uses `.form-switch` to render a toggle switch. Add the `switch` attribute to the input so assistive technologies that support it announce it as a switch.

{% example %}
<div class="form-check form-switch">
  <input class="form-check-input" type="checkbox" role="switch" id="switchCheckDefault" switch>
  <label class="form-check-label" for="switchCheckDefault">Default switch checkbox input</label>
</div>
<div class="form-check form-switch">
  <input class="form-check-input" type="checkbox" role="switch" id="switchCheckChecked" checked switch>
  <label class="form-check-label" for="switchCheckChecked">Checked switch checkbox input</label>
</div>
<div class="form-check form-switch">
  <input class="form-check-input" type="checkbox" role="switch" id="switchCheckDisabled" disabled switch>
  <label class="form-check-label" for="switchCheckDisabled">Disabled switch checkbox input</label>
</div>
{% endexample %}

### Default (stacked)

By default, any number of checkboxes and radios that are immediate siblings will be vertically stacked and spaced with `.form-check`.

{% example %}
<div class="form-check">
  <input class="form-check-input" type="checkbox" value="" id="stackedCheck1">
  <label class="form-check-label" for="stackedCheck1">
    Option one is this and that&mdash;be sure to include why it's great
  </label>
</div>
<div class="form-check">
  <input class="form-check-input" type="checkbox" value="" id="stackedCheck2" disabled>
  <label class="form-check-label" for="stackedCheck2">
    Option two is disabled
  </label>
</div>
{% endexample %}

### Inline

Group checkboxes or radios on the same horizontal row by adding `.form-check-inline` to any `.form-check`.

{% example %}
<div class="form-check form-check-inline">
  <input class="form-check-input" type="checkbox" id="inlineCheckbox1" value="option1">
  <label class="form-check-label" for="inlineCheckbox1">1</label>
</div>
<div class="form-check form-check-inline">
  <input class="form-check-input" type="checkbox" id="inlineCheckbox2" value="option2">
  <label class="form-check-label" for="inlineCheckbox2">2</label>
</div>
<div class="form-check form-check-inline">
  <input class="form-check-input" type="checkbox" id="inlineCheckbox3" value="option3" disabled>
  <label class="form-check-label" for="inlineCheckbox3">3 (disabled)</label>
</div>
{% endexample %}

{% example %}
<div class="form-check form-check-inline">
  <input class="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio1" value="option1">
  <label class="form-check-label" for="inlineRadio1">1</label>
</div>
<div class="form-check form-check-inline">
  <input class="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio2" value="option2">
  <label class="form-check-label" for="inlineRadio2">2</label>
</div>
<div class="form-check form-check-inline">
  <input class="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio3" value="option3" disabled>
  <label class="form-check-label" for="inlineRadio3">3 (disabled)</label>
</div>
{% endexample %}

### Reverse

Put your checkboxes, radios, and switches on the opposite side with `.form-check-reverse`.

{% example %}
<div class="form-check form-check-reverse">
  <input class="form-check-input" type="checkbox" value="" id="reverseCheck1">
  <label class="form-check-label" for="reverseCheck1">
    Reverse checkbox
  </label>
</div>
<div class="form-check form-switch form-check-reverse">
  <input class="form-check-input" type="checkbox" role="switch" id="switchCheckReverse" switch>
  <label class="form-check-label" for="switchCheckReverse">Reverse switch checkbox input</label>
</div>
{% endexample %}

### Without labels

Omit the wrapping `.form-check` for checkboxes and radios that have no label text. Remember to still provide an accessible name (for instance, with `aria-label`).

{% example %}
<div>
  <input class="form-check-input" type="checkbox" id="checkboxNoLabel" value="" aria-label="Example checkbox without a visible label">
</div>
<div>
  <input class="form-check-input" type="radio" name="radioNoLabel" id="radioNoLabel1" value="" aria-label="Example radio without a visible label">
</div>
{% endexample %}

### Toggle buttons

To make checkboxes and radios look like buttons, use `.btn-check` on the input and `.btn` classes on the `<label>`. See [checkbox and radio buttons]({{ '/components/buttons' | url }}#checkbox-and-radio-buttons).


## Range

Create custom `<input type="range">` controls with `.form-range`.

{% example %}
<label for="range1" class="form-label">Example range</label>
<input type="range" class="form-range" id="range1">
{% endexample %}

Range inputs have implicit values for `min` and `max` (`0` and `100`). Set new values with the `min`, `max`, and `step` attributes.

{% example %}
<label for="range2" class="form-label">Example range</label>
<input type="range" class="form-range" min="0" max="5" step="0.5" id="range2">
{% endexample %}

{% example %}
<label for="disabledRange" class="form-label">Disabled range</label>
<input type="range" class="form-range" id="disabledRange" disabled>
{% endexample %}


## Search input

Athena's `.form-control-search` adds a magnifying glass icon to a search input. The icon is decorative and does not act as a submit button, so include a visible submit button or let the Enter key submit the form.

{% example %}
<label class="form-label" for="inputSearch1">Input with search icon</label>
<input type="search" class="form-control form-control-search" id="inputSearch1">
{% endexample %}


## Floating labels

Wrap a `.form-control` and its `<label>` in `.form-floating` to create a label that floats over the input. The `<input>` must come first, so its `:placeholder-shown` state can move the label.

A `placeholder` is required on each `<input>`, because floating labels rely on `:placeholder-shown`. The placeholder text itself is hidden, so the label must carry the field's name.

{% example %}
<div class="form-floating mb-3">
  <input type="email" class="form-control" id="floatingInput" placeholder="name@example.com">
  <label for="floatingInput">Email address</label>
</div>
<div class="form-floating">
  <input type="password" class="form-control" id="floatingPassword" placeholder="Password">
  <label for="floatingPassword">Password</label>
</div>
{% endexample %}

When a `value` is already set, the label floats automatically.

{% example %}
<div class="form-floating">
  <input type="email" class="form-control" id="floatingInputValue" placeholder="name@example.com" value="test@example.com">
  <label for="floatingInputValue">Input with value</label>
</div>
{% endexample %}

### Textareas

By default, a `<textarea>` with `.form-control` is the same height as an `<input>`. To set a custom height, use an inline `height` style or your own CSS. Don't use the `rows` attribute.

{% example %}
<div class="form-floating">
  <textarea class="form-control" placeholder="Leave a comment here" id="floatingTextarea" style="height: 100px"></textarea>
  <label for="floatingTextarea">Comments</label>
</div>
{% endexample %}

### Selects

Floating labels work with `.form-select`. The label is always shown in its floated state. Selects with `size` and `multiple` are not supported.

{% example %}
<div class="form-floating">
  <select class="form-select" id="floatingSelect" aria-label="Floating label select example">
    <option selected>Open this select menu</option>
    <option value="1">One</option>
    <option value="2">Two</option>
    <option value="3">Three</option>
  </select>
  <label for="floatingSelect">Works with selects</label>
</div>
{% endexample %}

### Readonly plain text

Floating labels also work with `.form-control-plaintext`.

{% example %}
<div class="form-floating">
  <input type="email" readonly class="form-control-plaintext" id="floatingEmptyPlaintextInput" placeholder="name@example.com" value="name@example.com">
  <label for="floatingEmptyPlaintextInput">Email address</label>
</div>
{% endexample %}

### Input groups

Place a `.form-floating` inside an `.input-group`.

{% example %}
<div class="input-group">
  <span class="input-group-text">@</span>
  <div class="form-floating">
    <input type="text" class="form-control" id="floatingInputGroup1" placeholder="Username">
    <label for="floatingInputGroup1">Username</label>
  </div>
</div>
{% endexample %}

### Layout

When working with the grid, place floating labels inside columns.

{% example %}
<div class="row g-2">
  <div class="col-md">
    <div class="form-floating">
      <input type="email" class="form-control" id="floatingInputGrid" placeholder="name@example.com" value="knightro@example.com">
      <label for="floatingInputGrid">Email address</label>
    </div>
  </div>
  <div class="col-md">
    <div class="form-floating">
      <select class="form-select" id="floatingSelectGrid">
        <option selected>Open this select menu</option>
        <option value="1">One</option>
        <option value="2">Two</option>
        <option value="3">Three</option>
      </select>
      <label for="floatingSelectGrid">Works with selects</label>
    </div>
  </div>
</div>
{% endexample %}


## Layout

Since Athena applies `display: block` and `width: 100%` to almost all form controls, forms stack vertically by default. Use spacing, grid, and flex utilities to vary this layout.

### Spacing between fields

v1's `.form-group` is gone. Use [margin utilities]({{ '/utilities/spacing' | url }}) such as `.mb-3` on a wrapper `<div>` (or `<fieldset>`) to space a label and control pairing.

{% example %}
<div class="mb-3">
  <label for="formGroupExampleInput" class="form-label">Example label</label>
  <input type="text" class="form-control" id="formGroupExampleInput" placeholder="Example input placeholder">
</div>
<div class="mb-3">
  <label for="formGroupExampleInput2" class="form-label">Another label</label>
  <input type="text" class="form-control" id="formGroupExampleInput2" placeholder="Another input placeholder">
</div>
{% endexample %}

### Form grid

Build more complex forms with the [grid]({{ '/layout/grid' | url }}). Use gutter classes such as `.g-3` to space columns and rows.

{% example %}
<form class="row g-3">
  <div class="col-md-6">
    <label for="inputEmail4" class="form-label">Email</label>
    <input type="email" class="form-control" id="inputEmail4">
  </div>
  <div class="col-md-6">
    <label for="inputPassword4" class="form-label">Password</label>
    <input type="password" class="form-control" id="inputPassword4">
  </div>
  <div class="col-12">
    <label for="inputAddress" class="form-label">Address</label>
    <input type="text" class="form-control" id="inputAddress" placeholder="4000 Central Florida Blvd">
  </div>
  <div class="col-12">
    <label for="inputAddress2" class="form-label">Address 2</label>
    <input type="text" class="form-control" id="inputAddress2" placeholder="Apartment, studio, or floor">
  </div>
  <div class="col-md-6">
    <label for="inputCity" class="form-label">City</label>
    <input type="text" class="form-control" id="inputCity">
  </div>
  <div class="col-md-4">
    <label for="inputState" class="form-label">State</label>
    <select id="inputState" class="form-select">
      <option selected>Choose...</option>
      <option>...</option>
    </select>
  </div>
  <div class="col-md-2">
    <label for="inputZip" class="form-label">Zip</label>
    <input type="text" class="form-control" id="inputZip">
  </div>
  <div class="col-12">
    <div class="form-check">
      <input class="form-check-input" type="checkbox" id="gridCheck">
      <label class="form-check-label" for="gridCheck">
        Check me out
      </label>
    </div>
  </div>
  <div class="col-12">
    <button type="submit" class="btn btn-primary">Sign in</button>
  </div>
</form>
{% endexample %}

### Horizontal form

Create horizontal forms by adding `.row` to wrapper elements and using `.col-*-*` classes to set the width of your labels and controls. Add `.col-form-label` to your `<label>`s so they're vertically centered with their controls.

For a `<legend>`, use `.col-form-label` and a padding utility such as `.pt-0` (v1's `.col-form-legend` is gone).

{% example %}
<form>
  <div class="row mb-3">
    <label for="inputEmail3" class="col-sm-2 col-form-label">Email</label>
    <div class="col-sm-10">
      <input type="email" class="form-control" id="inputEmail3">
    </div>
  </div>
  <div class="row mb-3">
    <label for="inputPassword3" class="col-sm-2 col-form-label">Password</label>
    <div class="col-sm-10">
      <input type="password" class="form-control" id="inputPassword3">
    </div>
  </div>
  <fieldset class="row mb-3">
    <legend class="col-form-label col-sm-2 pt-0">Radios</legend>
    <div class="col-sm-10">
      <div class="form-check">
        <input class="form-check-input" type="radio" name="gridRadios" id="gridRadios1" value="option1" checked>
        <label class="form-check-label" for="gridRadios1">
          First radio
        </label>
      </div>
      <div class="form-check">
        <input class="form-check-input" type="radio" name="gridRadios" id="gridRadios2" value="option2">
        <label class="form-check-label" for="gridRadios2">
          Second radio
        </label>
      </div>
      <div class="form-check">
        <input class="form-check-input" type="radio" name="gridRadios" id="gridRadios3" value="option3" disabled>
        <label class="form-check-label" for="gridRadios3">
          Third disabled radio
        </label>
      </div>
    </div>
  </fieldset>
  <div class="row mb-3">
    <div class="col-sm-10 offset-sm-2">
      <div class="form-check">
        <input class="form-check-input" type="checkbox" id="gridCheck1">
        <label class="form-check-label" for="gridCheck1">
          Example checkbox
        </label>
      </div>
    </div>
  </div>
  <button type="submit" class="btn btn-primary">Sign in</button>
</form>
{% endexample %}

Horizontal forms also support large and small labels and controls. Use `.col-form-label-lg` or `.col-form-label-sm` on the `<label>` to match the control size.

{% example %}
<div class="row mb-3">
  <label for="colFormLabelSm" class="col-sm-2 col-form-label col-form-label-sm">Email</label>
  <div class="col-sm-10">
    <input type="email" class="form-control form-control-sm" id="colFormLabelSm" placeholder="col-form-label-sm">
  </div>
</div>
<div class="row">
  <label for="colFormLabelLg" class="col-sm-2 col-form-label col-form-label-lg">Email</label>
  <div class="col-sm-10">
    <input type="email" class="form-control form-control-lg" id="colFormLabelLg" placeholder="col-form-label-lg">
  </div>
</div>
{% endexample %}

### Column sizing

Wrap inputs in grid columns, or any custom parent element, to enforce the widths you want.

{% example %}
<div class="row g-3">
  <div class="col-sm-7">
    <input type="text" class="form-control" placeholder="City" aria-label="City">
  </div>
  <div class="col-sm">
    <input type="text" class="form-control" placeholder="State" aria-label="State">
  </div>
  <div class="col-sm">
    <input type="text" class="form-control" placeholder="Zip" aria-label="Zip">
  </div>
</div>
{% endexample %}

### Inline forms

v1's `.form-inline` is gone. Use `.row-cols-*` with `.col-auto` (or flex utilities) to put a series of labels, controls, and buttons on a single row. `.g-3` adds gutters, and `.align-items-center` aligns the controls vertically.

Always include a `<label>` with each form control, even if you hide it visually with `.visually-hidden`.

{% example %}
<form class="row row-cols-lg-auto g-3 align-items-center">
  <div class="col-12">
    <label class="visually-hidden" for="inlineFormInputGroupUsername">Username</label>
    <div class="input-group">
      <div class="input-group-text">@</div>
      <input type="text" class="form-control" id="inlineFormInputGroupUsername" placeholder="Username">
    </div>
  </div>

  <div class="col-12">
    <label class="visually-hidden" for="inlineFormSelectPref">Preference</label>
    <select class="form-select" id="inlineFormSelectPref">
      <option selected>Choose...</option>
      <option value="1">One</option>
      <option value="2">Two</option>
      <option value="3">Three</option>
    </select>
  </div>

  <div class="col-12">
    <div class="form-check">
      <input class="form-check-input" type="checkbox" id="inlineFormCheck">
      <label class="form-check-label" for="inlineFormCheck">
        Remember me
      </label>
    </div>
  </div>

  <div class="col-12">
    <button type="submit" class="btn btn-primary">Submit</button>
  </div>
</form>
{% endexample %}

{% callout 'warning' %}
#### Alternatives to hidden labels
Assistive technologies such as screen readers will have trouble with your forms if you don't include a label for every input. You can hide labels with the `.visually-hidden` class. Other ways to give a control an accessible name include the `aria-label`, `aria-labelledby`, or `title` attribute. If none of these are present, assistive technologies may fall back to the `placeholder` attribute, but don't rely on `placeholder` in place of a label.
{% endcallout %}


## Help text

Block-level help text uses `.form-text`. Inline help text can use any inline HTML element and utility classes like `.text-body-secondary`.

{% callout 'warning' %}
#### Associating help text with form controls

Associate help text with its form control using the `aria-describedby` attribute. Assistive technologies, such as screen readers, will then announce the help text when the user focuses or enters the control.
{% endcallout %}

{% example %}
<label for="inputPassword5" class="form-label">Password</label>
<input type="password" id="inputPassword5" class="form-control" aria-describedby="passwordHelpBlock">
<div id="passwordHelpBlock" class="form-text">
  Your password must be 8-20 characters long, contain letters and numbers, and must not contain spaces, special characters, or emoji.
</div>
{% endexample %}

Inline text can use any typical inline HTML element (be it a `<span>`, `<small>`, or something else) with nothing more than the `.form-text` class.

{% example %}
<div class="row g-3 align-items-center">
  <div class="col-auto">
    <label for="inputPassword6" class="col-form-label">Password</label>
  </div>
  <div class="col-auto">
    <input type="password" id="inputPassword6" class="form-control" aria-describedby="passwordHelpInline">
  </div>
  <div class="col-auto">
    <span id="passwordHelpInline" class="form-text">
      Must be 8-20 characters long.
    </span>
  </div>
</div>
{% endexample %}


## Disabled forms

Add the `disabled` attribute to a `<fieldset>` to disable all the controls within. Browsers treat all native form controls (`<input>`, `<select>`, and `<button>` elements) inside a `<fieldset disabled>` as disabled, preventing both keyboard and mouse interactions.

{% example %}
<form>
  <fieldset disabled>
    <legend class="fs-6">Disabled fieldset example</legend>
    <div class="mb-3">
      <label for="disabledTextInput" class="form-label">Disabled input</label>
      <input type="text" id="disabledTextInput" class="form-control" placeholder="Disabled input">
    </div>
    <div class="mb-3">
      <label for="disabledSelect" class="form-label">Disabled select menu</label>
      <select id="disabledSelect" class="form-select">
        <option>Disabled select</option>
      </select>
    </div>
    <div class="mb-3">
      <div class="form-check">
        <input class="form-check-input" type="checkbox" id="disabledFieldsetCheck" disabled>
        <label class="form-check-label" for="disabledFieldsetCheck">
          Can't check this
        </label>
      </div>
    </div>
    <button type="submit" class="btn btn-primary">Submit</button>
  </fieldset>
</form>
{% endexample %}

{% callout 'warning' %}
#### Caveat about link functionality of `<a>`

If your form includes `<a class="btn">` elements, they only get `pointer-events: none` inside a disabled fieldset. As noted in [disabled state for buttons]({{ '/components/buttons' | url }}#disabled-state), keyboard users can still focus and activate these links. Disable them yourself with `tabindex="-1"` and JavaScript.
{% endcallout %}


## Validation

Give users valuable, actionable feedback with HTML5 form validation, using the browser's built-in behavior or custom styles and JavaScript.

v1's `.has-success`, `.has-warning`, and `.has-danger` parent classes, and `.form-control-feedback`, are gone. There is no warning state in v2.

### How it works

- Validation styles apply to `.form-control`, `.form-select`, and `.form-check` elements through two pseudo-classes, `:invalid` and `:valid`.
- Styles are scoped to a parent `.was-validated` class, usually on the `<form>`. Otherwise, any required field without a value would show as invalid when the page loads. Add `.was-validated` after the user tries to submit.
- To reset the appearance of the form (for example, after a dynamic form submission with AJAX), remove `.was-validated` from the `<form>`.
- As a fallback, `.is-invalid` and `.is-valid` can be used instead of the pseudo-classes for [server-side validation](#server-side). They don't require a `.was-validated` parent.
- Feedback messages use `.valid-feedback` and `.invalid-feedback`, placed as siblings after the control, or `.valid-tooltip` and `.invalid-tooltip` for tooltip-style messages.

### Custom styles

For custom validation messages, add the `novalidate` boolean attribute to your `<form>`. This turns off the browser's default feedback tooltips but still gives you access to the form validation APIs in JavaScript. When the form is submitted, the JavaScript below checks it and adds `.was-validated`.

{% example %}
<form class="row g-3 needs-validation" novalidate>
  <div class="col-md-4">
    <label for="validationCustom01" class="form-label">First name</label>
    <input type="text" class="form-control" id="validationCustom01" value="Mark" required>
    <div class="valid-feedback">
      Looks good!
    </div>
  </div>
  <div class="col-md-4">
    <label for="validationCustom02" class="form-label">Last name</label>
    <input type="text" class="form-control" id="validationCustom02" value="Otto" required>
    <div class="valid-feedback">
      Looks good!
    </div>
  </div>
  <div class="col-md-4">
    <label for="validationCustomUsername" class="form-label">Username</label>
    <div class="input-group has-validation">
      <span class="input-group-text" id="inputGroupPrepend">@</span>
      <input type="text" class="form-control" id="validationCustomUsername" aria-describedby="inputGroupPrepend" required>
      <div class="invalid-feedback">
        Please choose a username.
      </div>
    </div>
  </div>
  <div class="col-md-6">
    <label for="validationCustom03" class="form-label">City</label>
    <input type="text" class="form-control" id="validationCustom03" required>
    <div class="invalid-feedback">
      Please provide a valid city.
    </div>
  </div>
  <div class="col-md-3">
    <label for="validationCustom04" class="form-label">State</label>
    <select class="form-select" id="validationCustom04" required>
      <option selected disabled value="">Choose...</option>
      <option>...</option>
    </select>
    <div class="invalid-feedback">
      Please select a valid state.
    </div>
  </div>
  <div class="col-md-3">
    <label for="validationCustom05" class="form-label">Zip</label>
    <input type="text" class="form-control" id="validationCustom05" required>
    <div class="invalid-feedback">
      Please provide a valid zip.
    </div>
  </div>
  <div class="col-12">
    <div class="form-check">
      <input class="form-check-input" type="checkbox" value="" id="invalidCheck" required>
      <label class="form-check-label" for="invalidCheck">
        Agree to terms and conditions
      </label>
      <div class="invalid-feedback">
        You must agree before submitting.
      </div>
    </div>
  </div>
  <div class="col-12">
    <button class="btn btn-primary" type="submit">Submit form</button>
  </div>
</form>
<script>
  document.querySelectorAll('.needs-validation').forEach((form) => {
    form.addEventListener('submit', (event) => {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }

      form.classList.add('was-validated');
    }, false);
  });
</script>
{% endexample %}

When you use `.invalid-feedback` inside an input group, add `.has-validation` to the `.input-group` so its corners and borders render correctly.

### Browser defaults

If you don't need custom validation messages, leave out `novalidate` and the browser shows its own feedback when the form is submitted. Its appearance varies by browser and can't be styled with CSS.

### Server side

When you validate on the server, mark fields with `.is-invalid` and `.is-valid`. Link each invalid field to its feedback with `aria-describedby`, since the browser doesn't do this for you.

{% example %}
<form class="row g-3">
  <div class="col-md-6">
    <label for="validationServer01" class="form-label">First name</label>
    <input type="text" class="form-control is-valid" id="validationServer01" value="Mark" required>
    <div class="valid-feedback">
      Looks good!
    </div>
  </div>
  <div class="col-md-6">
    <label for="validationServerUsername" class="form-label">Username</label>
    <div class="input-group has-validation">
      <span class="input-group-text" id="inputGroupPrepend3">@</span>
      <input type="text" class="form-control is-invalid" id="validationServerUsername" aria-describedby="inputGroupPrepend3 validationServerUsernameFeedback" required>
      <div id="validationServerUsernameFeedback" class="invalid-feedback">
        Please choose a username.
      </div>
    </div>
  </div>
  <div class="col-md-6">
    <label for="validationServer04" class="form-label">State</label>
    <select class="form-select is-invalid" id="validationServer04" aria-describedby="validationServer04Feedback" required>
      <option selected disabled value="">Choose...</option>
      <option>...</option>
    </select>
    <div id="validationServer04Feedback" class="invalid-feedback">
      Please select a valid state.
    </div>
  </div>
  <div class="col-12">
    <div class="form-check">
      <input class="form-check-input is-invalid" type="checkbox" value="" id="invalidCheck3" aria-describedby="invalidCheck3Feedback" required>
      <label class="form-check-label" for="invalidCheck3">
        Agree to terms and conditions
      </label>
      <div id="invalidCheck3Feedback" class="invalid-feedback">
        You must agree before submitting.
      </div>
    </div>
  </div>
</form>
{% endexample %}

### Supported elements

Validation styles are available for the following form controls and components:

- `<input>`s and `<textarea>`s with `.form-control` (including up to one `.form-control` in input groups)
- `<select>`s with `.form-select`
- `.form-check`s

{% callout 'warning' %}
#### Conveying validation state to assistive technologies and colorblind users

Validation styles only give a visual, color-based indication of state, which is not conveyed to users of assistive technologies or to colorblind users. Always include a text message (as in the examples above) and link it to the control with `aria-describedby`. For invalid fields, also set `aria-invalid="true"` when you validate on the server.
{% endcallout %}
