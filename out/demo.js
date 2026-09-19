
'use strict';
const STORAGE_KEY = 'business-onboarding:landing:v2';
const DEFAULT_STATE = Object.freeze({ threshold: 8, tone: 'warm', version: 1, saved: false });
let state = { ...DEFAULT_STATE }, storageAvailable = true, activeTask = 'reply', toastTimer, lastFocused;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
function normalize(s) {
  if (!s || typeof s !== 'object' || Array.isArray(s)) return { ...DEFAULT_STATE };
  return { threshold: [6,8,12].includes(s.threshold) ? s.threshold : 8, tone: s.tone === 'direct' ? 'direct' : 'warm', version: Number.isInteger(s.version) && s.version > 0 && s.version < 1000000 ? s.version : 1, saved: s.saved === true };
}
function readState() {
  try { const text=localStorage.getItem(STORAGE_KEY); return text ? normalize(JSON.parse(text)) : {...DEFAULT_STATE}; }
  catch (_) { storageAvailable=false; return {...DEFAULT_STATE}; }
}
function persist(next) {
  state=normalize(next);
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); storageAvailable=true; }
  catch (_) { storageAvailable=false; }
}
function notify(message) {
  clearTimeout(toastTimer); $('#toast').textContent=message; $('#toast').classList.add('visible');
  toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),4500);
}
function sampleReply() {
  const warm=state.tone==='warm';
  const intro=warm ? 'Thanks for thinking of Alder Cup! Could you confirm the exact date for your group of 10 at 3 pm?' : 'Please confirm the exact date for your group of 10 at 3 pm.';
  const policy=10>=state.threshold ? `Groups of ${state.threshold} or more need staff approval, so your booking isn’t confirmed.` : 'Your group is below our staff-approval threshold, but we still need to check availability. Your booking isn’t confirmed.';
  return intro+'\n\n'+policy+(warm?' We can check the options with the team, but can’t promise a discount.':' We can’t promise a group discount.');
}
function samplePost() {
  return state.tone==='warm' ? 'Coffee, a cinnamon bun, and a little time for yourself.\n\nLatte CAD 5.50. Cinnamon bun CAD 4.00.\nAlder Cup.' : 'Alder Cup.\nLatte: CAD 5.50.\nCinnamon bun: CAD 4.00.';
}
function render() {
  $$('[data-threshold]').forEach(el=>el.textContent=state.threshold);
  $('#context-version').textContent='BRIEF V'+state.version;
  $('#source-policy').textContent=`Groups of ${state.threshold}+ require staff approval.`;
  $('#threshold').value=String(state.threshold); $('#tone').value=state.tone;
  $$('[data-task]').forEach(el=>el.setAttribute('aria-pressed', String(el.dataset.task===activeTask)));
  if(activeTask==='reply') {
    $('#request-label').textContent='The customer asks';
    $('#request-text').textContent='“Could our group of 10 come by next Friday around 3 pm? Do you have any group discounts?”';
    $('#before-text').textContent='Thanks for reaching out! We’d love to help. Please contact our team to discuss group bookings and any available offers.';
    $('#before-reason').textContent='The reply leaves out the booking policy and gives no clear next step. You still have to add those details.';
    $('#after-heading').textContent='A reply that uses your rules.';
    $('#after-text').textContent=sampleReply();
    $('#after-reason').textContent='Uses the group policy, '+(state.tone==='warm'?'keeps the tone warm':'keeps the wording direct')+', and checks what it doesn’t know. This is a draft. Nothing has been sent.';
  } else {
    $('#request-label').textContent='You ask';
    $('#request-text').textContent='“Write a short Instagram post about our latte and cinnamon bun.”';
    $('#before-text').textContent='Fuel your day with amazing coffee and delicious treats! Stop by for your next favourite pick-me-up. ☕';
    $('#before-reason').textContent='Without the product details or prices, this could be a post for any café.';
    $('#after-heading').textContent='A post with your prices and tone.';
    $('#after-text').textContent=samplePost();
    $('#after-reason').textContent='Uses the sample menu and your '+(state.tone==='warm'?'warm':'direct')+' writing style. No invented hours or promotions. This is a draft. Nothing has been posted.';
  }
  $('#save-status').textContent=state.saved
    ? (storageAvailable ? 'Saved in this browser · brief v'+state.version+'. Reload this page to check that the sample rules stay. This is not a live AI session.' : 'Applied for this page only. Browser storage is unavailable; reloading will lose these changes.')
    : (storageAvailable ? 'Only these fictional preferences can be saved in this browser. No account access.' : 'Browser storage is unavailable. You can still change the example in this page.');
}
function sampleBrief() {
  return `# Alder Cup Demo Cafe: sample business brief\n\nFictional business. Prepared for the Business Onboarding landing-page demo.\nThese are examples, not real customer or business records.\n\n## Business\nIndependent neighbourhood cafe.\n\n## Products and prices\n- Latte: CAD 5.50.\n- Oat milk substitution: CAD 0.75.\n- Cinnamon bun: CAD 4.00.\nSource: fictional sample-menu.md.\n\n## Voice\n${state.tone==='warm'?'Warm, clear, short sentences.':'Brief, direct, short sentences.'}\nNo hype, invented testimonials or promotions.\nSource: fictional owner brief and demo preferences.\n\n## Owner rules\n- Groups of ${state.threshold} or more need staff approval.\n- Do not confirm a booking without checking availability.\n- No automatic discount offers. Ask staff about any actual options.\n- Ask for an exact calendar date when a request says “next Friday.”\nSource: fictional owner-rules.md; demo rule version ${state.version}.\n\n## Unknowns\n- Opening hours.\n- Live availability and booking capacity.\n- Any actual group discount arrangement.\nDo not infer these from the absence of data.\n\n## Working boundary\nUse the brief for drafts. Review before any external action. Nothing has been sent, posted or booked. A real system would need runtime permissions and source validation.\n\n## Example task\nDraft a reply to a group of 10 asking to visit next Friday at 3 pm and asking about group discounts. Use the rules above.\n\n## Illustrative action workflows\nThe following are fictional permission examples, not active account permissions.\n- Confirm an already verified repeat order up to CAD 150 before tax using the approved email template. Check current order details and pickup slot.\n- Send the pickup SMS template only after a ready event, to a verified number with SMS opt-in.\n- Discounts, refunds, price edits, unclear recipients and changed booking times require the owner. A message permission does not grant a price-edit permission.\n- Record the sending tool result. An unknown or failed result is not a success.\nSource: fictional order-confirmations.md, pickup-notifications.md and discount-approvals.md.\n\n## Fictional order AC-1042\nMaya: maya@example.com; saved verified number ending 0186; SMS opt-in recorded.\n12 oat lattes at CAD 6.25 and 12 cinnamon buns at CAD 4.00: subtotal CAD 123.00 before tax.\nConfirmed pickup: September 25, 2026 at 9:30 am, side counter.\nSample ready event: 09:24. Requested 15% discount: CAD 18.45; proposed subtotal CAD 104.55 before tax.\nNo live order, delivery or connection is represented.\n\n## Status\nThis is a sample brief, not an installed skill pack. Saving preferences in a browser does not connect them to Codex or Claude.\n`;
}
async function copyText(text) {
  try { if(navigator.clipboard && window.isSecureContext) {await navigator.clipboard.writeText(text); return true;} } catch (_) {}
  const field=document.createElement('textarea'); field.value=text; field.style.cssText='position:fixed;opacity:0;left:0;top:0';field.setAttribute('aria-label','Temporary copy field');
  (document.querySelector('dialog[open]') || document.body).appendChild(field);const old=document.activeElement;field.focus();field.select();let ok=false;
  try {ok=document.execCommand('copy');} catch (_) {} field.remove(); if(old && typeof old.focus==='function')old.focus();return ok;
}
function downloadText(name, text) {
  const url=URL.createObjectURL(new Blob([text],{type:'text/markdown;charset=utf-8'})); const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1200);
}
$$('[data-task]').forEach(button=>button.addEventListener('click',()=>{activeTask=button.dataset.task;render();}));
$('#rules-form').addEventListener('submit',event=>{
  event.preventDefault();const next={threshold:Number($('#threshold').value),tone:$('#tone').value};
  const changed=!state.saved||next.threshold!==state.threshold||next.tone!==state.tone;
  persist({...state,...next,version:changed?state.version+1:state.version,saved:true});render();
  notify(storageAvailable?'Sample rules saved. Both examples now use this brief.':'Example updated for this page. Browser storage is unavailable.');
});
$('#reset-demo').addEventListener('click',()=>{try{localStorage.removeItem(STORAGE_KEY);}catch(_){}state={...DEFAULT_STATE};activeTask='reply';render();notify('Sample reset. Only this demo’s saved preferences were removed.');});
$$('[data-download]').forEach(button=>button.addEventListener('click',()=>downloadText('alder-cup-business-brief.md',sampleBrief())));
state=readState();render();
