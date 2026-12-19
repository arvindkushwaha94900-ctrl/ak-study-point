document.addEventListener('DOMContentLoaded', () => {
  // Current year
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Mobile menu
  const menu = document.getElementById('menuBtn');
  const nav = document.getElementById('nav');

  if (menu && nav) {
    menu.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
  }

  // Back to top
  const topBtn = document.getElementById('topBtn');

  if (topBtn) {
    window.addEventListener('scroll', () => {
      topBtn.style.display =
        window.scrollY > 350 ? 'block' : 'none';
    });

    topBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Study material search
  const search = document.getElementById('materialSearch');
  const list = document.getElementById('materialList');
  const noResults = document.getElementById('noResults');

  function filterMaterials() {
    if (!search || !list) return;

    const query = search.value.trim().toLowerCase();
    let count = 0;

    list.querySelectorAll('.material').forEach(item => {
      const content =
        (item.dataset.search || '') + ' ' + item.innerText;

      const visible = content.toLowerCase().includes(query);
      item.style.display = visible ? 'block' : 'none';

      if (visible) count++;
    });

    if (noResults) {
      noResults.classList.toggle('hidden', count !== 0);
    }
  }

  if (search) search.addEventListener('input', filterMaterials);

  const searchBtn = document.getElementById('searchBtn');
  if (searchBtn) {
    searchBtn.addEventListener('click', filterMaterials);
  }

  // Contact form: opens email application
  const form = document.getElementById('contactForm');

  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();

      const data = new FormData(form);
      const subject = encodeURIComponent('AK Study Point - Contact');
      const body = encodeURIComponent(
        'Name: ' + data.get('name') +
        '\nEmail: ' + data.get('email') +
        '\n\nMessage:\n' + data.get('message')
      );

      window.location.href =
        'mailto:?subject=' + subject + '&body=' + body;
    });
  }

  // Digital clock
  const clock = document.getElementById('clockDisplay');

  if (clock) {
    const updateClock = () => {
      clock.textContent = new Date().toLocaleTimeString('en-IN');
    };

    updateClock();
    setInterval(updateClock, 1000);
  }
});
