// The prototype: seven reported failures, each as a short run of screens. All content is in CASES.
// A screen's `step` says how far the person is: 0 question, 1 account, 2 connected, 3 answered.

const QUESTION = 'Plan three dinners for this week.';

const pick = (name, to = 'fail') => ({
  step: 1, title: 'Connect your AI', text: `Your question is saved. ${name} answers it once you are connected.`,
  actions: [[`Sign in to ${name}`, to]],
});
const connected = (name) => ({
  step: 2, good: true, title: `${name} is connected`, text: 'Your question is still here.', question: true,
  actions: [['Get the answer', 'answer']],
});
const answer = (by) => ({
  step: 3, good: true, title: 'Your answer', question: true,
  text: 'Monday: lentils and rice. Wednesday: chicken and potato curry. Friday: vegetable noodles.',
  small: `Sample text. In the app, this comes from ${by}.`, actions: [],
});

const CASES = [
  {
    name: 'A setting is off in ChatGPT', code: 'setting_off', issues: [956],
    today: 'ChatGPT asked for a setting to be turned on. After turning it on, the person met a warning that names Codex CLI, with Continue disabled, and stopped there.',
    change: 'The app says which setting is needed and which name ChatGPT will show. It waits, and it offers another account.',
    limit: 'It does not tell anyone to click past a warning. Whether this sign in should stay at all is a decision for the founder (see issue 1290).',
    screens: {
      start: pick('ChatGPT'),
      fail: { step: 1, bad: true, title: 'ChatGPT needs one setting turned on', text: 'Device code sign in is off in your ChatGPT account.',
        list: ['In ChatGPT, open Settings, then Security.', 'Turn on device code sign in.', 'Come back here for a new code.'],
        small: 'ChatGPT will name “Codex CLI” in its message. If that worries you, stop and use another account.',
        actions: [['I turned it on', 'code'], ['Use another account', 'other']] },
      code: { step: 1, title: 'Enter this code in ChatGPT', code: 'DEMO-1234', timer: true, text: 'Time left before the code ends. You can get a new one at any time.',
        actions: [['I entered the code', 'ok'], ['Get a new code', 'code']] },
      other: { step: 1, title: 'Choose another account', text: 'Your question moves with you.', actions: [['Claude', 'ok2'], ['OpenRouter', 'ok3']] },
      ok: connected('ChatGPT'), ok2: connected('Claude'), ok3: connected('OpenRouter'), answer: answer('the account you connected'),
    },
  },
  {
    name: 'Google shows a different name', code: 'not_finished', issues: [837, 1646],
    today: 'On Android, the Gemini sign in was for “Google Antigravity”. Google warned the person, a page said the account was connecting, and it never did.',
    change: 'The app prepares the person for the name, and a sign in that does not finish says so instead of saying “connecting”.',
    limit: 'If Google shows a security warning, the app never advises ignoring it. It offers another account.',
    screens: {
      start: { step: 1, title: 'Before you go to Google', text: 'Google will show the name “Google Antigravity”, not TensorPass.',
        small: 'If you did not expect that name or do not trust it, choose another account.', actions: [['Continue to Google', 'fail'], ['Use another account', 'other']] },
      fail: { step: 1, bad: true, title: 'Gemini is not connected', text: 'Google did not finish the sign in. Nothing was saved, and your question is safe.',
        actions: [['Use another account', 'other'], ['Try Gemini once more', 'ok']] },
      other: { step: 1, title: 'Choose another account', text: 'Your question moves with you.', actions: [['ChatGPT', 'ok2'], ['Claude', 'ok3']] },
      ok: connected('Gemini'), ok2: connected('ChatGPT'), ok3: connected('Claude'), answer: answer('the account you connected'),
    },
  },
  {
    name: 'The sign in runs out of time', code: 'code_ended', issues: [1291],
    today: 'The code expired while the person was still signing in to Google. The panel said the sign in took too long and to start again.',
    change: 'The time left is visible, and a new code takes one tap without choosing the account again.',
    limit: 'It does not lengthen the code. The provider decides how long a code lives.',
    screens: {
      start: pick('ChatGPT', 'code'),
      code: { step: 1, title: 'Enter this code in ChatGPT', code: 'DEMO-1234', timer: true, text: 'Sign in to ChatGPT first, then enter the code.',
        actions: [['Let the time run out', 'fail'], ['I entered the code', 'ok']] },
      fail: { step: 1, bad: true, title: 'That code ended', text: 'You are probably signed in to ChatGPT now, so the next one is quicker.', actions: [['Get a new code', 'again']] },
      again: { step: 1, title: 'Enter the new code', code: 'DEMO-5678', timer: true, text: 'The first code no longer works.', actions: [['I entered the code', 'ok']] },
      ok: connected('ChatGPT'), answer: answer('ChatGPT'),
    },
  },
  {
    name: 'Chrome blocked the app', code: 'browser_blocked', issues: [1543, 1545],
    today: 'After the free answers end on Android, the invitation leaves out the line that says to tap Allow. After Block, it shows no way back.',
    change: 'The same help appears wherever the person meets the prompt, with a button that checks again.',
    limit: 'A site cannot undo a block by itself, so the steps stay with the person.',
    screens: {
      start: { step: 1, title: 'Chrome will ask one thing', text: 'It asks if this site may use other apps on your phone. That is how it reaches TensorPass. Tap Allow.', actions: [['Continue', 'fail']] },
      fail: { step: 1, bad: true, title: 'Chrome is blocking TensorPass', text: 'You can change this in Chrome.',
        list: ['Tap More, the three dots.', 'Open Site controls, then Permissions.', 'Allow “Apps on device”.'],
        actions: [['Check again', 'ok'], ['Answer without the app', 'other']] },
      other: { step: 1, title: 'Sign in on this page', text: 'You can use an OpenRouter account here, with no app.', small: 'This site keeps that sign in, in this browser.', actions: [['Sign in to OpenRouter', 'ok2']] },
      ok: connected('Your TensorPass app'), ok2: connected('OpenRouter'), answer: answer('the account you connected'),
    },
  },
  {
    name: 'The app cannot be installed', code: 'not_installed', issues: [1357],
    today: 'The chat button opened Google Play with no warning. The download never finished, so the person never tried the chat.',
    change: 'The page says an app is needed before it opens the store, and offers a way that needs no install.',
    limit: 'It cannot fix a store download.',
    screens: {
      start: { step: 1, title: 'TensorPass is a free app', text: 'It keeps your AI accounts on your phone. This button opens Google Play.', actions: [['Get the app', 'fail'], ['Ask without the app', 'other']] },
      fail: { step: 1, bad: true, title: 'Did the app install?', text: 'If the download is stuck, you can still get your answer.', actions: [['Ask without the app', 'other'], ['Open the app', 'ok']] },
      other: { step: 1, title: 'Sign in on this page', text: 'You can use an OpenRouter account here, with no app.', small: 'This site keeps that sign in, in this browser.', actions: [['Sign in to OpenRouter', 'ok2']] },
      ok: connected('Your TensorPass app'), ok2: connected('OpenRouter'), answer: answer('the account you connected'),
    },
  },
  {
    name: 'The provider signed them out', code: 'signed_out', issues: [1072],
    today: 'The chat said Claude had signed the person out. The wallet still showed Claude as connected, so there was nothing to tap.',
    change: 'The wallet and the chat say the same thing, and the message has the button.',
    limit: 'It does not prevent the sign out. Claude decides that.',
    screens: {
      start: { step: 1, bad: true, title: 'Claude signed you out', text: 'Sign in again to get this answer.', question: true, actions: [['Sign in to Claude', 'ok'], ['Use another account', 'other']] },
      other: { step: 1, title: 'Choose another account', text: 'Your question moves with you.', actions: [['ChatGPT', 'ok2'], ['Gemini', 'ok3']] },
      ok: connected('Claude'), ok2: connected('ChatGPT'), ok3: connected('Gemini'), answer: answer('the account you connected'),
    },
  },
  {
    name: 'They forgot the wallet password', code: 'password_lost', issues: [1563],
    today: 'The restore screen asked for 12 recovery words. It did not say where they were, or what to do without them.',
    change: 'The app says plainly what is lost and what is not, and lets the person begin again.',
    limit: 'It cannot recover the vault. Weakening that would break the promise that only the owner can open it.',
    screens: {
      start: { step: 1, title: 'Enter your password', text: 'It unlocks the AI accounts kept on this phone.', actions: [['I forgot it', 'fail']] },
      fail: { step: 1, bad: true, title: 'Do you have your 12 recovery words?', text: 'They are the only way to open this wallet again. TensorPass does not have a copy.', actions: [['I have them', 'ok'], ['I do not have them', 'over']] },
      over: { step: 1, title: 'You can start again', text: 'You sign in to your AI accounts once more and approve your sites again.', list: ['Your ChatGPT, Claude and Gemini accounts are not affected.', 'The old wallet on this phone is erased.'],
        actions: [['Erase and start again', 'ok2'], ['Go back', 'fail']] },
      ok: connected('Your wallet'), ok2: connected('ChatGPT'), answer: answer('the account you connected'),
    },
  },
];

const STEPS = ['Question', 'Account', 'Connected', 'Answer'];
const $ = (id) => document.getElementById(id);
let current = 0;
let at = 'start';
let clock;

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function drawLine(screen) {
  $('line').replaceChildren(...STEPS.map((name, index) => {
    const item = el('li', name);
    if (index < screen.step || screen.step === 3) item.className = 'done';
    else if (index === screen.step) item.className = screen.bad ? 'broken' : screen.good ? 'done' : 'here';
    if (index === screen.step) item.setAttribute('aria-current', 'step');
    return item;
  }));
}

function drawTimer() {
  let left = 600;
  const node = el('p', '10:00', 'timer');
  clock = setInterval(() => {
    left = Math.max(0, left - 1);
    node.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  }, 1000);
  return node;
}

// Copies what support needs and nothing about the person: no account, no key, no question.
function supportButton() {
  const button = el('button', 'Copy details for support', 'support');
  button.type = 'button';
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(`Failure: ${CASES[current].code}. App version: demo.`);
      button.textContent = 'Copied: failure code and app version';
    } catch {
      button.textContent = `Failure code: ${CASES[current].code}`;
    }
  };
  return button;
}

function drawScreen(moveFocus) {
  clearInterval(clock);
  const screen = CASES[current].screens[at];
  const box = $('screen');
  box.className = screen.bad ? 'bad' : screen.good ? 'good' : '';
  const title = el('h3', screen.title);
  title.tabIndex = -1;
  const parts = [title];
  if (screen.question) parts.push(el('p', QUESTION, 'question'));
  if (screen.code) parts.push(el('p', screen.code, 'code'));
  if (screen.timer) parts.push(drawTimer());
  parts.push(el('p', screen.text));
  if (screen.list) {
    const list = el(screen.title.includes('start again') ? 'ul' : 'ol');
    list.append(...screen.list.map((line) => el('li', line)));
    parts.push(list);
  }
  if (screen.small) parts.push(el('p', screen.small, 'small'));
  const actions = el('div', '', 'actions');
  screen.actions.forEach(([label, to]) => {
    const button = el('button', label);
    button.type = 'button';
    button.onclick = () => { at = to; drawScreen(true); };
    actions.append(button);
  });
  if (screen.bad) parts.push(supportButton());
  parts.push(actions);
  box.replaceChildren(...parts);
  drawLine(screen);
  if (moveFocus) title.focus({ preventScroll: true });
}

function drawNotes() {
  const { today, change, limit, issues } = CASES[current];
  const reports = el('p', 'Reported in ');
  issues.forEach((number, index) => {
    const link = el('a', `issue ${number}`);
    link.href = `https://github.com/tensorpass/aiconnect/issues/${number}`;
    reports.append(index ? ' and ' : '', link);
  });
  $('notes').replaceChildren(
    el('h2', 'What people reported'), el('p', today), reports,
    el('h2', 'What changes'), el('p', change),
    el('h2', 'What it does not do'), el('p', limit),
  );
}

function choose(index) {
  current = index;
  at = 'start';
  [...$('cases').children].forEach((button, place) => button.setAttribute('aria-pressed', String(place === index)));
  drawScreen(false);
  drawNotes();
}

$('cases').append(...CASES.map(({ name }, index) => {
  const button = el('button', name);
  button.type = 'button';
  button.onclick = () => choose(index);
  return button;
}));
$('restart').onclick = () => { at = 'start'; drawScreen(true); };
choose(0);
