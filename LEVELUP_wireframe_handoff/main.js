document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  if (!toggle) return;

  toggle.addEventListener('click', function () {
    var nav = this.closest('.global-nav');
    var isOpen = nav.classList.toggle('open');
    this.setAttribute('aria-expanded', String(isOpen));
    var label = this.querySelector('.nav-toggle-label');
    if (label) label.textContent = isOpen ? 'CLOSE' : 'MENU';
  });

  document.addEventListener('click', function (e) {
    var nav = document.querySelector('.global-nav');
    if (nav && nav.classList.contains('open') && !nav.contains(e.target)) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      var label = toggle.querySelector('.nav-toggle-label');
      if (label) label.textContent = 'MENU';
    }
  });
});
