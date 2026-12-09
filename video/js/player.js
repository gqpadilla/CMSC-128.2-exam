/* Interactive narrated "video" player.
   Each scene has beats (narration clips). Elements with data-b="n" appear on beat n.
   Quiz scenes pause for an answer; scenes with `pause` wait for Continue. */
(function () {
  const AUDIO = window.AUDIO_MANIFEST || {};
  const $ = (s, el = document) => el.querySelector(s);

  // ---- Flatten chapters into a scene list -------------------------------
  const scenes = [];
  CHAPTERS.forEach((ch, ci) => {
    ch.scenes.forEach((sc, si) => {
      sc.ci = ci;
      sc.si = si;
      sc.idx = scenes.length;
      scenes.push(sc);
    });
  });
  let totalBeats = 0;
  scenes.forEach((s) => {
    s.start = totalBeats;
    totalBeats += s.beats.length;
  });

  // ---- State ----------------------------------------------------------------
  const audio = new Audio();
  audio.preload = "auto";
  let cur = 0; // scene index
  let beat = -1; // beat index in scene
  let playing = false;
  let waiting = false; // waiting for user (quiz / continue)
  let previewing = false; // scene shown in full while paused
  let timer = null;
  let rate = parseFloat(localStorage.getItem("erpvid.rate") || "1");
  let captions = localStorage.getItem("erpvid.cc") !== "0";

  const stage = $("#stage");
  const inner = $("#stage-inner");
  const cap = $("#caption");
  const btnPlay = $("#play");
  const prog = $("#progress");
  const progFill = $("#progress-fill");
  const chLabel = $("#chapter-label");
  const timeLbl = $("#time-label");
  const cont = $("#continue");

  // ---- Stage scaling (fixed 1280x720 canvas) -------------------------------
  function fit() {
    const r = stage.getBoundingClientRect();
    const s = Math.min(r.width / 1280, r.height / 720);
    inner.style.transform = `translate(-50%,-50%) scale(${s})`;
  }
  new ResizeObserver(fit).observe(stage);

  // ---- Sidebar ----------------------------------------------------------------
  const side = $("#chapters");
  CHAPTERS.forEach((ch, ci) => {
    const g = document.createElement("div");
    g.className = "ch";
    g.innerHTML = `<button class="ch-title" data-ci="${ci}"><span class="ch-num">${ci}</span>${ch.title}</button>
      <div class="ch-scenes">${ch.scenes
        .map(
          (s) =>
            `<button class="sc" data-idx="${s.idx}">${s.quiz ? "❓ " : s.pause ? "🖐️ " : ""}${s.title}</button>`
        )
        .join("")}</div>`;
    side.appendChild(g);
  });
  side.addEventListener("click", (e) => {
    const sc = e.target.closest(".sc");
    const ct = e.target.closest(".ch-title");
    if (sc) go(+sc.dataset.idx, true);
    else if (ct) go(CHAPTERS[+ct.dataset.ci].scenes[0].idx, true);
  });

  // ---- Rendering --------------------------------------------------------------
  function quizHTML(s) {
    const q = s.quiz;
    return `<div class="quiz">
      <div class="kicker">Checkpoint · ${CHAPTERS[s.ci].title}</div>
      <h2 class="q">${q.q}</h2>
      <div class="opts">${q.options
        .map((o, i) => `<button class="opt" data-i="${i}"><span class="letter">${"ABCD"[i]}</span>${o}</button>`)
        .join("")}</div>
      <div class="explain" hidden></div>
    </div>`;
  }

  function render(i) {
    const s = scenes[i];
    const ch = CHAPTERS[s.ci];
    inner.style.setProperty("--accent", ch.color || "#2f6fed");
    document.documentElement.style.setProperty("--accent", ch.color || "#2f6fed");
    const head = s.quiz || s.bare ? "" : `<header class="scene-head"><div class="kicker">${ch.title}</div><h2>${s.title}</h2></header>`;
    inner.innerHTML = `<div class="scene ${s.cls || ""}">${head}<div class="scene-body">${s.quiz ? quizHTML(s) : s.html}</div></div>`;
    if (s.quiz) wireQuiz(s);
    if (s.mount) s.mount(inner.querySelector(".scene"), api);
    chLabel.textContent = `${ch.title} — ${s.title}`;
    document.querySelectorAll(".sc").forEach((b) => b.classList.toggle("cur", +b.dataset.idx === i));
    const curBtn = document.querySelector(`.sc[data-idx="${i}"]`);
    if (curBtn) curBtn.scrollIntoView({ block: "nearest" });
    localStorage.setItem("erpvid.pos", String(i));
  }

  function applyBeat() {
    const els = inner.querySelectorAll("[data-b]");
    els.forEach((el) => el.classList.toggle("show", beat >= +el.dataset.b));
    inner.querySelectorAll("[data-on]").forEach((el) => {
      const list = el.dataset.on.split(",").map(Number);
      el.classList.toggle("on", list.includes(beat));
    });
    inner.querySelectorAll("[data-only]").forEach((el) => {
      el.classList.toggle("show", beat === +el.dataset.only);
    });
    const s = scenes[cur];
    const text = beat >= 0 ? s.beats[beat] : "";
    cap.textContent = text;
    cap.classList.toggle("hidden", !captions || !text);
    const done = s.start + Math.max(0, beat + 1);
    progFill.style.width = (done / totalBeats) * 100 + "%";
    timeLbl.textContent = `Scene ${cur + 1}/${scenes.length}`;
  }

  // ---- Audio ------------------------------------------------------------------
  function stopAudio() {
    clearTimeout(timer);
    audio.onended = null;
    audio.pause();
  }

  function speak(text, onDone) {
    stopAudio();
    const key = H.hash(text);
    const entry = AUDIO[key];
    if (entry) {
      audio.src = "audio/" + entry.f;
      audio.playbackRate = rate;
      audio.onended = () => onDone && onDone();
      audio.play().catch(() => {
        // Autoplay blocked: fall back to timer
        timer = setTimeout(() => onDone && onDone(), estimate(text));
      });
    } else {
      timer = setTimeout(() => onDone && onDone(), estimate(text));
    }
  }
  function estimate(text) {
    return (text.split(/\s+/).length / 2.9) * 1000 / rate + 400;
  }

  // ---- Playback flow ----------------------------------------------------------
  function playBeat(b) {
    const s = scenes[cur];
    beat = b;
    applyBeat();
    if (!playing) return;
    speak(s.beats[b], () => {
      if (b + 1 < s.beats.length) {
        timer = setTimeout(() => playBeat(b + 1), 350);
      } else endOfScene();
    });
  }

  function endOfScene() {
    const s = scenes[cur];
    if (s.quiz && !s._answered) {
      waiting = true;
      cap.textContent = "Pick an answer to continue.";
      cap.classList.toggle("hidden", !captions);
      return;
    }
    if (s.pause && !s._continued) {
      waiting = true;
      cont.hidden = false;
      cont.textContent = s.pause === true ? "Continue ▶" : s.pause;
      return;
    }
    if (cur + 1 < scenes.length) timer = setTimeout(() => go(cur + 1), 900);
    else {
      playing = false;
      syncPlay();
    }
  }

  function go(i, user) {
    if (i < 0 || i >= scenes.length) return;
    stopAudio();
    waiting = false;
    cont.hidden = true;
    cur = i;
    scenes[i]._answered = false;
    scenes[i]._continued = false;
    render(i);
    beat = -1;
    applyBeat();
    previewing = false;
    if (user && !playing) {
      // Jumping while paused: show the full scene; Play restarts it from the top
      previewing = true;
      beat = scenes[i].beats.length - 1;
      applyBeat();
      return;
    }
    setTimeout(() => playBeat(0), 450);
  }

  function setPlaying(p) {
    playing = p;
    syncPlay();
    $("#start").hidden = true;
    if (p) {
      if (waiting) return;
      const s = scenes[cur];
      if (previewing) {
        previewing = false;
        playBeat(0);
      } else if (beat < 0) playBeat(0);
      else if (audio.ended) {
        if (beat >= s.beats.length - 1) endOfScene();
        else playBeat(beat + 1);
      } else if (audio.src && audio.currentTime > 0 && audio.onended) {
        audio.play();
      } else playBeat(Math.max(0, beat));
    } else {
      clearTimeout(timer);
      audio.pause();
    }
  }
  function syncPlay() {
    btnPlay.textContent = playing ? "❚❚" : "▶";
    btnPlay.title = playing ? "Pause (space)" : "Play (space)";
  }

  function stepBeat(d) {
    const s = scenes[cur];
    const nb = beat + d;
    if (nb < 0) return go(cur - 1);
    if (nb >= s.beats.length) {
      if (s.quiz && !s._answered) return;
      return go(cur + 1);
    }
    stopAudio();
    playBeat(nb);
  }

  // ---- Quiz -------------------------------------------------------------------
  function wireQuiz(s) {
    const box = inner.querySelector(".quiz");
    box.addEventListener("click", (e) => {
      const btn = e.target.closest(".opt");
      if (!btn || s._answered) return;
      s._answered = true;
      const i = +btn.dataset.i;
      const right = i === s.quiz.answer;
      box.querySelectorAll(".opt").forEach((o, k) => {
        o.classList.add(k === s.quiz.answer ? "right" : k === i ? "wrong" : "dim");
      });
      const ex = box.querySelector(".explain");
      ex.hidden = false;
      ex.innerHTML = `<strong>${right ? "✅ Correct!" : "❌ Not quite."}</strong> ${s.quiz.explain}`;
      const said = (right ? "Correct! " : "Not quite. ") + s.quiz.explain.replace(/<[^>]+>/g, "");
      cap.textContent = said;
      cap.classList.toggle("hidden", !captions);
      waiting = true;
      playing = true;
      syncPlay();
      speak(said, () => {
        cont.hidden = false;
        cont.textContent = "Continue ▶";
      });
      cont.hidden = false;
      cont.textContent = "Continue ▶";
    });
  }

  cont.addEventListener("click", () => {
    const s = scenes[cur];
    s._continued = true;
    waiting = false;
    cont.hidden = true;
    playing = true;
    syncPlay();
    go(cur + 1);
  });

  // ---- API for custom interactive scenes --------------------------------------
  const api = {
    say(text) {
      // If this interrupts the scene's own narration, still finish the scene afterwards
      speak(text, () => {
        if (playing && !waiting) endOfScene();
      });
      cap.textContent = text;
      cap.classList.toggle("hidden", !captions);
    },
  };

  // ---- Controls ---------------------------------------------------------------
  btnPlay.onclick = () => setPlaying(!playing);
  $("#prev-scene").onclick = () => go(cur - 1);
  $("#next-scene").onclick = () => go(cur + 1);
  $("#prev-beat").onclick = () => stepBeat(-1);
  $("#next-beat").onclick = () => stepBeat(1);
  $("#cc").onclick = () => {
    captions = !captions;
    localStorage.setItem("erpvid.cc", captions ? "1" : "0");
    $("#cc").classList.toggle("off", !captions);
    applyBeat();
  };
  $("#cc").classList.toggle("off", !captions);
  const speedSel = $("#speed");
  speedSel.value = String(rate);
  speedSel.onchange = () => {
    rate = parseFloat(speedSel.value);
    localStorage.setItem("erpvid.rate", String(rate));
    audio.playbackRate = rate;
  };
  $("#menu").onclick = () => document.body.classList.toggle("nav-closed");
  $("#fullscreen").onclick = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen();
  };
  prog.addEventListener("click", (e) => {
    const r = prog.getBoundingClientRect();
    const target = ((e.clientX - r.left) / r.width) * totalBeats;
    let idx = scenes.findIndex((s) => s.start + s.beats.length > target);
    if (idx < 0) idx = scenes.length - 1;
    go(idx, true);
  });
  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "SELECT") return;
    if (e.key === " ") {
      e.preventDefault();
      if (!cont.hidden) cont.click();
      else setPlaying(!playing);
    } else if (e.key === "ArrowRight") e.shiftKey ? go(cur + 1) : stepBeat(1);
    else if (e.key === "ArrowLeft") e.shiftKey ? go(cur - 1) : stepBeat(-1);
    else if (e.key === "m" || e.key === "M") $("#menu").click();
    else if (e.key === "c" || e.key === "C") $("#cc").click();
    else if (e.key === "f" || e.key === "F") $("#fullscreen").click();
    else if (/^[1-4]$/.test(e.key) && scenes[cur].quiz) {
      const o = inner.querySelectorAll(".opt")[+e.key - 1];
      if (o) o.click();
    }
  });

  // ---- Start ------------------------------------------------------------------
  const saved = parseInt(localStorage.getItem("erpvid.pos") || "0", 10);
  const startIdx = saved > 0 && saved < scenes.length ? saved : 0;
  $("#start-count").textContent = `${CHAPTERS.length} chapters · ${scenes.length} scenes · ${scenes.filter((s) => s.quiz).length} checkpoints`;
  if (startIdx > 0) {
    $("#resume").hidden = false;
    $("#resume").textContent = `Resume at “${scenes[startIdx].title}”`;
    $("#resume").onclick = () => begin(startIdx);
  }
  function begin(i) {
    $("#start").hidden = true;
    playing = true;
    syncPlay();
    go(i);
  }
  $("#start-btn").onclick = () => begin(0);
  render(0);
  beat = scenes[0].beats.length - 1;
  applyBeat();
  cap.classList.add("hidden");
  fit();
  window.__player = { go, scenes, get cur() { return cur; }, get beat() { return beat; } };
})();
