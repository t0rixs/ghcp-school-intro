const COUNTER_KEY = 'kamiyama-school-visitor-count';
const SESSION_KEY = 'kamiyama-school-visited-session';

function updateVisitorCounter() {
  const counterEls = document.querySelectorAll('.js-visitor-count, #visitor-count');
  if (counterEls.length === 0) return;

  const baseValue = Number(localStorage.getItem(COUNTER_KEY) || '19420');
  const alreadyCounted = sessionStorage.getItem(SESSION_KEY) === '1';
  const nextValue = alreadyCounted ? baseValue : baseValue + 1;

  if (!alreadyCounted) {
    localStorage.setItem(COUNTER_KEY, String(nextValue));
    sessionStorage.setItem(SESSION_KEY, '1');
  }

  counterEls.forEach((counterEl) => {
    counterEl.textContent = String(nextValue).padStart(6, '0');
  });
}

function sortNoticesByDate() {
  const list = document.querySelector('.js-sort-notices');
  if (!list) return;

  const items = Array.from(list.querySelectorAll('li'));
  items
    .sort((a, b) => {
      const aDate = String(a.getAttribute('data-date') || '').replaceAll('/', '-');
      const bDate = String(b.getAttribute('data-date') || '').replaceAll('/', '-');
      return new Date(bDate).getTime() - new Date(aDate).getTime();
    })
    .forEach((item) => list.appendChild(item));
}

function enableSmoothTopLink() {
  const links = document.querySelectorAll('.to-top a[href="#top"]');
  links.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

updateVisitorCounter();
sortNoticesByDate();
enableSmoothTopLink();
