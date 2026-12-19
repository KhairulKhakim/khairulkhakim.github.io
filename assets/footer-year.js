(function () {
  'use strict';

  const year = new Intl.DateTimeFormat('en', {
    year: 'numeric',
    timeZone: 'Asia/Jakarta'
  }).format(new Date());

  document.querySelectorAll('[data-current-year]').forEach(function (element) {
    element.textContent = year;
  });
})();
