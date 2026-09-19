'use strict';

(() => {
  const journey = document.querySelector('#journey');
  const buttons = [...document.querySelectorAll('[data-industry]')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const put = (name, value) => document.querySelectorAll('[data-story="' + name + '"]').forEach(node => { node.textContent = value; });
  function list(id, values, className = '') {
    const parent = document.querySelector(id);
    parent.replaceChildren(...values.map(value => {
      const item = document.createElement('li');
      item.textContent = value;
      if (className) item.className = className;
      return item;
    }));
  }
  function selectIndustry(key, navigate) {
    if (!Object.hasOwn(STORIES, key)) key = 'manufacturing';
    const story = storyFor(key);
    for (const field of ['company', 'task', 'person', 'channel', 'request', 'before', 'unknown', 'greeting', 'draft', 'closing', 'correction', 'saved', 'reuse', 'ready', 'label']) put(field, story[field]);
    list('#missing-facts', story.missing);
    list('#source-stack', story.sources, 'source-sheet');
    list('#other-uses', story.uses);
    const brief = document.querySelector('#brief-facts');
    brief.replaceChildren(...story.facts.map((fact, index) => {
      const row = document.createElement('div');
      const title = document.createElement('dt');
      const value = document.createElement('dd');
      const source = document.createElement('small');
      title.textContent = fact.label;
      value.textContent = fact.value;
      source.textContent = '[' + (index + 1) + '] ' + fact.source;
      value.append(source);
      row.append(title, value);
      return row;
    }));
    list('#draft-sources', story.sources);
    document.querySelector('#source-detail').textContent = story.facts.map((f, i) => '[' + (i + 1) + '] ' + f.source + '\n' + f.value).join('\n\n') + '\n\nStill unknown\n' + story.unknown;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.industry === key)));
    journey.hidden = false;
    document.querySelector('#chapter-nav').hidden = false;
    document.querySelector('#industry-current').hidden = false;
    document.querySelector('#choose-status').textContent = story.label + ' example selected.';
    const url = new URL(window.location.href);
    url.searchParams.set('industry', key);
    if (navigate) url.hash = 'problem';
    window.history.replaceState(null, '', url);
    if (navigate) {
      const heading = document.querySelector('#problem-title');
      heading.focus({ preventScroll: true });
      document.querySelector('#problem').scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    }
  }
  buttons.forEach(button => button.addEventListener('click', () => selectIndustry(button.dataset.industry, true)));
  document.querySelector('[data-begin-brief]').addEventListener('click', () => {
    document.querySelector('#onboarding-title').focus({ preventScroll: true });
  });
  const chapters = [...document.querySelectorAll('[data-chapter]')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const chapter = Number(entry.target.dataset.chapter);
        document.querySelector('#chapter-count').textContent = chapter === 0 ? 'YOUR BUSINESS' : String(chapter).padStart(2, '0') + ' / 05';
        document.querySelector('#chapter-name').textContent = entry.target.dataset.chapterName;
        document.querySelector('#story-progress').value = chapter;
        document.querySelector('#chapter-nav').hidden = chapter === 0 || journey.hidden;
        document.querySelector('#industry-current').hidden = chapter === 0 || journey.hidden;
        document.querySelectorAll('#chapter-nav a').forEach(link => {
          if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'step');
          else link.removeAttribute('aria-current');
        });
        entry.target.classList.add('in-view');
      }
    }, { rootMargin: '-22% 0px -38% 0px', threshold: 0 });
    chapters.forEach(section => observer.observe(section));
  }
  // Direct links keep the story usable; unrecognized values never enter markup.
  const params = new URLSearchParams(window.location.search);
  if (params.has('industry') || window.location.hash && window.location.hash !== '#choose') {
    selectIndustry(params.get('industry'), false);
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant' }));
  }
})();
