(() => {
  const latestReleasePage = 'https://github.com/Sharon-ctl/Melora-Desk/releases/latest';

  const loadLatestRelease = async () => {
    const response = await fetch('/api/latest-release', { headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error(`Release lookup failed: ${response.status}`);
    const release = await response.json();
    if (!release.version || !release.installer || !release.portable || !release.release) {
      throw new Error('Latest release is missing a download asset');
    }

    document.querySelectorAll('[data-installer]').forEach((link) => {
      link.href = release.installer;
    });
    document.querySelectorAll('[data-portable]').forEach((link) => {
      link.href = release.portable;
    });
    document.querySelectorAll('[data-release]').forEach((link) => {
      link.href = release.release;
    });
    document.querySelectorAll('[data-version]').forEach((label) => {
      label.textContent = release.version;
    });
  };

  loadLatestRelease().catch(() => {
    // Keep the release page as a working fallback if Vercel or GitHub is unavailable.
    document.querySelectorAll('[data-installer], [data-portable], [data-release]').forEach((link) => {
      link.href = latestReleasePage;
    });
    document.querySelectorAll('[data-version]').forEach((label) => {
      label.textContent = 'latest release';
    });
  });

  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

  items.forEach((item) => observer.observe(item));
})();
