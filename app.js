/* Global JS + jQuery interactions */
(function () {
  const $doc = $(document);

  // Set current year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile nav toggle
  const $toggle = $('.nav-toggle');
  const $nav = $('.primary-nav');
  $toggle.on('click', function () {
    const expanded = $(this).attr('aria-expanded') === 'true';
    $(this).attr('aria-expanded', String(!expanded));
    $nav.toggleClass('open');
  });

  // Smooth scroll for same-page links
  $doc.on('click', 'a[href^="#"]', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
      $nav.removeClass('open');
      $toggle.attr('aria-expanded', 'false');
    }
  });

  // Tabs logic
  const $tabs = $('.tab');
  const $panels = $('.tab-panel');
  $tabs.on('click', function () {
    const id = $(this).attr('aria-controls');
    $tabs.removeClass('active').attr('aria-selected', 'false');
    $(this).addClass('active').attr('aria-selected', 'true');

    // simple fade transition
    const $current = $panels.filter('.active');
    const $next = $('#' + id);
    if ($current[0] === $next[0]) return;
    $current.addClass('is-hiding');
    setTimeout(() => {
      $current.removeClass('active is-hiding').attr('hidden', true);
      $next.attr('hidden', false).addClass('active is-showing');
      setTimeout(() => $next.removeClass('is-showing'), 10);
    }, 150);
  });

  // Modal video
  const $modal = $('#video-modal');
  const $iframe = $('#video-frame');
  const openModal = (src) => {
    $iframe.attr('src', src);
    $modal.attr('aria-hidden', 'false').removeAttr('hidden');
  };
  const closeModal = () => {
    $modal.attr('aria-hidden', 'true').attr('hidden', true);
    $iframe.attr('src', '');
  };

  $doc.on('click', '.open-video', function () {
    const src = $(this).data('video');
    openModal(src);
  });
  $doc.on('click', '.modal-backdrop, .modal-close', closeModal);
  $doc.on('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

  // Simple fade-in on scroll
  const reveal = () => {
    document.querySelectorAll('[data-fade]').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 40) el.classList.add('in');
    });
  };
  window.addEventListener('scroll', reveal, { passive: true });
  window.addEventListener('load', reveal);
})();


