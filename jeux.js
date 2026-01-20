 const arena = document.getElementById("arena");
    const target = document.getElementById("target");
    const scoreEl = document.getElementById("score");
    const timeEl = document.getElementById("time");
    const msgEl = document.getElementById("message");
    const startBtn = document.getElementById("startBtn");
    const resetBtn = document.getElementById("resetBtn");

    let score = 0;
    let time = 30;
    let playing = false;
    let timerId = null;
    let moveIntervalId = null;

    function randInt(min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function moveTarget() {
      const aRect = arena.getBoundingClientRect();
      const size = target.offsetWidth;
      const x = randInt(0, aRect.width - size);
      const y = randInt(0, aRect.height - size);
      target.style.left = x + "px";
      target.style.top = y + "px";
    }

    function startGame() {
      if (playing) return;
      playing = true;
      score = 0;
      time = 30;
      scoreEl.textContent = score;
      timeEl.textContent = time;
      msgEl.textContent = "";
      startBtn.disabled = true;
      resetBtn.disabled = false;
      target.textContent ="";

      moveTarget();
      moveIntervalId = setInterval(moveTarget, 800);

      timerId = setInterval(() => {
        time--;
        timeEl.textContent = time;
        if (time <= 0) endGame();
      }, 1000);
    }

    function endGame() {
      playing = false;
      clearInterval(timerId);
      clearInterval(moveIntervalId);
      startBtn.disabled = false;
      target.textContent = "انتهت";
      msgEl.textContent =
        score >= 15
          ? "رائع! لديك رد فعل ممتاز 👏"
          : score >= 8
          ? "جيد! جرب مرة أخرى لرفع نتيجتك 💪"
          : "لا بأس، المرة القادمة ستكون أفضل 🙂";
    }

    function resetGame() {
      clearInterval(timerId);
      clearInterval(moveIntervalId);
      playing = false;
      score = 0;
      time = 30;
      scoreEl.textContent = score;
      timeEl.textContent = time;
      msgEl.textContent = "";
      startBtn.disabled = false;
      resetBtn.disabled = true;
      target.textContent = "اضغط";
      moveTarget();
    }

    target.addEventListener("click", () => {
      if (!playing) return;
      score++;
      scoreEl.textContent = score;
      moveTarget();
    });

    // مكافأة صغيرة: نقاط إضافية عند النقر المزدوج
    target.addEventListener("dblclick", () => {
      if (!playing) return;
      score += 2;
      scoreEl.textContent = score;
      moveTarget();
    });

    startBtn.addEventListener("click", startGame);
    resetBtn.addEventListener("click", resetGame);

    // تحريك الهدف أيضاً عند النقر في الساحة لتقليل العشوائية
    arena.addEventListener("click", (e) => {
      if (!playing || e.target === target) return;
      moveTarget();
    });                                                                                                                                                                                                                                                                                                                         

    // تحريك الهدف في البداية
    moveTarget();