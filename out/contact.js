'use strict';
const CONTACT_EMAIL = 'business@sojulee.com';
function prepareInquiry(business, email, task) {
  return {
    subject: 'Business Onboarding: ' + business.replace(/[\r\n]+/g, ' '),
    body: 'Business: ' + business + '\nReply email: ' + (email || 'Use my sending address') + '\n\nHelp requested:\n' + task + '\n\nPlease let me know about starter access or next steps for guided setup.'
  };
}
function inquiryMailto(inquiry) {
  return 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(inquiry.subject) + '&body=' + encodeURIComponent(inquiry.body);
}
document.querySelector('#contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const business = document.querySelector('#contact-business').value.trim();
  const email = document.querySelector('#contact-email').value.trim();
  const task = document.querySelector('#contact-task').value.trim();
  if (!business || !task) return;
  const inquiry = prepareInquiry(business, email, task);
  document.querySelector('#contact-preview').value = inquiry.body;
  document.querySelector('#contact-mailto').href = inquiryMailto(inquiry);
  document.querySelector('#contact-result').hidden = false;
  document.querySelector('#contact-status').textContent = 'Nothing has been sent yet.';
  document.querySelector('#contact-preview').focus();
});
document.querySelector('#copy-contact').addEventListener('click', async () => {
  const field = document.querySelector('#contact-preview');
  const status = document.querySelector('#contact-status');
  try {
    await navigator.clipboard.writeText(field.value);
    status.textContent = 'Email copied. Paste it into your email app and send when ready.';
  } catch (_) {
    field.focus();
    field.select();
    status.textContent = 'Text selected. Use your device’s Copy command.';
  }
});
