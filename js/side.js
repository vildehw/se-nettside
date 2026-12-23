// Toppmeny som blir fast etter toppfeltet, og mobilmeny. Brukes av forsiden og undersidene.
(function () {
  var t = document.querySelector('.topp'), h = document.getElementById('top');
  var sjekk = function () {
    if (!t || !h) return;
    t.classList.toggle('fast', window.scrollY > h.offsetTop + h.offsetHeight);
  };
  window.addEventListener('scroll', sjekk, { passive: true });
  window.addEventListener('resize', sjekk);
  sjekk();

  var knapp = t && t.querySelector('.nav-toggle');
  if (!knapp) return;
  var nav = t.querySelector('.nav'), under = t.querySelector('.nav-under-knapp');
  var settUnder = function (apen) {
    if (!under) return;
    nav.classList.toggle('under-apen', apen);
    under.setAttribute('aria-expanded', apen ? 'true' : 'false');
  };
  if (under) under.addEventListener('click', function () { settUnder(!nav.classList.contains('under-apen')); });
  var sett = function (apen) {
    settUnder(apen);
    t.classList.toggle('apen', apen);
    knapp.setAttribute('aria-expanded', apen ? 'true' : 'false');
    knapp.setAttribute('aria-label', apen ? 'Lukk meny' : 'Åpne meny');
  };
  knapp.addEventListener('click', function () { sett(!t.classList.contains('apen')); });
  t.querySelectorAll('.nav a').forEach(function (a) { a.addEventListener('click', function () { sett(false); }); });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') sett(false); });
  document.addEventListener('click', function (ev) { if (!t.contains(ev.target)) sett(false); });
})();
