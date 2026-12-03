// Decides which npm dist-tag a release is published under, and refuses to
// publish a release whose tag, version and GitHub prerelease flag disagree.
//
//   2.0.0-alpha.1, 2.0.0-beta.2, 2.0.0-rc.1  -> next
//   2.0.0 (newer than the current latest)     -> latest
//   1.3.3 (older than the current latest)     -> latest-v1
//
// The last case keeps a patch to an older major version from replacing
// `latest`, which `npm install ucf-athena-framework` resolves to.
//
// Environment:
//   RELEASE_TAG         the git tag of the release, such as v2.0.0-alpha.1
//   RELEASE_PRERELEASE  'true' if the GitHub release is marked as a prerelease
//   NPM_LATEST          the version npm's `latest` dist-tag points to now, or
//                       empty if the package has never been published
//   GITHUB_OUTPUT       set by GitHub Actions; receives `dist-tag=<tag>`
//
// Run with --test to check the rules without publishing anything.

import { appendFileSync, readFileSync } from 'node:fs';

const SEMVER = /^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?$/;

function parse(version) {
  const match = SEMVER.exec(version);
  if (!match) {
    throw new Error(`"${version}" is not a valid version.`);
  }
  return {
    major: Number(match[1]),
    minor: Number(match[2]),
    patch: Number(match[3]),
    prerelease: match[4] || ''
  };
}

// Compares stable versions only; prereleases never reach this comparison.
function isNewer(a, b) {
  for (const part of ['major', 'minor', 'patch']) {
    if (a[part] !== b[part]) {
      return a[part] > b[part];
    }
  }
  return false;
}

export function distTag({ version, releaseTag, releasePrerelease, npmLatest }) {
  const parsed = parse(version);

  if (releaseTag !== `v${version}`) {
    throw new Error(`The release tag ${releaseTag} doesn't match package.json's version (${version}). Expected v${version}.`);
  }

  if (parsed.prerelease && !releasePrerelease) {
    throw new Error(`${version} is a prerelease version, but the GitHub release isn't marked as a prerelease. Mark it as a prerelease, or fix the version.`);
  }

  if (!parsed.prerelease && releasePrerelease) {
    throw new Error(`The GitHub release is marked as a prerelease, but ${version} is a stable version. Add a prerelease suffix (such as -beta.1) or unmark the release.`);
  }

  if (parsed.prerelease) {
    return 'next';
  }

  if (!npmLatest || isNewer(parsed, parse(npmLatest))) {
    return 'latest';
  }

  return `latest-v${parsed.major}`;
}

function test() {
  const cases = [
    [{ version: '2.0.0-alpha.1', releaseTag: 'v2.0.0-alpha.1', releasePrerelease: true, npmLatest: '1.3.2' }, 'next'],
    [{ version: '2.0.0-rc.1', releaseTag: 'v2.0.0-rc.1', releasePrerelease: true, npmLatest: '1.3.2' }, 'next'],
    [{ version: '2.0.0', releaseTag: 'v2.0.0', releasePrerelease: false, npmLatest: '1.3.2' }, 'latest'],
    [{ version: '1.3.3', releaseTag: 'v1.3.3', releasePrerelease: false, npmLatest: '1.3.2' }, 'latest'],
    [{ version: '1.3.3', releaseTag: 'v1.3.3', releasePrerelease: false, npmLatest: '2.0.0' }, 'latest-v1'],
    [{ version: '2.1.0', releaseTag: 'v2.1.0', releasePrerelease: false, npmLatest: '2.0.0' }, 'latest'],
    [{ version: '1.0.0', releaseTag: 'v1.0.0', releasePrerelease: false, npmLatest: '' }, 'latest'],
    [{ version: '2.0.0', releaseTag: 'v2.0.0', releasePrerelease: false, npmLatest: '2.0.0' }, 'latest-v2'],
    [{ version: '2.0.0-alpha.1', releaseTag: 'v2.0.0-alpha.1', releasePrerelease: false, npmLatest: '1.3.2' }, Error],
    [{ version: '2.0.0', releaseTag: 'v2.0.0', releasePrerelease: true, npmLatest: '1.3.2' }, Error],
    [{ version: '2.0.0', releaseTag: '2.0.0', releasePrerelease: false, npmLatest: '1.3.2' }, Error],
    [{ version: '2.0.0', releaseTag: 'v2.0.1', releasePrerelease: false, npmLatest: '1.3.2' }, Error]
  ];
  let failures = 0;

  for (const [input, expected] of cases) {
    let actual;
    try {
      actual = distTag(input);
    } catch {
      actual = Error;
    }
    const ok = actual === expected;
    failures += ok ? 0 : 1;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${input.releaseTag} (prerelease: ${input.releasePrerelease}, latest: ${input.npmLatest || 'none'}) -> ${actual === Error ? 'error' : actual}`);
  }

  process.exit(failures ? 1 : 0);
}

if (process.argv.includes('--test')) {
  test();
} else {
  const { version } = JSON.parse(readFileSync('package.json', 'utf8'));

  try {
    const tag = distTag({
      version,
      releaseTag: process.env.RELEASE_TAG,
      releasePrerelease: process.env.RELEASE_PRERELEASE === 'true',
      npmLatest: process.env.NPM_LATEST
    });

    console.log(`Publishing ${version} under the "${tag}" dist-tag.`);
    if (process.env.GITHUB_OUTPUT) {
      appendFileSync(process.env.GITHUB_OUTPUT, `dist-tag=${tag}\n`);
    }
  } catch (error) {
    console.log(`::error::${error.message}`);
    process.exit(1);
  }
}
