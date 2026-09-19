'use strict';

async function copyVisibleText(target, status) {
  const element = document.querySelector(target);
  const text = 'value' in element ? element.value : element.textContent;
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = 'Copied. Paste it into your agent’s workspace.';
  } catch (_) {
    const range = document.createRange();
    range.selectNodeContents(element);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Text selected. Use your device’s Copy command.';
  }
}

document.querySelectorAll('[data-copy-target]').forEach(button => {
  button.addEventListener('click', () => copyVisibleText(button.dataset.copyTarget, document.querySelector('#copy-status')));
});

document.querySelectorAll('[data-file-tab]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-file-tab]').forEach(tab => tab.setAttribute('aria-pressed', String(tab === button)));
    document.querySelectorAll('[data-file-panel]').forEach(panel => panel.hidden = panel.id !== button.dataset.fileTab);
  });
});

const AGENT_GUIDES = Object.freeze({
  codex: {label:'Codex', note:'Open the starter folder in Codex and paste the prompt into that project. This is the starter’s first validation target.'},
  hermes: {label:'Hermes', note:'Make the starter folder readable in your Hermes workspace, then paste the prompt. Verify file access and each messaging channel in that environment; this starter path is not yet end-to-end tested.'},
  openclaw: {label:'OpenClaw', note:'Make the starter files available to your OpenClaw workspace, then paste the prompt. Verify the workspace, connected channels and send permissions; this starter path is not yet end-to-end tested.'}
});
function selectAgent(name) {
  const selected = Object.hasOwn(AGENT_GUIDES, name) ? name : 'codex';
  const guide = AGENT_GUIDES[selected];
  document.querySelectorAll('[data-agent]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.agent === selected)));
  document.querySelector('#agent-guide-note').textContent = guide.note;
  document.querySelector('#selected-agent-label').textContent = guide.label;
}
if (document.querySelector('#agent-guide-note')) {
  const agent = new URLSearchParams(window.location.search).get('agent');
  selectAgent(agent);
  document.querySelectorAll('[data-agent]').forEach(button => button.addEventListener('click', () => selectAgent(button.dataset.agent)));
}
