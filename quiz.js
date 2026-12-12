// Quiz code runs only on the quiz page.
const form = document.getElementById('quiz');
if (form) {
  const answers = [0, 1, 2, 1, 1, 0, 1, 2, 0, 1];
  const result = document.getElementById('result');
  const timer = document.getElementById('timer');
  const start = document.getElementById('start');
  let interval;
  let seconds = 300;
  // Grade the selected answers and stop the timer.
  function grade() {
    clearInterval(interval);
    const data = new FormData(form);
    let score = 0;
    answers.forEach((answer, i) => {
      if (data.get('q' + i) === String(answer)) score++;
    });
    result.textContent = 'You scored ' + score + ' out of ' + answers.length + ' (' + score * 10 + '%).';
    result.focus();
    start.disabled = true;
    timer.textContent = 'Quiz completed. Reset to try again.';
  }
  form.addEventListener('submit', function(event) { event.preventDefault(); grade(); });
  // Optional countdown uses a deadline to avoid accumulating timer drift.
  start.addEventListener('click', function() {
    start.disabled = true;
    const deadline = Date.now() + 300000;
    function tick() {
      seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      timer.textContent = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
      if (seconds === 0) { grade(); form.querySelectorAll('input, button[type="submit"]').forEach(el => el.disabled = true); }
    }
    tick(); interval = setInterval(tick, 1000);
  });
  form.addEventListener('reset', function() {
    clearInterval(interval); seconds = 300; start.disabled = false;
    form.querySelectorAll('input, button[type="submit"]').forEach(el => el.disabled = false);
    result.textContent = ''; timer.textContent = 'Timer not started';
  });
}
