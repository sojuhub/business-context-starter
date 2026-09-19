'use strict';

async function copyVisibleText(target, status) {
  const element = document.querySelector(target);
  const text = 'value' in element ? element.value : element.textContent;
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = 'Copied. Paste it into your AI.';
  } catch (_) {
    if (typeof element.select === 'function') {
      element.focus();
      element.select();
    } else {
    const range = document.createRange();
    range.selectNodeContents(element);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    }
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
