// Carousel content. Topic sourced from the reel: recording your workday locally
// and having an LLM turn the repeated work into a skill/automation.
// `*text*` inside a title renders in the accent colour.

const BRAND = {
  handle: '@yourhandle',   // <- swap for the real account handle
  keyword: 'RECALL',
};

const SLIDES = [
  {
    type: 'hook',
    eyebrow: 'REC · 24/7 · 100% LOCAL',
    title: 'Record your whole day. Let an LLM *delete the parts you keep repeating.*',
    body: 'The 8-step local setup: screen history → model → an agent that runs your loop for you.',
    cue: 'Swipe →',
  },
  {
    type: 'step',
    step: 1,
    title: 'Install the recorder',
    body: 'Screenpipe runs on your machine, not in a cloud. Capture is event-driven — it fires on app switches, typing and scrolling, so a month costs 5–10 GB, not a 24-hour video file.',
    code: 'npx screenpipe record',
  },
  {
    type: 'step',
    step: 2,
    title: 'Scope it before you hit record',
    body: 'Whitelist the apps that are actually work. Banking, DMs and your password manager get excluded at the OS level — enforced by permissions, not by asking a model nicely.',
  },
  {
    type: 'step',
    step: 3,
    title: 'Set retention on day one',
    body: 'Choose a rolling window — 30 days is plenty — and turn on encryption before there is anything worth losing. A memory you never prune stops being an asset.',
  },
  {
    type: 'step',
    step: 4,
    title: 'Then work a completely normal day',
    body: 'Do not perform for the recorder. The whole value sits in the boring loop you would never think to document, the one you run on autopilot without noticing.',
  },
  {
    type: 'step',
    step: 5,
    title: 'Plug the history into your model',
    body: 'Screenpipe exposes your history over MCP, so the model queries it directly instead of you pasting screenshots into a chat window.',
    code: 'claude mcp add screenpipe -- npx -y screenpipe-mcp@latest',
  },
  {
    type: 'step',
    step: 6,
    title: 'Ask for the pattern, not the recap',
    body: '“Summarise my day” hands you a diary. Ask the real question: what did I repeat three or more times this week, and what did each round cost me in minutes?',
  },
  {
    type: 'step',
    step: 7,
    title: 'Make it write the SOP',
    body: 'Take the most expensive loop and have the model draft it as a numbered checklist — every click, every field, every decision point. Run it by hand once to catch the step it guessed.',
  },
  {
    type: 'step',
    step: 8,
    title: 'Ship the SOP as a pipe',
    body: 'Pipes are scheduled agents written as markdown. Drop the checklist in, give it a trigger, and the loop stops being yours.',
    code: '~/.screenpipe/pipes/',
  },
  {
    type: 'cta',
    eyebrow: 'YOUR MOVE',
    title: "That's the *entire build.*",
    body: `Comment ${BRAND.keyword} and I'll send you the full guide — the permission template, the retention config, and the exact prompts from steps 6 and 7.`,
    keyword: BRAND.keyword,
    note: 'One word. That is the whole ask.',
  },
];

module.exports = { SLIDES, BRAND };
