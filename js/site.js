// Jean-Philippe Rivière — petit script du site (aucune dépendance).
// 1) menu sur mobile  2) bascule clair/foncé  3) visionneuse d'images pour les galeries (.gallery)

(function () {
  // ----- Menu mobile -----
  var sidebar = document.querySelector('.sidebar');
  var toggle = document.querySelector('.menu-toggle');
  if (sidebar && toggle) {
    toggle.addEventListener('click', function () {
      var open = sidebar.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // ----- Thème clair / foncé -----
  var root = document.documentElement;
  var themeBtn = document.querySelector('.theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var current = root.dataset.theme || 'light';
      var next = current === 'light' ? 'dark' : 'light';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  // ----- Visionneuse -----
  var galleries = document.querySelectorAll('.gallery');
  if (!galleries.length) return;

  var box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Image viewer');
  box.innerHTML =
    '<img alt="">' +
    '<button class="lb-close" aria-label="Close">&times;</button>' +
    '<button class="lb-prev" aria-label="Previous">&#10094;</button>' +
    '<button class="lb-next" aria-label="Next">&#10095;</button>' +
    '<div class="lb-count"></div>';
  document.body.appendChild(box);

  var img = box.querySelector('img');
  var count = box.querySelector('.lb-count');
  var items = [], index = 0, lastFocus = null;

  function show(i) {
    index = (i + items.length) % items.length;
    var a = items[index];
    img.src = a.getAttribute('href');
    img.alt = (a.querySelector('img') || {}).alt || '';
    count.textContent = (index + 1) + ' / ' + items.length;
  }
  function open(list, i) {
    items = list; lastFocus = document.activeElement;
    show(i);
    box.classList.add('open');
    box.querySelector('.lb-close').focus();
  }
  function close() {
    box.classList.remove('open');
    img.removeAttribute('src');
    if (lastFocus) lastFocus.focus();
  }

  galleries.forEach(function (g) {
    var links = Array.prototype.slice.call(g.querySelectorAll('a'));
    links.forEach(function (a, i) {
      a.addEventListener('click', function (e) { e.preventDefault(); open(links, i); });
    });
  });

  box.querySelector('.lb-close').addEventListener('click', close);
  box.querySelector('.lb-prev').addEventListener('click', function () { show(index - 1); });
  box.querySelector('.lb-next').addEventListener('click', function () { show(index + 1); });
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
})();
