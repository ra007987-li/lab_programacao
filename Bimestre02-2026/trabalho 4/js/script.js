document.addEventListener('DOMContentLoaded', () => {
  const accordionEl = document.getElementById('tratamentosAccordion');
  const btnExpandAll = document.getElementById('btnExpandAll');
  const btnCollapseAll = document.getElementById('btnCollapseAll');

  // 1. Navegação direta para itens do Accordion
  document.querySelectorAll('[data-open-accordion]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('data-open-accordion');
      const targetCollapse = document.getElementById(targetId);
      if (!targetCollapse) return;

      e.preventDefault();
      if (accordionEl) {
        accordionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      setTimeout(() => {
        const instance = window.bootstrap.Collapse.getOrCreateInstance(targetCollapse, { toggle: false });
        instance.show();
      }, 180);
    });
  });

  // 2. Expandir / Recolher todos os itens do Accordion
  if (btnExpandAll && accordionEl) {
    btnExpandAll.addEventListener('click', () => {
      accordionEl.querySelectorAll('.accordion-collapse').forEach((el) => {
        if (!el.classList.contains('show')) {
          el.classList.add('show');
          const trigger = document.querySelector(`[data-bs-target="#${el.id}"]`);
          if (trigger) {
            trigger.classList.remove('collapsed');
            trigger.setAttribute('aria-expanded', 'true');
          }
        }
      });
    });
  }

  if (btnCollapseAll && accordionEl) {
    btnCollapseAll.addEventListener('click', () => {
      accordionEl.querySelectorAll('.accordion-collapse').forEach((el) => {
        const instance = window.bootstrap.Collapse.getOrCreateInstance(el, { toggle: false });
        instance.hide();
      });
    });
  }

  // 3. Marca imagens locais como carregadas
  document.querySelectorAll('.photo-frame img').forEach((img) => {
    if (img.complete) {
      img.classList.add('photo-loaded');
    } else {
      img.addEventListener('load', () => img.classList.add('photo-loaded'));
    }
  });

  // 4. Animação suave ao entrar na tela
  const revealEls = document.querySelectorAll('.reveal-up');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
});
