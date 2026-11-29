(() => {
  function redirectLegacyCase() {
    const match = /^#case-([a-z]+)$/.exec(location.hash);
    if (!match) return;
    const key = ['vu','fit'].includes(match[1]) ? 'vufit' : match[1];
    const link = document.getElementById('product-' + key);
    if (link) location.replace(link.href);
  }
  redirectLegacyCase();
  window.addEventListener('hashchange', redirectLegacyCase);
})();
