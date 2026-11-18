---
layout: docs
title: Code
description: Documentation and examples for displaying inline and multiline blocks of code with Athena.
tags: content
---

Styles for inline code snippets and longer, multiline blocks of code. All of the elements on this page use Roboto Mono, the brand's monospace face. Use `.font-monospace` to apply the same face to other text, such as data or specifications.


## Contents

{:toc}


## Inline code

Wrap inline snippets of code with `<code>`. Be sure to escape HTML angle brackets.

{% example %}
For example, <code>&lt;section&gt;</code> should be wrapped as inline.
{% endexample %}


## Code blocks

Use `<pre>`s for multiple lines of code. Again, escape any angle brackets in the code for proper rendering.

v1's `.pre-scrollable` class was removed in Bootstrap 5. To limit the height of a long block, set a `max-height` and add `.overflow-y-auto`. Add `tabindex="0"` so keyboard users can scroll it.

{% example %}
<pre><code>&lt;p&gt;Sample text here...&lt;/p&gt;
&lt;p&gt;And another line of sample text here...&lt;/p&gt;
</code></pre>
{% endexample %}

{% highlight 'html' %}
<pre class="overflow-y-auto" style="max-height: 350px;" tabindex="0"><code>...</code></pre>
{% endhighlight %}


## Variables

For indicating variables use the `<var>` tag.

{% example %}
<var>y</var> = <var>m</var><var>x</var> + <var>b</var>
{% endexample %}


## User input

Use the `<kbd>` to indicate input that is typically entered via keyboard.

{% example %}
To switch directories, type <kbd>cd</kbd> followed by the name of the directory.<br>
To edit settings, press <kbd><kbd>ctrl</kbd> + <kbd>,</kbd></kbd>
{% endexample %}


## Sample output

For indicating sample output from a program use the `<samp>` tag.

{% example %}
<samp>This text is meant to be treated as sample output from a computer program.</samp>
{% endexample %}
