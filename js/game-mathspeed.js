/* 암산 스피드 — 60초 동안 사칙연산 4지선다. 오답 -3초 */
(function () {
  var root = document.getElementById('gameRoot');
  if (!root) return;
  var TOTAL = 60, left = TOTAL, score = 0, bad = 0, ans = 0, iv = null, playing = false;
  root.innerHTML = '<div id="msPlay" style="text-align:center"><div style="display:flex;justify-content:space-between;font-weight:800;color:var(--navy);"><span id="msScore">맞힘 0</span><span id="msTime">60초</span></div><div id="msQ" style="font-size:2.4rem;font-weight:900;color:var(--navy);margin:1.2rem 0;">?</div><div id="msBtns" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:360px;margin:0 auto;"></div><p style="color:var(--text-mid);margin-top:.8rem;">제한시간 60초 · 틀리면 -3초</p><button class="btn btn-primary btn-lg" id="msStart">시작하기 →</button></div><div id="msResult"></div>';
  var play = document.getElementById('msPlay'), qEl = document.getElementById('msQ'), box = document.getElementById('msBtns'), start = document.getElementById('msStart'), res = document.getElementById('msResult'), sEl = document.getElementById('msScore'), tEl = document.getElementById('msTime');
  var btns = [0, 1, 2, 3].map(function () {
    var b = document.createElement('button');
    b.className = 'btn btn-secondary'; b.style.cssText = 'padding:14px;font-size:1.2rem;font-weight:800;'; b.textContent = '-';
    b.addEventListener('click', function () {
      if (!playing) return;
      if (parseInt(b.textContent, 10) === ans) { score++; sEl.textContent = '맞힘 ' + score; }
      else { bad++; left -= 3; tEl.textContent = Math.max(0, left) + '초'; if (left <= 0) { finish(); return; } }
      next();
    });
    box.appendChild(b);
    return b;
  });
  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function next() {
    var hard = Math.min(3, Math.floor(score / 6)), op = rnd(0, Math.min(3, 1 + hard)), a, b, text;
    if (op === 0) { a = rnd(5, 20 + hard * 25); b = rnd(3, 20 + hard * 20); ans = a + b; text = a + ' + ' + b; }
    else if (op === 1) { a = rnd(10, 30 + hard * 25); b = rnd(2, a - 1); ans = a - b; text = a + ' − ' + b; }
    else if (op === 2) { a = rnd(2, 6 + hard * 3); b = rnd(2, 9); ans = a * b; text = a + ' × ' + b; }
    else { b = rnd(2, 9); ans = rnd(2, 9 + hard * 3); a = b * ans; text = a + ' ÷ ' + b; }
    qEl.textContent = text;
    var opts = [ans], deltas = [1, -1, 2, -2, 10, -10, 3, 5, -5];
    while (opts.length < 4) { var c = ans + deltas[rnd(0, deltas.length - 1)]; if (c >= 0 && opts.indexOf(c) < 0) opts.push(c); }
    opts.sort(function () { return Math.random() - 0.5; });
    btns.forEach(function (x, i) { x.textContent = opts[i]; });
  }
  function intro() {
    clearInterval(iv); left = TOTAL; score = 0; bad = 0; playing = false; res.innerHTML = ''; play.style.display = 'block';
    sEl.textContent = '맞힘 0'; tEl.textContent = TOTAL + '초'; qEl.textContent = '?'; btns.forEach(function (b) { b.textContent = '-'; }); start.style.display = 'inline-block';
  }
  start.addEventListener('click', function () {
    start.style.display = 'none'; playing = true; next();
    iv = setInterval(function () { left--; tEl.textContent = Math.max(0, left) + '초'; if (left <= 0) finish(); }, 1000);
  });
  function finish() {
    clearInterval(iv); playing = false;
    var emoji, title, desc;
    if (score >= 35) { emoji = '🧮'; title = '인간 계산기'; desc = '속도와 정확도가 모두 뛰어나요.'; }
    else if (score >= 24) { emoji = '⚡'; title = '암산 고수'; desc = '꽤 빠르게 계산해요.'; }
    else if (score >= 14) { emoji = '🙂'; title = '보통 수준'; desc = '큰 수는 끊어서 더하면 빨라져요.'; }
    else { emoji = '🌱'; title = '워밍업 필요'; desc = '조금씩 연습하면 금방 늘어요.'; }
    play.style.display = 'none';
    res.innerHTML = '<div class="result-box"><div class="result-emoji">' + emoji + '</div><div class="result-title">' + title + '</div><p class="result-desc">정답 <b>' + score + '개</b> · 오답 ' + bad + '개<br>' + desc + '</p><button class="btn btn-secondary" id="msRetry">🔄 다시 하기</button></div>';
    window.QUIZ_RESULT_SUMMARY = emoji + ' 암산 스피드 ' + score + '개';
    document.getElementById('msRetry').addEventListener('click', intro);
    if (window.gtag) gtag('event', 'game_result', { test: 'mathspeed', score: score });
  }
  intro();
})();
