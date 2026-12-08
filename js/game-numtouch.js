/* 1부터 25까지 순서대로 누르기 */
(function () {
  var root = document.getElementById('gameRoot');
  if (!root) return;
  var N = 25, want = 1, miss = 0, t0 = 0, iv = null;
  root.innerHTML = '<div id="ntPlay"><div style="display:flex;justify-content:space-between;font-weight:800;color:var(--navy);margin-bottom:.6rem;"><span id="ntNext">다음 1</span><span id="ntTime">0.0초</span></div><div id="ntGrid" style="max-width:380px;margin:0 auto;"></div></div><div id="ntResult"></div>';
  var play = document.getElementById('ntPlay'), grid = document.getElementById('ntGrid'), res = document.getElementById('ntResult'), nEl = document.getElementById('ntNext'), tEl = document.getElementById('ntTime');
  function intro() {
    clearInterval(iv); want = 1; miss = 0; res.innerHTML = ''; play.style.display = 'block'; nEl.textContent = '다음 1'; tEl.textContent = '0.0초';
    grid.style.display = 'block';
    grid.innerHTML = '<div style="text-align:center;padding:2rem 0"><div style="font-size:1.4rem;font-weight:800;color:var(--navy)">🔢 1부터 25까지</div><p style="color:var(--text-mid);margin:.5rem 0 1rem;">흩어진 숫자를 1부터 순서대로 누르세요.</p><button class="btn btn-primary btn-lg" id="ntStart">시작하기 →</button></div>';
    document.getElementById('ntStart').addEventListener('click', begin);
  }
  function begin() {
    var a = [], i, j, t;
    for (i = 1; i <= N; i++) a.push(i);
    for (i = a.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
    grid.style.display = 'grid'; grid.style.gridTemplateColumns = 'repeat(5,1fr)'; grid.style.gap = '6px';
    grid.innerHTML = a.map(function (v) { return '<button data-v="' + v + '" style="aspect-ratio:1;border:1px solid #CBD5E1;border-radius:10px;background:#fff;color:#1E293B;font-size:1.2rem;font-weight:800;cursor:pointer;">' + v + '</button>'; }).join('');
    t0 = performance.now();
    iv = setInterval(function () { tEl.textContent = ((performance.now() - t0) / 1000).toFixed(1) + '초'; }, 100);
    Array.prototype.forEach.call(grid.querySelectorAll('button'), function (b) {
      b.addEventListener('click', function () {
        var v = parseInt(b.dataset.v, 10);
        if (v === want) {
          b.style.visibility = 'hidden'; want++;
          if (want > N) finish(); else nEl.textContent = '다음 ' + want;
        } else if (v > want) { miss++; b.style.background = '#FECACA'; setTimeout(function () { b.style.background = '#fff'; }, 200); }
      });
    });
  }
  function finish() {
    clearInterval(iv);
    var sec = (performance.now() - t0) / 1000;
    var emoji, title, desc;
    if (sec < 18) { emoji = '🚀'; title = '초고속 탐색'; desc = '숫자를 찾는 눈과 손이 아주 빨라요.'; }
    else if (sec < 28) { emoji = '⚡'; title = '빠른 편'; desc = '넓게 보며 다음 숫자를 잘 찾아요.'; }
    else if (sec < 40) { emoji = '🙂'; title = '보통 속도'; desc = '다음 숫자를 미리 찾아두면 더 빨라져요.'; }
    else { emoji = '🔍'; title = '신중한 탐색가'; desc = '화면 전체를 한눈에 보는 연습을 해보세요.'; }
    play.style.display = 'none';
    res.innerHTML = '<div class="result-box"><div class="result-emoji">' + emoji + '</div><div class="result-title">' + title + '</div><p class="result-desc">기록 <b>' + sec.toFixed(2) + '초</b> · 실수 ' + miss + '번<br>' + desc + '</p><button class="btn btn-secondary" id="ntRetry">🔄 다시 하기</button></div>';
    window.QUIZ_RESULT_SUMMARY = emoji + ' 1~25 터치 ' + sec.toFixed(2) + '초';
    document.getElementById('ntRetry').addEventListener('click', intro);
    if (window.gtag) gtag('event', 'game_result', { test: 'numtouch', score: Math.round(sec * 100) });
  }
  intro();
})();
