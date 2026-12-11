/* Progressive enhancement: without JS, anchors and all guides remain visible. */
(() => {
  'use strict';
  const list = document.querySelector('.path-tabs');
  const tabs = Array.from(list.querySelectorAll('a'));
  const panels = tabs.map(tab => document.querySelector(tab.getAttribute('href')));
  if (panels.some(panel => !panel)) return;
  function select(index, focus = false) {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
    if (focus) tabs[index].focus();
  }
  list.setAttribute('role', 'tablist');
  tabs.forEach((tab, index) => {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panels[index].id);
    panels[index].setAttribute('role', 'tabpanel');
    panels[index].setAttribute('aria-labelledby', tab.id);
    panels[index].tabIndex = 0;
    tab.addEventListener('click', event => { event.preventDefault(); select(index); });
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== undefined) { event.preventDefault(); select(next, true); }
    });
  });
  document.body.classList.add('tabs-ready');
  const hashIndex = panels.findIndex(panel => '#' + panel.id === location.hash);
  select(hashIndex < 0 ? 0 : hashIndex);
})();
