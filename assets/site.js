(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const hero = document.querySelector('[data-hero]');
  if (hero) {
    const slides = [...hero.querySelectorAll('[data-hero-slide]')];
    const dots = [...hero.querySelectorAll('[data-hero-index]')];
    let current = 0;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const position = hero.querySelector('.hero-position');
    const playback = document.createElement('button');
    playback.type = 'button';
    playback.className = 'hero-playback';
    hero.querySelector('.hero-controls').append(playback);
    let paused = motion.matches;
    let focused = false;
    let pointerInteraction = false;
    let timer;
    const schedule = () => {
      window.clearTimeout(timer);
      const playing = !paused && !focused && !document.hidden;
      position.setAttribute('aria-live', playing ? 'off' : 'polite');
      playback.textContent = paused ? 'Play' : 'Pause';
      playback.setAttribute('aria-label', paused ? 'Start automatic slideshow' : 'Pause automatic slideshow');
      if (playing) timer = window.setTimeout(() => activate(current + 1), 6000);
    };
    const activate = index => {
      const next = (index + slides.length) % slides.length;
      if (next === current) { schedule(); return; }
      hero.querySelector('.hero-fade-out')?.remove();
      if (!motion.matches) {
        const outgoing = slides[current].cloneNode(true);
        outgoing.removeAttribute('data-hero-slide');
        outgoing.removeAttribute('aria-label');
        outgoing.setAttribute('aria-hidden', 'true');
        outgoing.inert = true;
        outgoing.classList.remove('is-entering');
        outgoing.classList.add('hero-fade-out');
        outgoing.addEventListener('animationend', () => outgoing.remove(), { once: true });
        hero.insertBefore(outgoing, hero.querySelector('.hero-controls'));
      }
      current = next;
      slides.forEach((slide, i) => { slide.hidden = i !== current; slide.classList.toggle('is-entering', i === current); });
      dots.forEach((dot, i) => dot.setAttribute('aria-pressed', String(i === current)));
      hero.querySelector('.hero-position').textContent = `${String(current + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
      schedule();
    };
    hero.querySelector('.hero-controls').hidden = false;
    dots.forEach((dot, i) => dot.addEventListener('click', () => activate(i)));
    hero.querySelector('.hero-previous').addEventListener('click', () => activate(current - 1));
    hero.querySelector('.hero-next').addEventListener('click', () => activate(current + 1));
    hero.querySelector('.hero-controls').addEventListener('keydown', event => {
      if (event.key === 'ArrowRight') { event.preventDefault(); activate(current + 1); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); activate(current - 1); }
    });
    playback.addEventListener('click', () => { paused = !paused; if (!paused) focused = false; schedule(); });
    hero.addEventListener('pointerdown', () => { pointerInteraction = true; focused = false; schedule(); });
    document.addEventListener('keydown', event => { if (event.key === 'Tab') pointerInteraction = false; });
    hero.addEventListener('focusin', () => { focused = !pointerInteraction; schedule(); });
    hero.addEventListener('focusout', event => { focused = !pointerInteraction && hero.contains(event.relatedTarget); schedule(); });
    document.addEventListener('visibilitychange', schedule);
    motion.addEventListener('change', event => { if (event.matches) paused = true; schedule(); });
    schedule();
  }
  document.querySelectorAll('[data-folds]').forEach(container => {
    const folds = [...container.querySelectorAll('details')];
    container.classList.add('is-enhanced');
    folds.forEach((fold, i) => {
      fold.open = i === 0;
      fold.querySelector('summary').addEventListener('click', event => {
        event.preventDefault();
        folds.forEach(item => { item.open = item === fold; });
      });
    });
  });
  document.querySelectorAll('[data-tabs]').forEach(container => {
    const tabs = [...container.querySelectorAll('[role="tab"]')];
    const panels = [...container.querySelectorAll('.tab-panel')];
    const activate = index => {
      tabs.forEach((tab, i) => { tab.setAttribute('aria-selected', String(i === index)); tab.tabIndex = i === index ? 0 : -1; });
      panels.forEach((panel, i) => { panel.hidden = i !== index; });
    };
    container.querySelector('.tab-list').hidden = false;
    container.querySelectorAll('.tab-fallback-title').forEach(title => { title.hidden = true; });
    panels.forEach(panel => { panel.setAttribute('role', 'tabpanel'); panel.tabIndex = 0; });
    activate(0);
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => activate(i));
      tab.addEventListener('keydown', event => {
        let next = i;
        if (event.key === 'ArrowRight') next = (i + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (i + tabs.length - 1) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else return;
        event.preventDefault(); activate(next); tabs[next].focus();
      });
    });
  });
  const toggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#main-navigation');
  const mobile = window.matchMedia('(max-width: 760px)');
  if (toggle && navigation) {
    toggle.hidden = false;
    const setMenu = (open, returnFocus = false) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.querySelector('span').textContent = open ? 'Close' : 'Menu';
      navigation.hidden = mobile.matches && !open;
      document.body.classList.toggle('menu-open', mobile.matches && open);
      if (returnFocus) toggle.focus();
    };
    setMenu(false);
    toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
    navigation.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', event => {
      if (toggle.getAttribute('aria-expanded') !== 'true' || !mobile.matches) return;
      if (event.key === 'Escape') { event.preventDefault(); setMenu(false, true); }
      if (event.key === 'Tab') {
        const links = [...navigation.querySelectorAll('a')];
        if (event.shiftKey && document.activeElement === toggle) { event.preventDefault(); links.at(-1).focus(); }
        else if (!event.shiftKey && document.activeElement === links.at(-1)) { event.preventDefault(); toggle.focus(); }
      }
    });
    document.addEventListener('click', event => {
      if (mobile.matches && !event.target.closest('.site-header')) setMenu(false);
    });
    mobile.addEventListener('change', () => setMenu(false));
  }

  const filterBar = document.querySelector('.filter-bar');
  if (filterBar) {
    filterBar.hidden = false;
    const cards = [...document.querySelectorAll('.portfolio .project-card')];
    const filters = [...filterBar.querySelectorAll('[data-filter]')];
    filters.forEach(button => button.addEventListener('click', () => {
      const category = button.dataset.filter;
      const isStatusFilter = [...document.querySelectorAll('[data-project-status]')].some(group => group.dataset.projectStatus === category);
      filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      let count = 0;
      cards.forEach(card => {
        card.hidden = isStatusFilter ? card.dataset.status !== category : category !== 'All' && category !== card.dataset.category;
        if (!card.hidden) count++;
      });
      let hasVisibleGroup = false;
      document.querySelectorAll('[data-project-group]').forEach(group => {
        const showCategoryHeading = category === 'All' && (group.hasAttribute('data-project-status') || group.hasAttribute('data-project-category'));
        group.hidden = ![...group.querySelectorAll('.project-card')].some(card => !card.hidden) && group.dataset.projectStatus !== category && group.dataset.projectCategory !== category && !showCategoryHeading;
        group.classList.toggle('is-first-visible', !group.hidden && !hasVisibleGroup);
        if (!group.hidden) hasVisibleGroup = true;
      });
      document.querySelector('.portfolio-grid').classList.toggle('is-filtered', category !== 'All');
      document.querySelector('#filter-count').textContent = `${count} ${count === 1 ? 'project' : 'projects'}`;
    }));
    filters[0]?.click();
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('reveal-in'); observer.unobserve(entry.target); }
      });
    }, { threshold: .12 });
    document.querySelectorAll('[data-reveal]').forEach(item => observer.observe(item));
  }

  const dialog = document.querySelector('.lightbox');
  if (dialog && typeof dialog.showModal === 'function') {
    const links = [...document.querySelectorAll('[data-lightbox]')];
    let current = 0;
    let opener;
    const show = index => {
      current = (index + links.length) % links.length;
      const photo = dialog.querySelector('img');
      photo.src = links[current].href;
      photo.alt = links[current].dataset.caption;
      dialog.querySelector('.lightbox-caption').textContent = links[current].dataset.caption;
      dialog.querySelector('.lightbox-counter').textContent = `Gallery · ${current + 1} of ${links.length}`;
    };
    const close = () => dialog.close();
    links.forEach((link, i) => link.addEventListener('click', event => {
      event.preventDefault();
      opener = link;
      show(i);
      dialog.showModal();
      document.body.classList.add('gallery-open');
      dialog.querySelector('[data-close]').focus();
    }));
    dialog.querySelector('[data-close]').addEventListener('click', close);
    dialog.querySelector('[data-prev]').addEventListener('click', () => show(current - 1));
    dialog.querySelector('[data-next]').addEventListener('click', () => show(current + 1));
    dialog.addEventListener('keydown', event => {
      if (event.key === 'ArrowRight') { event.preventDefault(); show(current + 1); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); show(current - 1); }
    });
    dialog.addEventListener('close', () => { document.body.classList.remove('gallery-open'); opener?.focus(); });
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close();
    });
  }

  const form = document.querySelector('#inquiry-form');
  if (form) {
    form.noValidate = true;
    const submit = form.querySelector('#review-inquiry');
    submit.type = 'submit';
    submit.disabled = false;
    const service = form.elements.service;
    const requested = new URLSearchParams(window.location.search).get('service');
    if ([...service.options].some(option => option.value === requested)) service.value = requested;
    const review = document.querySelector('#inquiry-review');
    const summary = document.querySelector('#form-errors');
    const inputs = ['name', 'email', 'phone', 'service', 'message'].map(name => form.elements[name]);
    const errorFor = input => {
      const value = input.value.trim();
      if (input.required && !value) return `Please ${input.name === 'service' ? 'select a service interest' : input.name === 'message' ? 'describe your project' : `enter your ${input.name === 'name' ? 'name' : 'email address'}`}.`;
      if (input.type === 'email' && input.validity.typeMismatch) return 'Please enter a valid email address, such as name@example.com.';
      if (input.name === 'message' && value.length < 20) return 'Please add a little more detail (at least 20 characters).';
      if (input.maxLength > 0 && value.length > input.maxLength) return `Please use no more than ${input.maxLength} characters.`;
      return '';
    };
    const validate = input => {
      const error = errorFor(input);
      document.querySelector(`#${input.id}-error`).textContent = error;
      input.setAttribute('aria-invalid', String(Boolean(error)));
      return !error;
    };
    inputs.forEach(input => input.addEventListener('input', () => {
      if (input.hasAttribute('aria-invalid')) validate(input);
      if (!summary.hidden) { const n = inputs.filter(field => errorFor(field)).length; summary.hidden = n === 0; if (n) summary.textContent = `Please check ${n} ${n === 1 ? 'field' : 'fields'} below.`; }
    }));
    let draft = [];
    form.addEventListener('submit', event => {
      event.preventDefault();
      const invalid = inputs.filter(input => !validate(input));
      if (invalid.length) {
        summary.hidden = false;
        summary.textContent = `Please check ${invalid.length} ${invalid.length === 1 ? 'field' : 'fields'} below.`;
        invalid[0].focus();
        return;
      }
      summary.hidden = true;
      draft = [['Name', form.elements.name.value.trim()], ['Email', form.elements.email.value.trim()], ['Phone', form.elements.phone.value.trim() || 'Not provided'], ['Service interest', service.selectedOptions[0].textContent], ['Project', form.elements.message.value.trim()]];
      const details = document.querySelector('#review-details');
      details.replaceChildren();
      draft.forEach(([label, value]) => {
        const term = document.createElement('dt'); term.textContent = label;
        const description = document.createElement('dd'); description.textContent = value;
        details.append(term, description);
      });
      form.hidden = true;
      review.hidden = false;
      review.focus();
    });
    document.querySelector('#edit-inquiry').addEventListener('click', () => { review.hidden = true; form.hidden = false; form.elements.name.focus(); });
    document.querySelector('#download-inquiry').addEventListener('click', () => {
      const text = `FDC DESIGNZ AND CONSTRUCTIONS\nProject inquiry draft\nPreview only. This inquiry has not been sent.\n\n${draft.map(([label, value]) => `${label}:\n${value}`).join('\n\n')}`;
      const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
      const download = document.createElement('a');
      download.href = url; download.download = 'fdc-project-inquiry.txt';
      document.body.append(download); download.click(); download.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }
})();
