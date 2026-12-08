/* 스트룹 테스트 — 글자의 뜻이 아니라 '글자 색'을 고르기. 30초, 오답 -2점 */
(function () {
  var root = document.getElementById('gameRoot');
  if (!root) return;
  var COLORS = [['빨강', '#DC2626'], ['파랑', '#2563EB'], ['초록', '#16A34A'], ['보라', '#9333EA']];
  var TOTAL = 30, left = TOTAL, ok = 0, bad = 0, ink = 0, iv = null, playing = false;
  root.innerHTML = '<div id="stPlay" style="text-align:center"><div style="display:flex;justify-content:space-between;font-weight:800;color:var(--navy);"><span id="stScore">맞힘 0</span><span id="stTime">30초</span></div><div id="stWord" style="font-size:3rem;font-weight:900;margin:1.4rem 0;min-height:1.4em;">?</div><div id="stBtns" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:360px;margin:0 auto;"></div><p id="stMsg" style="color:var(--text-mid);margin-top:.8rem;">글자의 뜻이 아니라 <b>글자의 색</b>을 고르세요.</p><button class="btn btn-primary btn-lg" id="stStart">시작하기 →</button></div><div id="stResult"></div>';
  var play = document.getElementById('stPlay'), word = document.getElementById('stWord'), btns = document.getElementById('stBtns'), start = document.getElementById('stStart'), res = document.getElementById('stResult'), sEl = document.getElementById('stScore'), tEl = document.getElementById('stTime');
  COLORS.forEach(function (c, i) {
    var b = document.createElement('button');
    b.className = 'btn btn-secondary'; b.textContent = c[0]; b.style.padding = '14px';
    b.addEventListener('click', function () {
      if (!playing) return;
      if (i === ink) ok++; else bad++;
      sEl.textContent = '맞힘 ' + ok;
      next();
    });
    btns.appendChild(b);
  });
  function next() {
    var text = Math.floor(Math.random() * 4);
    ink = Math.random() < 0.7 ? (text + 1 + Math.floor(Math.random() * 3)) % 4 : text;
    word.textContent = COLORS[text][0]; word.style.color = COLORS[ink][1];
  }
  function intro() {
    left = TOTAL; ok = 0; bad = 0; playing = false; res.innerHTML = ''; play.style.display = 'block';
    sEl.textContent = '맞힘 0'; tEl.textContent = TOTAL + '초'; word.textContent = '?'; word.style.color = ''; start.style.display = 'inline-block';
  }
  start.addEventListener('click', function () {
    start.style.display = 'none'; playing = true; next();
    clearInterval(iv);
    iv = setInterval(function () { left--; tEl.textContent = left + '초'; if (left <= 0) { clearInterval(iv); finish(); } }, 1000);
  });
  function finish() {
    playing = false;
    var score = Math.max(0, ok - bad * 2), total = ok + bad, acc = total ? Math.round(ok / total * 100) : 0;
    var emoji, title, desc;
    if (score >= 30) { emoji = '🧠'; title = '집중력 고수'; desc = '방해되는 정보를 아주 빠르게 걸러내요.'; }
    else if (score >= 22) { emoji = '⚡'; title = '빠른 판단'; desc = '헷갈리는 상황에서도 잘 골라내요.'; }
    else if (score >= 13) { emoji = '🙂'; title = '보통 수준'; desc = '속도를 조금 늦추면 정확도가 올라가요.'; }
    else { emoji = '🌀'; title = '글자에 낚였어요'; desc = '누구나 처음엔 글자 뜻에 끌려요. 한 번 더 해보세요.'; }
    play.style.display = 'none';
    res.innerHTML = '<div class="result-box"><div class="result-emoji">' + emoji + '</div><div class="result-title">' + title + '</div><p class="result-desc">점수 <b>' + score + '</b> · 정답 ' + ok + ' · 오답 ' + bad + ' · 정확도 ' + acc + '%<br>' + desc + '<br><small>※ 재미로 하는 게임이며 인지능력 검사가 아니에요.</small></p><button class="btn btn-secondary" id="stRetry">🔄 다시 하기</button></div>';
    window.QUIZ_RESULT_SUMMARY = emoji + ' 스트룹 테스트 ' + score + '점';
    document.getElementById('stRetry').addEventListener('click', intro);
    if (window.gtag) gtag('event', 'game_result', { test: 'stroop', score: score });
  }
  intro();
})();
