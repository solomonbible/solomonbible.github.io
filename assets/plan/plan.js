/* Finds a day's reading in the year already on the page, and prints the year. Nothing is saved or sent. */
(() => {
  const find = document.getElementById('cp-find'), months = [...document.querySelectorAll('.cp-month')], go = document.querySelector('.cp-print');
  if (!find || !months.length) return;
  const input = find.querySelector('input'), out = find.querySelector('output');
  const day = (y, m, d) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  const now = new Date(), today = day(now.getFullYear(), now.getMonth() + 1, now.getDate());
  function show(open) {
    const [y, m, d] = input.value.split('-').map(Number), li = y === 2027 && months[m - 1] && months[m - 1].querySelectorAll('li')[d - 1];
    for (const x of document.querySelectorAll('.cp-month li.on')) x.classList.remove('on');
    out.replaceChildren();
    const b = document.createElement('b'), s = document.createElement('span');
    if (!li) b.textContent = 'Choose a day in 2027';
    else {
      li.classList.add('on');
      if (open) months[m - 1].open = true;
      b.append(...li.lastElementChild.cloneNode(true).childNodes);
      s.textContent = new Date(y, m - 1, d).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    }
    out.append(b, s);
  }
  input.value = today >= '2027-01-01' && today <= '2027-12-31' ? today : '2027-01-01';
  input.addEventListener('change', () => show(true));
  let was = null;
  go.addEventListener('click', () => {
    was = months.map(m => m.open);
    months.forEach(m => { m.open = true; });
    document.documentElement.classList.add('cp-paper');
    window.print();
  });
  addEventListener('afterprint', () => {
    document.documentElement.classList.remove('cp-paper');
    if (was) months.forEach((m, i) => { m.open = was[i]; });
    was = null;
  });
  find.hidden = go.hidden = false;
  show(false);
})();
