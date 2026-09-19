'use strict';

const previewCopy = {
  with: {
    heading: 'Using your approved business brief',
    response: 'Thanks for thinking of Alder Cup! Could you confirm the exact date for your group of 10 at 3 pm?\n\nGroups of 8 or more need staff approval, so your booking isn’t confirmed. We can check with the team, but can’t promise a discount.',
    note: 'Knows the group rule. Leaves availability for staff to confirm.'
  },
  without: {
    heading: 'No business details attached',
    response: 'Thanks for reaching out! We’d love to help. Please contact our team to discuss group bookings and any available offers.',
    note: 'Friendly wording. You still need to add the policy and next step.'
  }
};

document.querySelectorAll('[data-preview-mode]').forEach(button => {
  button.addEventListener('click', () => {
    const mode = button.dataset.previewMode;
    const copy = previewCopy[mode];
    if (!copy) return;
    document.querySelectorAll('[data-preview-mode]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    document.querySelector('#workspace-demo').dataset.mode = mode;
    document.querySelector('#preview-heading').textContent = copy.heading;
    document.querySelector('#preview-response').textContent = copy.response;
    document.querySelector('#preview-note').textContent = copy.note;
    document.querySelector('#context-state').textContent = mode === 'with' ? '3 sources attached' : 'No sources attached';
  });
});

async function copyVisibleText(target, status) {
  const element = document.querySelector(target);
  const text = 'value' in element ? element.value : element.textContent;
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = 'Copied. Paste it into your Codex project.';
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
