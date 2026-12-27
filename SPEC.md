# Spec: connection rescue

Status: proposal · Product: TensorPass app on Android and iPhone · Date: 27 December 2026

## Goal

A person whose sign in fails reaches an answer, by repairing the sign in or by using another account, without starting
over and without contacting support.

## Not in scope

- Fixing the crashes in issues 1245 and 1262. They ship first, on their own.
- A new onboarding flow.
- Any change to how the vault is encrypted or recovered.

## Rules for every rescue screen

1. The title says what happened, in one sentence, with no error code.
2. The first button is the most likely repair. If there is another way to an answer, it is the second button.
3. The question the person typed stays on the device until it is answered or they delete it.
4. A sign in that has not finished is never shown as “connecting” after it has failed.
5. A provider's security warning is never described as safe to ignore.
6. “Copy details for support” copies the failure code and the app version. It never copies an account, a key or the
   question.

## Failures

| Code | When | Title | First button | Second button |
| --- | --- | --- | --- | --- |
| `setting_off` | The provider says device code sign in is off | ChatGPT needs one setting turned on | I turned it on | Use another account |
| `not_finished` | The provider returned, but no account was stored | Gemini is not connected | Use another account | Try once more |
| `code_ended` | The code expired | That code ended | Get a new code | None |
| `browser_blocked` | Chrome denies access to apps on the device | Chrome is blocking TensorPass | Check again | Answer without the app |
| `not_installed` | The person comes back from the store and the app does not answer | Did the app install? | Ask without the app | Open the app |
| `signed_out` | The provider refuses a stored account | Claude signed you out | Sign in to Claude | Use another account |
| `password_lost` | The person taps “I forgot it” | Do you have your 12 recovery words? | I have them | I do not have them |
| `unknown` | Anything else | ChatGPT is not connected | Try once more | Use another account |

## Acceptance criteria

- Given a typed question, when any failure above happens and is repaired, then the question is still there and is sent
  with one tap.
- Given an expired code, when the person taps “Get a new code”, then they do not choose the provider again.
- Given a visible code, then the time left is visible too, and is available to a screen reader on request without being
  read out every second.
- Given a provider that has signed the person out, then the wallet and the chat both say so.
- Given “Erase and start again”, then the app asks for a second confirmation before it erases anything.
- Given a failure with no code of its own, then the `unknown` screen appears, never an empty one.
- Every screen works with the text size at its largest and in the app's five languages, including right to left.

## Order of work

1. `unknown`, `not_finished` and the saved question. This gives every failure a way forward.
2. `setting_off`, `code_ended` and `signed_out`.
3. `browser_blocked` and `not_installed`. These need the SDK as well as the app.
4. `password_lost`, after a security review.

## Questions to settle first

1. Do the ChatGPT and Gemini sign ins stay as they are? See issue 1290. (Founder)
2. Can the app tell “not installed” from “not answering” on Android? (Engineering)
3. May the saved question be kept if the wallet is locked or erased? (Security)
