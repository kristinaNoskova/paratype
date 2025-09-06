const initDropdowns = ()=>{
  document.querySelectorAll('.js-dropdown').forEach((dropdown) => {
    const toggle = dropdown.querySelector('.js-dropdown-toggle');
    const list = dropdown.querySelector('.js-dropdown-list');

    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      dropdown.classList.toggle('is-open');
    });

    list.addEventListener('click', (e) => {
      const link = e.target.closest('a');
      if (link) {
        e.preventDefault();
        const textEl = toggle.querySelector('.dropdown__text');
        if (textEl) {
          textEl.textContent = link.textContent;
        }
        dropdown.classList.remove('is-open');
      }
    });

    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target)) {
        dropdown.classList.remove('is-open');
      }
    });
  });
};

export {initDropdowns};
