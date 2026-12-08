/* 음감 테스트 — 두 음 중 어느 쪽이 더 높은지. 맞히면 음 차이가 줄어듦. 15문제 */
(function () {
  var root = document.getElementById('gameRoot');
  if (!root) return;
  var Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) { root.innerHTML = '<p style="text-align:center;color:var(--text-mid)">이 브라우저에서는 소리 재생을 지원하지 않아요.</p>'; return; }
  var ac = null, TOTAL = 15, n = 0, ok = 0, cents = 100, best = null, f1 = 440, f2 = 440, input = false;
  root.innerHTML = '<div id="pcPlay" style="text-align:center"><div id="pcRound" style="font-weight:800;color:var(--navy);margin-bottom:.6rem;"></div><p id="pcMsg" style="color:var(--text-mid);min-height:3em;"></p><div id="pcCtl" style="display:none;"><button class="btn btn-secondary" id="pcReplay" style="margin-bottom:12px;">🔊 다시 듣기</button><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:360px;margin:0 auto;"><button class="btn btn-primary btn-lg" id="pcFirst">첫 번째가 높다</button><button class="btn btn-primary btn-lg" id="pcSecond">두 번째가 높다</button></div></div><button class="btn btn-primary btn-lg" id="pcStart">🔊 시작하기</button></div><div id="pcResult"></div>';
  var play = document.getElementById('pcPlay'), round = document.getElementById('pcRound'), msg = document.getElementById('pcMsg'), ctl = document.getElementById('pcCtl'), start = document.getElementById('pcStart'), res = document.getElementById('pcResult');
  function tone(freq, at) {
    var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
    o.type = 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.18, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
    o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + 0.6);
  }
  function playPair() { tone(f1, 0.05); tone(f2, 0.85); }
  function intro() {
    n = 0; ok = 0; cents = 100; best = null; input = false; res.innerHTML = ''; play.style.display = 'block'; ctl.style.display = 'none'; start.style.display = 'inline-block';
    round.textContent = '음감 테스트'; msg.innerHTML = '두 음을 듣고 더 높은 쪽을 고르세요.<br>소리 크기를 작게 맞춘 뒤 시작하세요.';
  }
  function next() {
    n++; round.textContent = n + ' / ' + TOTAL;
    var base = 330 + Math.random() * 250, other = base * Math.pow(2, cents / 1200);
    if (Math.random() < 0.5) { f1 = base; f2 = other; } else { f1 = other; f2 = base; }
    msg.textContent = '어느 음이 더 높았나요?';
    input = true; playPair();
  }
  function answer(first) {
    if (!input) return;
    input = false;
    var right = first === (f1 > f2);
    if (right) { ok++; if (best === null || cents < best) best = cents; cents = Math.max(3, Math.round(cents * 0.72)); }
    else { cents = Math.min(150, Math.round(cents * 1.4)); }
    msg.textContent = right ? '정답!' : '아쉬워요';
    setTimeout(function () { if (n >= TOTAL) finish(); else next(); }, 600);
  }
  start.addEventListener('click', function () {
    if (!ac) ac = new Ctx();
    if (ac.resume) ac.resume();
    start.style.display = 'none'; ctl.style.display = 'block'; next();
  });
  document.getElementById('pcReplay').addEventListener('click', function () { if (input) playPair(); });
  document.getElementById('pcFirst').addEventListener('click', function () { answer(true); });
  document.getElementById('pcSecond').addEventListener('click', function () { answer(false); });
  function finish() {
    var emoji, title, desc;
    if (best !== null && best <= 8 && ok >= 11) { emoji = '🎼'; title = '매우 예민한 귀'; desc = '아주 작은 음 차이도 구별해요.'; }
    else if (best !== null && best <= 20 && ok >= 10) { emoji = '🎵'; title = '좋은 음감'; desc = '반음보다 훨씬 작은 차이를 잘 들어요.'; }
    else if (best !== null && best <= 50 && ok >= 8) { emoji = '🙂'; title = '보통의 음감'; desc = '뚜렷한 음 차이는 잘 구별해요.'; }
    else { emoji = '🎧'; title = '다시 도전'; desc = '조용한 곳에서 이어폰으로 들어보면 달라질 수 있어요.'; }
    play.style.display = 'none';
    res.innerHTML = '<div class="result-box"><div class="result-emoji">' + emoji + '</div><div class="result-title">' + title + '</div><p class="result-desc">정답 <b>' + ok + ' / ' + TOTAL + '</b><br>맞힌 가장 작은 음 차이: <b>' + (best === null ? '-' : best + '센트') + '</b> (100센트 = 반음)<br>' + desc + '<br><small>※ 청력 검사가 아니에요. 기기와 주변 소음에 따라 결과가 달라져요.</small></p><button class="btn btn-secondary" id="pcRetry">🔄 다시 하기</button></div>';
    window.QUIZ_RESULT_SUMMARY = emoji + ' 음감 테스트 ' + ok + '/' + TOTAL;
    document.getElementById('pcRetry').addEventListener('click', intro);
    if (window.gtag) gtag('event', 'game_result', { test: 'pitch', score: ok });
  }
  intro();
})();
