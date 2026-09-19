'use strict';

// Fictional fixtures only. No provider client, account access, or send operation.
const WORKFLOW_EXAMPLES = Object.freeze({
  email: {
    title: 'Confirm Maya’s office order', channel: 'EMAIL', incoming: 'Maya · maya@example.com',
    request: 'Same order for Friday, September 25 at 9:30? 12 oat lattes and 12 cinnamon buns. Please confirm the total.',
    facts: '12 × CAD 6.25 + 12 × CAD 4.00 = CAD 123.00 before tax',
    checks: ['Matched order AC-1042 and Friday pickup slot', 'Read menu prices and the approved email template', 'Confirmed order status and CAD 150 permission limit'],
    rule: 'Confirmed repeat orders up to CAD 150 before tax may receive the approved confirmation email.',
    source: 'order-confirmations.md', status: 'Email sent', time: '09:14:08',
    message: 'Hi Maya, your 12 oat lattes and 12 cinnamon buns are confirmed for Friday, September 25 at 9:30 am. The subtotal is CAD 123.00 before tax. Collect at the side counter. We’ll text your saved number when it’s ready. Thanks, Alder Cup.',
    recipient: 'maya@example.com', result: 'Confirmation sent under the owner’s existing rule.',
    manual: 'Find the order. Check the pickup slot. Calculate the total. Write the email. Send it.'
  },
  sms: {
    title: 'Let Maya know her order is ready', channel: 'SMS', incoming: 'Order AC-1042 · ready event',
    request: 'The team marked Maya’s order ready at 09:24. Send the pickup update to her saved number.',
    facts: 'Status: ready · SMS opt-in: yes · verified number ending 0186',
    checks: ['Read the ready event for order AC-1042', 'Checked SMS consent and the saved customer number', 'Matched the approved pickup notification template'],
    rule: 'When an order is marked ready, send the pickup template to its verified, opted-in number.',
    source: 'pickup-notifications.md', status: 'SMS sent', time: '09:24:08',
    message: 'Hi Maya, your Alder Cup order AC-1042 is ready. Your 12 oat lattes and 12 cinnamon buns are waiting at the side counter. See you soon!',
    recipient: 'Saved number ending 0186', result: 'Pickup update sent using the owner’s approved template.',
    manual: 'Check the order status. Find the number. Check consent. Write the text. Send it.'
  },
  approval: {
    title: 'Review a discount request', channel: 'EMAIL', incoming: 'Maya · maya@example.com',
    request: 'Could you take 15% off this order? We’re ordering for the whole office.',
    facts: 'CAD 123.00 × 15% = CAD 18.45 · proposed subtotal CAD 104.55 before tax',
    checks: ['Matched Maya’s CAD 123.00 order', 'Calculated the requested discount without changing the order', 'Paused: price changes require the owner’s approval'],
    rule: 'Discounts are not covered by routine message permission. Ask the owner before offering one.',
    source: 'discount-approvals.md', status: 'Waiting for you', time: '09:18:12',
    message: 'Hi Maya, we can offer 15% off this order. That takes CAD 18.45 off the subtotal, bringing it to CAD 104.55 before tax. Your Friday, September 25 pickup at 9:30 am stays the same. Thanks, Alder Cup.',
    recipient: 'maya@example.com', result: 'Proposed email held for your decision. Nothing sent, no price change.',
    manual: 'Find the original price. Work out the discount. Decide whether to offer it. Reply.'
  }
});

function workflowView(scenario, mode, approved) {
  const item = WORKFLOW_EXAMPLES[scenario] || WORKFLOW_EXAMPLES.email;
  const waiting = scenario === 'approval' && !approved;
  const allowed = mode === 'with';
  return {
    ...item, scenario, mode,
    status: !allowed ? 'You handle the next steps' : waiting ? item.status : item.status === 'Waiting for you' ? 'Email sent after approval' : item.status,
    canApprove: allowed && waiting,
    sent: allowed && !waiting,
    message: allowed ? item.message : item.manual,
    result: !allowed ? 'Your agent needs the business facts, channel access and permission rules.' : scenario === 'approval' && approved ? 'This one example was approved. Its email is now marked sent in the simulation.' : item.result,
    checks: allowed ? item.checks : ['Business details: not supplied', 'Send permissions: not supplied', 'You look up the details and complete the task']
  };
}

document.querySelectorAll('[data-workflow]').forEach(root => {
  let scenario = 'email', mode = 'with', discountApproved = false;
  const field = name => root.querySelector('[data-wf="' + name + '"]');
  function renderWorkflow() {
    const view = workflowView(scenario, mode, discountApproved);
    root.dataset.mode = mode;
    root.dataset.scenario = scenario;
    root.dataset.sent = String(view.sent);
    root.querySelectorAll('[data-scenario]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.scenario === scenario)));
    root.querySelectorAll('[data-workflow-mode]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.workflowMode === mode)));
    ['title', 'channel', 'incoming', 'request', 'facts', 'rule', 'source', 'status', 'message', 'recipient', 'result'].forEach(key => field(key).textContent = view[key]);
    view.checks.forEach((text, i) => field('check' + i).textContent = text);
    root.querySelectorAll('[data-checkmark]').forEach(mark => mark.textContent = mode === 'with' ? '✓' : '○');
    field('permission').textContent = mode === 'without' ? 'NO OPERATING BRIEF' : scenario === 'approval' ? (discountApproved ? 'APPROVED FOR THIS EXAMPLE' : 'OWNER DECISION NEEDED') : 'PRE-APPROVED WORKFLOW';
    field('receipt').textContent = view.sent ? 'DEMO / ' + view.time + ' / SENT' : 'DEMO / NO SEND';
    field('output-label').textContent = mode === 'without' ? 'THE WORK STILL ON YOUR DESK' : view.canApprove ? 'PROPOSED EMAIL · NOT SENT' : 'MESSAGE TO THE CUSTOMER';
    root.querySelector('[data-approve-example]').hidden = !view.canApprove;
    root.querySelector('[data-reset-approval]').hidden = !(mode === 'with' && scenario === 'approval' && discountApproved);
  }
  root.querySelectorAll('[data-scenario]').forEach(button => button.addEventListener('click', () => {
    if (!Object.hasOwn(WORKFLOW_EXAMPLES, button.dataset.scenario)) return;
    scenario = button.dataset.scenario;
    renderWorkflow();
  }));
  root.querySelectorAll('[data-workflow-mode]').forEach(button => button.addEventListener('click', () => {
    if (!['with', 'without'].includes(button.dataset.workflowMode)) return;
    mode = button.dataset.workflowMode;
    renderWorkflow();
  }));
  root.querySelector('[data-approve-example]').addEventListener('click', () => {
    if (mode !== 'with' || scenario !== 'approval') return;
    discountApproved = true;
    renderWorkflow();
  });
  root.querySelector('[data-reset-approval]').addEventListener('click', () => {
    discountApproved = false;
    renderWorkflow();
  });
  renderWorkflow();
});
