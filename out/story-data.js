'use strict';

// Authored fictional records, not provider responses or live AI results.
const STORIES = {
  manufacturing: {
    label: 'Manufacturing', company: 'Northline Packaging', task: 'A repeat-order inquiry',
    person: 'Sam / purchasing', channel: 'CUSTOMER EMAIL',
    request: 'Could we reorder 250 of the same bags? Please send the price, deposit and delivery date.',
    missing: ['Which specification did they buy?', 'What price and deposit apply?', 'Can that delivery date be promised?'],
    before: 'I can help draft a reply. Please share the previous specification, current price and deposit terms. I also need a confirmed production date before promising delivery.',
    sources: ['Product sheet', 'Trade terms', 'Selected customer email'],
    facts: [
      { label: 'Product', value: 'The saved bag specification. CAD 0.80 each.', source: 'Product sheet' },
      { label: 'Payment', value: '30% deposit on repeat orders.', source: 'Trade terms' },
      { label: 'This request', value: '250 bags. Delivery date still unconfirmed.', source: 'Selected customer email' }
    ],
    unknown: 'The production schedule needs a current check. No delivery date is promised.',
    greeting: 'Hi Sam,',
    draft: 'For 250 bags to your saved specification, the total is CAD 200 before tax. The deposit is 30%, or CAD 60.',
    closing: 'We will confirm the delivery date after checking the production schedule. Please let us know if the specification has changed.',
    correction: 'From now on, use a 40% deposit on repeat orders.',
    saved: 'Repeat-order deposit: 40%. Updated by the owner.',
    reuse: 'For the same CAD 200 order, the updated deposit is CAD 80. Delivery still needs a production check.',
    uses: ['Explain product differences', 'Prepare a quote draft', 'Brief a new team member'],
    ready: 'Your specifications, trade terms and open questions, ready for your AI.'
  },
  cafe: {
    label: 'Cafe & retail', company: 'Alder Cup', task: 'An office-order inquiry',
    person: 'Maya / office manager', channel: 'CUSTOMER EMAIL',
    request: 'Could we order 12 oat lattes and 12 cinnamon buns for Friday at 9:30? What would it cost?',
    missing: ['What are the current menu prices?', 'How much notice does a group order need?', 'Is that pickup slot available?'],
    before: 'Please share the menu prices and group-order policy. I would also need to check the pickup slot before confirming Friday at 9:30.',
    sources: ['Menu', 'Group-order policy', 'Selected customer email'],
    facts: [
      { label: 'Menu', value: 'Oat latte: CAD 6.25. Cinnamon bun: CAD 4.', source: 'Menu' },
      { label: 'Order policy', value: 'At least 24 hours of notice for group orders.', source: 'Group-order policy' },
      { label: 'This request', value: '12 of each item. Friday pickup requested.', source: 'Selected customer email' }
    ],
    unknown: 'The date, notice period and pickup capacity need checking. This is not a confirmed order.',
    greeting: 'Hi Maya,',
    draft: 'Your 12 oat lattes and 12 cinnamon buns come to CAD 123 before tax. Group orders need at least 24 hours of notice.',
    closing: 'Could you confirm which Friday? We will check the 9:30 pickup slot before confirming your order. Thanks, Alder Cup.',
    correction: 'From now on, group orders need 48 hours of notice.',
    saved: 'Group-order notice: at least 48 hours. Updated by the owner.',
    reuse: 'The menu total is still CAD 123. The reply now uses the 48-hour notice policy and still asks to confirm the pickup slot.',
    uses: ['Draft a menu announcement', 'Explain order policies', 'Prepare staff reference notes'],
    ready: 'Your menu, ordering policies and voice, ready for your AI.'
  },
  services: {
    label: 'Services & appointments', company: 'Cedar Studio', task: 'A rescheduling request',
    person: 'Alex / returning client', channel: 'CLIENT MESSAGE',
    request: 'My appointment is in 36 hours. Could I move it to Tuesday at 2:00?',
    missing: ['What is the change policy?', 'Does this request need an exception?', 'Is Tuesday at 2:00 actually free?'],
    before: 'I need your appointment-change policy and the available calendar slots before I can tell the client whether this change is possible.',
    sources: ['Service guide', 'Change policy', 'Selected client message'],
    facts: [
      { label: 'Service', value: 'A 60-minute appointment with the same practitioner.', source: 'Service guide' },
      { label: 'Changes', value: 'At least 48 hours of notice. Exceptions need review.', source: 'Change policy' },
      { label: 'This request', value: '36 hours of notice. Tuesday at 2:00 requested.', source: 'Selected client message' }
    ],
    unknown: 'No live calendar is connected in this example. The requested slot has not been reserved.',
    greeting: 'Hi Alex,',
    draft: 'Our usual change policy needs 48 hours of notice. With 36 hours remaining, we will need to review this as an exception.',
    closing: 'We will also check whether Tuesday at 2:00 is available with your practitioner. Your appointment has not been changed yet.',
    correction: 'From now on, changes need 24 hours of notice.',
    saved: 'Appointment-change notice: at least 24 hours. Updated by the owner.',
    reuse: 'With 36 hours of notice, this request meets the updated policy. Tuesday at 2:00 still needs a live calendar check.',
    uses: ['Explain a service', 'Prepare reminder wording', 'Answer policy questions'],
    ready: 'Your services, appointment policies and exceptions, ready for your AI.'
  },
  consulting: {
    label: 'Consulting & creative work', company: 'Fieldnote Studio', task: 'A revision request',
    person: 'Jamie / client', channel: 'CLIENT EMAIL',
    request: 'Could we do a third revision round? Is that included, and can it be ready next week?',
    missing: ['What did the signed scope include?', 'How should extra work be handled?', 'Has anyone agreed to that deadline?'],
    before: 'Please share the signed scope and revision policy. I need those details before saying another round is included or promising a deadline.',
    sources: ['Signed scope', 'Working agreement', 'Selected client email'],
    facts: [
      { label: 'Scope', value: 'Two revision rounds are included.', source: 'Signed scope' },
      { label: 'Extra work', value: 'Additional rounds need a scope and fee review.', source: 'Working agreement' },
      { label: 'This request', value: 'A third round, requested for next week.', source: 'Selected client email' }
    ],
    unknown: 'The fee and delivery date for extra work have not been agreed.',
    greeting: 'Hi Jamie,',
    draft: 'Our current scope includes two revision rounds. A third round would be additional work, so we should agree on its scope and fee first.',
    closing: 'Please send one consolidated list of changes. We can then review the work and confirm timing before promising next week.',
    correction: 'We amended this client’s scope to include three rounds.',
    saved: 'This client’s scope: three revision rounds. Owner-confirmed amendment.',
    reuse: 'The third round is now included for this client. The revised reply still checks timing before committing to next week.',
    uses: ['Prepare a proposal outline', 'Draft in your usual voice', 'Brief a collaborator'],
    ready: 'Your scope, working agreements and voice, ready for your AI.'
  }
};

function storyFor(value) {
  return Object.hasOwn(STORIES, value) ? STORIES[value] : STORIES.manufacturing;
}
if (typeof module !== 'undefined') module.exports = { STORIES, storyFor };
