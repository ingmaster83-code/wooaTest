/* 10초 맞추기 — 숫자가 가려진 뒤 마음속으로 세어 10.00초에 멈추기. 3회 평균 오차 */
(function () {
  var root = document.getElementById('gameRoot');
  if (!root) return;
  var ROUNDS = 3, errs = [], times = [], t0 = 0, raf = null, running = false;
  root.innerHTML = '<div style="text-align:center"><div id="tsRound" style="font-weight:800;color:var(--navy);margin-bottom:.4rem;"></div><div id="tsClock" style="font-size:3.2rem;font-weight:800;color:var(--navy);font-variant-numeric:tabular-nums;margin:.6rem 0;">0.00</div><p id="tsMsg" style="color:var(--text-mid);min-height:3em;"></p><button class="btn btn-primary btn-lg" id="tsBtn" style="min-width:200px;">시작</button></div><div id="tsResult"></div>';
  var roundEl = document.getElementById('tsRound'), clock = document.getElementById('tsClock'), msg = document.getElementById('tsMsg'), btn = document.getElementById('tsBtn'), res = document.getElementById('tsResult');
  var box = btn.parentNode;
  function intro() {
    errs = []; times = []; running = false; res.innerHTML = ''; box.style.display = 'block';
    roundEl.textContent = '1 / ' + ROUNDS; clock.textContent = '0.00'; btn.textContent = '시작';
    msg.innerHTML = '시작을 누르면 3초 뒤 숫자가 가려져요.<br>마음속으로 세다가 정확히 10초에 멈추세요.';
  }
  function tick() {
    if (!running) return;
    var s = (performance.now() - t0) / 1000;
    clock.textContent = s < 3 ? s.toFixed(2) : '??.??';
    if (s > 30) { stop(); return; }
    raf = requestAnimationFrame(tick);
  }
  function stop() {
    running = false; cancelAnimationFrame(raf);
    var s = (performance.now() - t0) / 1000, e = Math.abs(s - 10);
    times.push(s); errs.push(e);
    clock.textContent = s.toFixed(2);
    msg.innerHTML = '오차 <b>' + e.toFixed(2) + '초</b> ' + (s < 10 ? '(빨랐어요)' : '(늦었어요)');
    if (errs.length >= ROUNDS) { btn.textContent = '결과 보기'; }
    else { btn.textContent = '다음 도전'; }
  }
  btn.addEventListener('click', function () {
    if (running) { stop(); return; }
    if (errs.length >= ROUNDS) { finish(); return; }
    roundEl.textContent = (errs.length + 1) + ' / ' + ROUNDS;
    running = true; t0 = performance.now(); btn.textContent = '멈춤!'; msg.textContent = '마음속으로 세어보세요...';
    tick();
  });
  function finish() {
    var avg = errs.reduce(function (a, b) { return a + b; }, 0) / errs.length;
    var emoji, title, desc;
    if (avg < 0.25) { emoji = '⏱️'; title = '인간 스톱워치'; desc = '시간 감각이 놀라울 만큼 정확해요.'; }
    else if (avg < 0.6) { emoji = '🎯'; title = '시간 감각 상위권'; desc = '꽤 정확하게 시간을 가늠해요.'; }
    else if (avg < 1.3) { emoji = '🙂'; title = '보통의 시간 감각'; desc = '대략적인 시간은 잘 맞혀요. 일정한 박자로 세면 더 좋아져요.'; }
    else { emoji = '🐢'; title = '나만의 시간'; desc = '나만의 속도로 시간이 흐르네요. "하나, 둘"을 일정하게 세어보세요.'; }
    box.style.display = 'none';
    res.innerHTML = '<div class="result-box"><div class="result-emoji">' + emoji + '</div><div class="result-title">' + title + '</div><p class="result-desc">평균 오차 <b>' + avg.toFixed(2) + '초</b><br>기록: ' + times.map(function (x) { return x.toFixed(2) + '초'; }).join(' · ') + '<br>' + desc + '</p><button class="btn btn-secondary" id="tsRetry">🔄 다시 하기</button></div>';
    window.QUIZ_RESULT_SUMMARY = emoji + ' 10초 맞추기 평균 오차 ' + avg.toFixed(2) + '초';
    document.getElementById('tsRetry').addEventListener('click', intro);
    if (window.gtag) gtag('event', 'game_result', { test: 'tensec', score: Math.round(avg * 100) });
  }
  intro();
})();
