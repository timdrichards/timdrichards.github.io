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

// Exercise answer boxes: typed answers are kept in this browser (localStorage)
// so a student can come back to them. Nothing is sent anywhere.
(function () {
  var boxes = document.querySelectorAll('.course textarea.answer');
  var key = '190g-answers:' + location.pathname;
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(key) || '{}'); } catch (e) {}
  boxes.forEach(function (box, i) {
    if (saved[i]) box.value = saved[i];
    box.addEventListener('input', function () {
      saved[i] = box.value;
      try { localStorage.setItem(key, JSON.stringify(saved)); } catch (e) {}
    });
  });
})();

// Sample answers open only after the student has written something in that
// exercise's boxes, so the answer is a check, not a shortcut.
(function () {
  document.querySelectorAll('.course details.answer-reveal').forEach(function (d) {
    var ex = d.closest('.exercise');
    var boxes = ex ? ex.querySelectorAll('textarea.answer') : [];
    var hint = document.createElement('p');
    hint.className = 'reveal-hint';
    hint.textContent = 'Write your answers above first; then the sample answers open.';
    d.parentNode.insertBefore(hint, d);
    function written() {
      return Array.prototype.some.call(boxes, function (b) { return b.value.trim().length > 0; });
    }
    function update() { hint.hidden = written(); d.classList.toggle('locked', !written()); }
    d.querySelector('summary').addEventListener('click', function (e) {
      if (!written()) { e.preventDefault(); hint.classList.add('nudge'); setTimeout(function () { hint.classList.remove('nudge'); }, 600); }
    });
    boxes.forEach(function (b) { b.addEventListener('input', update); });
    update();
  });
})();
