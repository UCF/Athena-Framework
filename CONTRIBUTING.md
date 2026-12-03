# Contributing to the Athena Framework

If you are a developer for UCF and want to contribute to the Athena Framework, we'd love to hear from you.  This document outlines the best ways to submit new ideas or inform us of bugs.

Please take a moment to review this document before submitting new issues or pull requests in order to make the contribution process easy and effective for everyone involved.


## Using the issue tracker

The [issue tracker](https://github.com/UCF/Athena-Framework/issues) in Github is the preferred channel for [bug reports](#bug-reports), [features requests](#feature-requests) and [submitting pull requests](#pull-requests).

Please do not use the issue tracker for personal support requests.  Our [Slack channel](https://ucf-wp.slack.com/messages/prj-athena-framework/) is the best place to get help with your project.


## Bug reports

A bug is a demonstrable problem that is caused by the code in the repository. Concise and thorough bug reports will help us fix reported problems more quickly and effectively.

### Before submitting a bug report
Please follow the instructions below **before** submitting a new bug report:

1. **Make sure your code is valid** &mdash; [validate your HTML](https://html5.validator.nu/) and review over our framework docs to ensure your problem isn't caused by a simple error in your own code.

2. **Use the GitHub issue search** &mdash; check if the issue has already been reported.

3. **Check if the issue has been fixed** &mdash; if you're not running the latest version of the Athena Framework, please check your code against Athena's `master` branch first (`master` will always contain the latest, stable framework code). If you are running the latest version, make sure the problem isn't already resolved in an upcoming [milestone](https://github.com/UCF/Athena-Framework/milestones).

4. **Isolate the problem** &mdash; ideally create a [reduced test case](https://css-tricks.com/reduced-test-cases/) and a live example of the bug.

### Submit a bug report
Assuming you've followed all of these steps and still have a valid bug report to submit, you can submit a new bug report by [creating a new issue in Github](https://github.com/UCF/Athena-Framework/issues/new).

Add a descriptive, understandable title and details about the bug in the description field. Please try to be as detailed as possible in your report. What steps will reproduce the issue? What browser(s) and OS experience the problem? Do other browsers show the bug differently? What would you expect to be the outcome? All these details will help us fix any potential bugs more quickly.

Example:

> Short and descriptive example bug report title
>
> A summary of the issue and the browser/OS environment in which it occurs. If
> suitable, include the steps required to reproduce the bug.
>
> 1. This is the first step
> 2. This is the second step
> 3. Further steps, etc.
>
> `<url>` - a link to the reduced test case
>
> Any other information you want to share that is relevant to the issue being
> reported. This might include the lines of code that you have identified as
> causing the bug, and potential solutions (and your opinions on their
> merits).


## Feature requests

We welcome new feature requests, but before submitting a new request, think carefully about whether said feature aligns with the [goals of the framework](https://ucf.github.io/Athena-Framework/about/) and with [UCF's brand](https://www.ucf.edu/brand/). We strongly encourage the discussion of new feature ideas in our Slack channel.

Please provide as much detail and context as possible to justify the inclusion of your idea in the framework. We reserve the right to deny feature requests when they don't align with the project's goals, or if said feature is already accomplishable with existing utilities/components.

You can submit a new feature request by [creating a new issue in Github](https://github.com/UCF/Athena-Framework/issues/new).


## Pull requests

**Please ask first** before embarking on any significant pull request (e.g. implementing features, refactoring code); otherwise you risk spending a lot of time working on something that Athena's maintainers might not want to merge into the project. Generally speaking, pull requests should be related to existing issues that have been acknowledged by Athena's maintainers.

All pull requests should remain focused in scope and avoid containing unrelated commits.

Please adhere to the [coding guidelines](#code-guidelines) used throughout the project (indentation, accurate comments, etc.). Code that does not adhere to these standards will not be merged into the project.

While we _do_ require minified CSS/JS to be included in any pull request that modifies those assets, **files in [`/dist/`](https://github.com/UCF/Athena-Framework/tree/master/dist) should not be edited directly!** Those files are automatically generated after running our gulp processing tasks. You should edit the source files in [`/src/`](https://github.com/UCF/Athena-Framework/tree/master/src) instead, then run any relevant gulp tasks to re-generate the `/dist/` files.

Similarly, when contributing to Athena's documentation, you should edit the documentation source files in
[the `/_docs/` directory](https://github.com/UCF/Athena-Framework/tree/master/_docs). **Do not edit any files in the `/docs/` directory, period.** The `/docs/` directory is generated and re-built automatically by Athena's maintainers whenever a new tag is published.

### How to submit a pull request

Adhering to the following process is the best way to submit a pull request:

1. [Fork](https://help.github.com/articles/fork-a-repo/) the project.
2. Clone your fork, and configure the remotes:

   ```bash
   # Clone your fork of the repo into the current directory
   git clone https://github.com/<your-username>/Athena-Framework.git
   # Navigate to the newly cloned directory
   cd Athena-Framework
   # Assign the original repo to a remote called "upstream"
   git remote add upstream https://github.com/UCF/Athena-Framework.git
   ```

3. If you cloned a while ago, get the latest changes from upstream:

   ```bash
   git checkout master
   git pull upstream master
   ```

4. Create a new topic branch to contain your feature, change, or fix.

    New branches **must** be branched off of the most recent existing `rc-*` branch (typically there will only be one open at a time), or off of `master` directly, if no `rc-*` branch exists.

    **Never create _any_ new branch from the `develop` branch**--`develop` exists solely for Athena's maintainers' usage and is considered a "dirty" branch. **Branches created from `develop` will not be merged into the project.**

   ```bash
   git checkout -b <topic-branch-name>
   ```

5. Commit your changes in logical chunks. Please provide helpful, readable commit messages (avoid nondescriptive messages such as "bugfix" or "minor change").

6. Locally merge the upstream `rc-*` or `master` branch (whichever you branched off of initially) into your topic branch:

   ```bash
   git merge --no-ff upstream master
   ```

7. Push your topic branch up to your fork:

   ```bash
   git push origin <topic-branch-name>
   ```

8. [Open a Pull Request](https://help.github.com/articles/about-pull-requests/)
    with a clear title and description against the branch your topic branch was initially branched off of.


## Code guidelines

### HTML

[Adhere to the mdo Code Guide.](http://codeguide.co/#html)

- Use tags and elements appropriate for an HTML5 doctype (e.g., self-closing tags).
- Use CDNs and HTTPS when referencing third-party JS. We don't use protocol-relative URLs in this case because they break when viewing the page locally via `file://`.
- Use [WAI-ARIA](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA) attributes in documentation examples to promote accessibility.

### CSS/Sass

Adhere to the [mdo Code Guide](http://codeguide.co/#css) for basic CSS formatting guidelines, except for what's noted below.

Use [CSS-Tricks' Sass Style Guide](https://css-tricks.com/sass-style-guide/) for Sass-specific features (e.g. order of extends, mixin inclusions, etc in a ruleset).

- Declaration order: declarations should be in alphabetical order. Stylelint enforces this and the rest of Athena's Sass conventions (see `.stylelintrc.json`); run `npx gulp scss-lint`.
- Selectors: all selectors in a ruleset should be on their own line.
- Brand values (colors, font stacks, corner radii) belong in `src/scss/_athena-tokens.scss` and nowhere else. Don't hard-code hex values in component or utility partials.
- Don't import Bootstrap files from Athena partials. Only `framework.scss` and `_config.scss` import Bootstrap; this keeps the eventual move to Bootstrap 6 and Sass modules contained.
- All generated color palettes and font sizes/weights should comply with [WCAG 2.1 AA contrast guidelines](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html) in their default state: 4.5:1 for body text, 3:1 for large text and interface components. Components and utilities with hover/focus/active states should comply whenever possible.
- Except in rare cases, don't remove default `:focus` styles (via e.g. `outline: none;`) without providing alternative styles. See [this A11Y Project post](https://www.a11yproject.com/posts/never-remove-css-outlines/) for more details.

### JS

- Write plain ES modules; Athena v2 has no jQuery dependency. Don't add one.
- 2 spaces (no tabs). ESLint enforces Athena's conventions (see `.eslintrc.json`); run `npx gulp es-lint`.
- Use Bootstrap's own plugins and APIs where they exist rather than reimplementing behavior, and keep Athena-specific modules in `src/js/athena/`.
