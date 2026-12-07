// CICS 190G unit pages: make the "This week" checklist tickable, and remember
// the ticks in this browser (localStorage). Nothing leaves the browser.
(function () {
  var boxes = document.querySelectorAll('.course ul.task-list input[type="checkbox"]');
  var key = '190g:' + location.pathname;
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(key) || '{}'); } catch (e) {}
  boxes.forEach(function (box, i) {
    box.disabled = false;
    box.checked = !!saved[i];
    box.closest('li').classList.toggle('done', box.checked);
    box.addEventListener('change', function () {
      saved[i] = box.checked;
      box.closest('li').classList.toggle('done', box.checked);
      try { localStorage.setItem(key, JSON.stringify(saved)); } catch (e) {}
    });
  });
})();
