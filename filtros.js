const filters = document.querySelector('#filters');
const activities = [...document.querySelectorAll('[data-category]')];
const count = document.querySelector('#count');

function filterBy(selected) {
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
  for (const item of activities) {
    item.hidden = selected !== filters.firstElementChild &&
      item.dataset.category !== selected.textContent;
  }
  count.textContent = activities.filter(item => !item.hidden).length;
}

filters.hidden = false;
for (const button of filters.children) {
  button.addEventListener('click', () => filterBy(button));
}
