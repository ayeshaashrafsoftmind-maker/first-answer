# First Answer

**A product case study on the TensorPass app: what to build when connecting an AI account fails.**

By Ayesha Ashraf, 27 December 2026. This is an independent concept, not made by TensorPass.

[Open the prototype](https://ayeshaashrafsoftmind-maker.github.io/first-answer/) · [Read the spec](SPEC.md) · [See the data](issues.csv)

## The recommendation

Fix the two reported Android crashes first. Then build **connection rescue**: one screen for each known way a sign in
fails, with the next step, and the person's question kept until it is answered.

Build it before another onboarding tour. The app asks for an AI account before anything else, so a person who is
stuck there gets little from a better welcome.

## What the reports say

This study sorts all 285 issues that were open in
[tensorpass/aiconnect](https://github.com/tensorpass/aiconnect/issues) on 27 December 2026.

| Theme | Issues |
| --- | ---: |
| Chat, SDK, search, docs and tests | 144 |
| Setup for site owners | 44 |
| **Connect an account and stay connected** | **28** |
| Understand it and trust it first | 24 |
| Free answers | 17 |
| Languages and reading direction | 17 |
| Other parts of the app | 11 |

Three of these themes stand between a person and a first answer: connecting, trust and free answers. Together they hold
69 issues, about one in four.

Connecting is the largest of the three. These reports describe a person left with no clear next step:

| What goes wrong | Where the person is left | Reports |
| --- | --- | --- |
| The Android app closes when a provider is picked, or when a site is approved | Outside the app | [1262](https://github.com/tensorpass/aiconnect/issues/1262), [1245](https://github.com/tensorpass/aiconnect/issues/1245) |
| ChatGPT needs a setting, then names Codex CLI | At a disabled button | [956](https://github.com/tensorpass/aiconnect/issues/956) |
| Google names a product the person does not have | At “connecting”, for good | [837](https://github.com/tensorpass/aiconnect/issues/837) |
| The sign in code runs out | At the start | [1291](https://github.com/tensorpass/aiconnect/issues/1291) |
| Chrome blocks the app | At a prompt with no way back | [1543](https://github.com/tensorpass/aiconnect/issues/1543), [1545](https://github.com/tensorpass/aiconnect/issues/1545) |
| The app cannot be installed | In the store | [1357](https://github.com/tensorpass/aiconnect/issues/1357) |
| The provider signs the person out | At an account that looks connected | [1072](https://github.com/tensorpass/aiconnect/issues/1072) |
| The wallet password is forgotten | At a request for 12 words | [1563](https://github.com/tensorpass/aiconnect/issues/1563) |

## Why this and not something else

| Option | Decision | Reason |
| --- | --- | --- |
| Fix the Android crashes | **First** | No screen helps if the app closes. This is a repair, not a feature |
| Connection rescue | **Next** | Largest theme before a first answer, and none of the 26 reports read here covers the failures together |
| New onboarding | Later | Good proposals exist already: [629](https://github.com/tensorpass/aiconnect/issues/629), [994](https://github.com/tensorpass/aiconnect/issues/994), [1258](https://github.com/tensorpass/aiconnect/issues/1258), [1383](https://github.com/tensorpass/aiconnect/issues/1383) and [1671](https://github.com/tensorpass/aiconnect/issues/1671). Choose among them |
| One message for free answers | Later | Already gathered in [1428](https://github.com/tensorpass/aiconnect/issues/1428) |
| More help pages | Not now | A person who is stuck needs the step on the screen, not a page to look for |

## A decision that comes before the design

Two of the sign ins show the name of another product, Codex CLI or Google Antigravity, next to a security warning.
Issue [1290](https://github.com/tensorpass/aiconnect/issues/1290) asks for routes that the providers support.

The app should not train people to click past a warning. In this design, rescue explains the name in advance, never
advises ignoring a warning, and always offers another account. Whether to keep those two sign ins is for the founder to
decide, before any screen is built.

## How to tell if it works

The app sends TensorPass no usage data, so there is no funnel to watch. Use these instead:

1. **A weekly test with five new people.** How many reach a first answer in five minutes without help?
2. **Reports.** The number of “cannot connect” reports each week, from GitHub, support and store reviews.
3. **A reason the person chooses to send.** Each rescue screen offers “Copy details for support”: a failure code and the
   app version, with no account data.

Stop and rethink if people see the right rescue screen and still do not reach an answer.

## Limits of this study

- These are public reports, not a sample of users. Some come from people applying to work at
  TensorPass, and so does this study.
- Issues were sorted by title, and the descriptions of 26 were read. Another reader could sort some differently.
- No public store reviews were found to compare with.
- The prototype has not been tested with users, and the failures were not reproduced.
- Some reports are on older versions and may be fixed.

## In this repository

| File | What it is |
| --- | --- |
| `index.html`, `app.js`, `style.css` | The prototype. Open `index.html`; it needs no install |
| `SPEC.md` | The spec, ready to build from |
| `issues.csv` | Each issue, its theme, and whether the description or only the title was read |
