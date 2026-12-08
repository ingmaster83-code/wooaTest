/* 순서 기억 — 불이 켜지는 순서를 따라 누르기. 단계마다 하나씩 늘어남 */
(function () {
  var root = document.getElementById('gameRoot');
  if (!root) return;
  var COLS = ['#EF4444', '#3B82F6', '#22C55E', '#EAB308'];
  var NAMES = ['빨강', '파랑', '초록', '노랑'];
  var seq = [], pos = 0, input = false, timers = [];
  root.innerHTML = '<div id="ptPlay" style="text-align:center"><div id="ptLevel" style="font-weight:800;color:var(--navy);margin-bottom:.6rem;">단계 0</div><div id="ptPad" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:300px;margin:0 auto;"></div><p id="ptMsg" style="color:var(--text-mid);min-height:1.6em;margin-top:.8rem;"></p><button class="btn btn-primary btn-lg" id="ptStart">시작하기 →</button></div><div id="ptResult"></div>';
  var play = document.getElementById('ptPlay'), pad = document.getElementById('ptPad'), msg = document.getElementById('ptMsg'), start = document.getElementById('ptStart'), res = document.getElementById('ptResult'), lv = document.getElementById('ptLevel');
  var btns = COLS.map(function (c, i) {
    var b = document.createElement('button');
    b.setAttribute('aria-label', NAMES[i]);
    b.style.cssText = 'aspect-ratio:1;border:none;border-radius:16px;cursor:pointer;opacity:.35;background:' + c;
    b.addEventListener('click', function () { press(i); });
    pad.appendChild(b);
    return b;
  });
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function clearAll() { timers.forEach(clearTimeout); timers = []; }
  function flash(i, ms) { btns[i].style.opacity = '1'; later(function () { btns[i].style.opacity = '.35'; }, ms); }
  function intro() {
    clearAll(); seq = []; input = false; res.innerHTML = ''; play.style.display = 'block'; lv.textContent = '단계 0';
    msg.textContent = '불이 켜지는 순서를 기억해 똑같이 누르세요.'; start.style.display = 'inline-block';
  }
  start.addEventListener('click', function () { start.style.display = 'none'; round(); });
  function round() {
    input = false; pos = 0;
    seq.push(Math.floor(Math.random() * 4));
    lv.textContent = '단계 ' + seq.length; msg.textContent = '잘 보세요...';
    var gap = Math.max(380, 700 - seq.length * 25);
    seq.forEach(function (v, k) { later(function () { flash(v, gap * 0.6); }, 600 + k * gap); });
    later(function () { input = true; msg.textContent = '이제 따라 누르세요!'; }, 600 + seq.length * gap);
  }
  function press(i) {
    if (!input) return;
    flash(i, 200);
    if (i !== seq[pos]) { input = false; msg.textContent = '앗, 틀렸어요!'; later(finish, 700); return; }
    pos++;
    if (pos === seq.length) { input = false; msg.textContent = '정답!'; later(round, 700); }
  }
  function finish() {
    var score = seq.length - 1, emoji, title, desc;
    if (score >= 12) { emoji = '🐘'; title = '기억력 챔피언'; desc = '긴 순서를 놀라울 만큼 잘 기억해요.'; }
    else if (score >= 8) { emoji = '🧠'; title = '기억력 상위권'; desc = '순서를 묶어서 잘 기억하는 편이에요.'; }
    else if (score >= 5) { emoji = '🙂'; title = '보통 수준'; desc = '색 이름을 소리 내어 외우면 더 잘 기억돼요.'; }
    else { emoji = '🌱'; title = '워밍업 단계'; desc = '집중할 수 있는 조용한 곳에서 다시 해보세요.'; }
    play.style.display = 'none';
    res.innerHTML = '<div class="result-box"><div class="result-emoji">' + emoji + '</div><div class="result-title">' + title + '</div><p class="result-desc">기억한 순서 <b>' + score + '개</b><br>' + desc + '</p><button class="btn btn-secondary" id="ptRetry">🔄 다시 하기</button></div>';
    window.QUIZ_RESULT_SUMMARY = emoji + ' 순서 기억 ' + score + '개';
    document.getElementById('ptRetry').addEventListener('click', intro);
    if (window.gtag) gtag('event', 'game_result', { test: 'pattern', score: score });
  }
  intro();
})();
