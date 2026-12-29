/* Free anonymous counters (Abacus): scans, previews, signups. Add ?test to a URL to skip counting. */
(function () {
  var sent = {};
  window.cwsCount = function (key) {
    if (sent[key] || /[?&]test\b/.test(location.search)) return;
    sent[key] = true;
    try { fetch('https://abacus.jasoncameron.dev/hit/coffeewithsmiles.com/' + key, { keepalive: true, mode: 'cors' }).catch(function () {}); } catch (e) {}
  };
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('#play-preview')) window.cwsCount('previews');
  }, true);
})();
