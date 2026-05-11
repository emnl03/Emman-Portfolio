(() => {
  const modal = document.querySelector('[data-project-modal]');
  if (!modal) return;

  const init = () => {
    const backdrop = modal.querySelector('[data-project-modal-backdrop]');
    const closeBtn = modal.querySelector('[data-project-modal-close]');
    const titleEl = modal.querySelector('[data-project-modal-title]');
    const descEl = modal.querySelector('[data-project-modal-description]');
    const stackEl = modal.querySelector('[data-project-modal-stack]');

    const stackChips = (stackRaw) => {
      const stack = String(stackRaw || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      if (!stackEl) return;
      stackEl.innerHTML = '';

      if (stack.length === 0) {
        stackEl.textContent = '—';
        return;
      }

      stack.forEach((item) => {
        const chip = document.createElement('span');
        chip.className = 'project-modal__chip';
        chip.textContent = item;
        stackEl.appendChild(chip);
      });
    };

    const setAriaOpen = (isOpen) => {
      modal.setAttribute('aria-hidden', String(!isOpen));
    };

    const openWithProject = (projectEl) => {
      const name = projectEl.getAttribute('data-project-name') || '';
      const description = projectEl.getAttribute('data-project-description') || '';
      const stack = projectEl.getAttribute('data-project-stack') || '';

      if (titleEl) titleEl.textContent = name;
      if (descEl) descEl.textContent = description;
      stackChips(stack);

      modal.classList.add('is-open');
      setAriaOpen(true);
      document.body.style.overflow = 'hidden';
    };

    const close = () => {
      modal.classList.remove('is-open');
      setAriaOpen(false);
      document.body.style.overflow = '';
    };

    // Click outside panel closes.
    if (backdrop) {
      backdrop.addEventListener('click', close);
    }

    // Close button.
    if (closeBtn) {
      closeBtn.addEventListener('click', close);
    }

    // Escape closes.
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        close();
      }
    });

    // Wire project cards.
    document.querySelectorAll('[data-project]').forEach((card) => {
      card.setAttribute('tabindex', card.getAttribute('tabindex') ?? '0');
      card.setAttribute('role', card.getAttribute('role') ?? 'button');
      card.setAttribute(
        'aria-label',
        card.getAttribute('data-project-name') || 'Open project details'
      );

      card.addEventListener('click', () => openWithProject(card));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openWithProject(card);
        }
      });
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

