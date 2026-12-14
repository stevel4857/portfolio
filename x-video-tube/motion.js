/* Scroll story for the X Video Tube prototype.
   GSAP ScrollTrigger scrubs one pinned timeline. Reduced motion never reaches here.
   Product name stays in the HTML so a MorphX rename does not start in this file. */
(function () {
  var root = document.documentElement;
  if (!root.classList.contains("motion-ok")) return;
  if (!window.gsap || !window.ScrollTrigger) {
    root.classList.remove("motion-ok");
    return;
  }

  var gsap = window.gsap;
  var ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  var stage = document.querySelector(".stage");
  var holder = document.getElementById("cards");
  var GRID = 9;
  var TOTAL = 12;
  var times = ["2:14", "0:42", "12:08", "1:03", "3:21", "8:46", "0:18", "4:02", "6:37"];
  var widths = [
    [82, 64, 40],
    [70, 88, 36],
    [90, 48],
    [76, 58, 44],
    [84, 52],
    [68, 92, 34],
    [80, 46, 60],
    [74, 40],
    [88, 66, 30],
    [62, 84, 48],
    [78, 50],
    [86, 72, 38]
  ];

  var cards = [];
  for (var i = 0; i < TOTAL; i++) {
    var card = document.createElement("article");
    card.className = "card";
    var copy = document.createElement("div");
    copy.className = "card-copy";
    widths[i].forEach(function (w, n) {
      var bar = document.createElement("span");
      bar.className = n === widths[i].length - 1 ? "bar soft" : "bar";
      bar.style.width = w + "%";
      copy.appendChild(bar);
    });
    card.appendChild(copy);
    if (i < GRID) {
      var thumb = document.createElement("div");
      thumb.className = "thumb swatch-" + (i + 1);
      var play = document.createElement("span");
      play.className = "play";
      var time = document.createElement("span");
      time.className = "time";
      time.textContent = times[i];
      thumb.appendChild(play);
      thumb.appendChild(time);
      card.appendChild(thumb);
    }
    holder.appendChild(card);
    cards.push(card);
  }

  var gridCards = cards.slice(0, GRID);
  var extras = cards.slice(GRID);
  var thumbs = gridCards.map(function (card) { return card.querySelector(".thumb"); });
  var markScene = document.querySelector(".stage .mark-scene");
  var markLogo = markScene.querySelector(".mark-logo");
  var markPool = markScene.querySelector(".mark-pool");
  var bloomWide = markScene.querySelector(".mark-bloom-wide");
  var bloomTight = markScene.querySelector(".mark-bloom");
  var ghostR = markScene.querySelector(".mark-ghost-r");
  var ghostC = markScene.querySelector(".mark-ghost-c");
  var markSlice = markScene.querySelector(".mark-slice");
  var markNoise = markScene.querySelector(".mark-noise");
  var markScan = markScene.querySelector(".mark-scan");
  var noiseCtx = markNoise.getContext("2d", { alpha: true });
  var progressTarget = 0;
  var progressShown = 0;
  var markRAF = 0;
  var markFrame = 0;
  var inView = true;
  var jitterX = 0;
  var jitterY = 0;
  var noiseDirty = false;
  var noiseImage = null;

  function sizeNoise() {
    var rect = markScene.getBoundingClientRect();
    var w = Math.max(1, Math.round(rect.width));
    var h = Math.max(1, Math.round(rect.height));
    var bw = Math.min(560, w);
    var bh = Math.max(1, Math.round(h * (bw / w)));
    if (bh > 420) {
      bw = Math.max(1, Math.round(bw * (420 / bh)));
      bh = 420;
    }
    if (markNoise.width !== bw || markNoise.height !== bh) {
      markNoise.width = bw;
      markNoise.height = bh;
      noiseImage = null;
    }
  }

  function showLayer(el, amount) {
    if (amount < 0.03) {
      el.style.visibility = "hidden";
      el.style.opacity = "0";
      return;
    }
    el.style.visibility = "visible";
    el.style.opacity = String(Math.min(1, amount));
  }

  function paintNoise(amount) {
    sizeNoise();
    var w = markNoise.width;
    var h = markNoise.height;
    if (!noiseImage) noiseImage = noiseCtx.createImageData(w, h);
    var data = noiseImage.data;
    data.fill(0);
    var step = w > 420 ? 3 : 2;
    var y;
    for (y = 0; y < h; y += 2) {
      var row = y * w * 4;
      var x;
      for (x = (y & 2); x < w; x += step) {
        if (Math.random() > 0.62) continue;
        var i = row + x * 4;
        var n = Math.random();
        if (n < 0.035 * amount) {
          var tone = (Math.random() * 3) | 0;
          data[i] = tone === 0 ? 255 : 30;
          data[i + 1] = tone === 1 ? 230 : 36;
          data[i + 2] = tone === 2 ? 255 : 48;
          data[i + 3] = 170;
        } else {
          var v = 168 + ((n * 80) | 0);
          data[i] = data[i + 1] = data[i + 2] = v;
          data[i + 3] = 36 + ((n * 80) | 0);
        }
      }
    }
    noiseCtx.putImageData(noiseImage, 0, 0);
    var streaks = 8 + ((amount * 16) | 0);
    var s;
    for (s = 0; s < streaks; s++) {
      var a = (0.08 + Math.random() * 0.42) * (0.4 + amount * 0.6);
      var roll = Math.random();
      if (roll < 0.14) noiseCtx.fillStyle = "rgba(255,64,88," + a + ")";
      else if (roll < 0.28) noiseCtx.fillStyle = "rgba(64,214,255," + a + ")";
      else if (roll < 0.36) noiseCtx.fillStyle = "rgba(255,214,120," + a + ")";
      else noiseCtx.fillStyle = "rgba(255,255,255," + a + ")";
      noiseCtx.fillRect(Math.random() * w * 0.18, Math.random() * h, w * (0.34 + Math.random() * 0.66), Math.random() < 0.12 ? 2 : 1);
    }
    noiseDirty = true;
  }

  function clearNoise() {
    noiseCtx.clearRect(0, 0, markNoise.width, markNoise.height);
    noiseDirty = false;
  }

  function applyMark(p) {
    var glitch = Math.pow(Math.max(0, 1 - p), 0.62);
    var scale = 0.045 + 0.955 * Math.pow(Math.max(0, p), 1.12);
    if ((markFrame % 4) === 0) {
      if (glitch > 0.16) {
        jitterX = (Math.random() - 0.5) * 16 * glitch;
        jitterY = (Math.random() - 0.5) * 6 * glitch;
      } else {
        jitterX = 0;
        jitterY = 0;
      }
    }
    markLogo.style.transform = "translate3d(calc(-50% + " + jitterX.toFixed(2) + "px), calc(-50% + " + jitterY.toFixed(2) + "px), 0) scale(" + scale.toFixed(4) + ")";
    var base = 0.32 + 0.68 * Math.min(1, p / 0.4);
    var flick = glitch > 0.08 ? (Math.random() - 0.5) * 0.1 * glitch : 0;
    markLogo.style.opacity = String(Math.max(0.12, Math.min(1, base + flick)));
    bloomWide.style.opacity = String(0.4 + glitch * 0.55);
    bloomTight.style.opacity = String(0.28 + (1 - glitch) * 0.62);
    markPool.style.opacity = String(0.16 + (1 - glitch) * 0.5);
    var shift = glitch * (stage.clientWidth < 720 ? 5 : 12);
    ghostR.style.transform = "translate3d(" + shift.toFixed(2) + "px,0,0)";
    ghostC.style.transform = "translate3d(" + (-shift * 0.78).toFixed(2) + "px,0,0)";
    showLayer(ghostR, glitch < 0.04 ? 0 : 0.22 + glitch * 0.68);
    showLayer(ghostC, glitch < 0.04 ? 0 : 0.18 + glitch * 0.58);
    if (glitch > 0.22 && (markFrame % 6) === 0 && Math.random() < 0.7) {
      var top = Math.random() * 76;
      var band = 5 + Math.random() * 12;
      markSlice.style.clipPath = "inset(" + top.toFixed(1) + "% 0 " + Math.max(0, 100 - top - band).toFixed(1) + "% 0)";
      markSlice.style.transform = "translate3d(" + ((Math.random() - 0.5) * 40 * glitch).toFixed(1) + "px,0,0)";
      showLayer(markSlice, 0.45 + Math.random() * 0.4);
    } else if ((markFrame % 6) === 0) {
      showLayer(markSlice, 0);
    }
    markScan.style.opacity = String(glitch * 0.55);
    markNoise.style.opacity = String(Math.min(0.7, glitch * 0.62));
    return glitch;
  }

  function tickMark() {
    markFrame++;
    var gap = progressTarget - progressShown;
    progressShown += gap * 0.32;
    if (Math.abs(progressTarget - progressShown) < 0.0005) progressShown = progressTarget;
    var opacity = parseFloat(gsap.getProperty(markScene, "opacity")) || 0;
    var active = inView && !document.hidden && opacity > 0.02;
    var glitch = applyMark(progressShown);
    if (active && glitch > 0.03) paintNoise(glitch);
    else if (noiseDirty) clearNoise();
    var moving = Math.abs(progressTarget - progressShown) > 0.0005;
    if (active && (moving || glitch > 0.03)) markRAF = requestAnimationFrame(tickMark);
    else markRAF = 0;
  }

  function startMark() {
    if (markRAF) return;
    markRAF = requestAnimationFrame(tickMark);
  }

  if ("IntersectionObserver" in window) {
    var watcher = new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      if (inView) startMark();
    }, { threshold: 0.02 });
    watcher.observe(markScene);
  }
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) startMark();
  });

  function measure() {
    var w = stage.clientWidth;
    var h = stage.clientHeight;
    var mobile = w < 720;
    var cols = mobile ? 2 : 3;
    var rows = Math.ceil(GRID / cols);
    var gap = mobile ? 8 : 14;
    var captionH = mobile ? 168 : 140;
    var gridMax = Math.min(w * (mobile ? 0.92 : 0.7), 880);
    var cellW = (gridMax - gap * (cols - 1)) / cols;
    var cellH = cellW * 0.62;
    var gridH = rows * cellH + (rows - 1) * gap;
    var avail = h - captionH - 20;
    if (gridH > avail && avail > 80) {
      cellH = (avail - (rows - 1) * gap) / rows;
      gridH = avail;
    }
    var originX = (w - (cols * cellW + (cols - 1) * gap)) / 2;
    var originY = Math.max(16, (avail - gridH) / 2 + 8);
    var feedW = Math.min(mobile ? w * 0.86 : 440, w - 28);
    var feedX = (w - feedW) / 2;

    cards.forEach(function (card, i) {
      var jitter = ((i % 5) - 2) * (mobile ? 7 : 16);
      var ch = (mobile ? 54 : 68) + (i % 4) * (mobile ? 14 : 20);
      card._chaos = {
        x: feedX + jitter,
        y: 20 + i * (ch * 0.74),
        w: Math.max(120, feedW - Math.abs(jitter) * 0.35),
        h: ch,
        rot: ((i % 5) - 2) * 1.5
      };
      if (i < GRID) {
        var col = i % cols;
        var row = Math.floor(i / cols);
        var gx = originX + col * (cellW + gap);
        if (mobile && i === GRID - 1) gx = (w - cellW) / 2;
        card._grid = {
          x: gx,
          y: originY + row * (cellH + gap),
          w: cellW,
          h: cellH
        };
      }
    });

    var last = cards[cards.length - 1]._chaos;
    var travel = Math.max(140, last.y + last.h - avail * 0.82);
    cards.forEach(function (card) { card._travel = travel; });
  }

  var tl;

  function build() {
    ScrollTrigger.getAll().forEach(function (st) { st.kill(); });
    if (tl) tl.kill();
    measure();

    cards.forEach(function (card) {
      gsap.set(card, {
        x: card._chaos.x,
        y: card._chaos.y,
        width: card._chaos.w,
        height: card._chaos.h,
        rotation: card._chaos.rot,
        opacity: 1
      });
    });
    gsap.set(thumbs, { opacity: 0, scale: 1.06 });
    gsap.set(".card-copy", { opacity: 1 });
    gsap.set(markScene, { opacity: 0 });
    gsap.set(".stage .devices", { opacity: 0 });
    gsap.set(".stage .laptop", { x: -70, opacity: 0 });
    gsap.set(".stage .phone", { x: 70, opacity: 0 });
    gsap.set(".line", { opacity: 0, y: 16 });
    gsap.set(".hint", { opacity: 1, y: 0 });

    tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".track",
        start: "top top",
        end: "+=920%",
        pin: true,
        scrub: 0.65,
        anticipatePin: 1,
        invalidateOnRefresh: true
      }
    });

    tl.to(cards, {
      y: function (i, el) { return el._chaos.y - el._travel; },
      duration: 1.45,
      ease: "none"
    }, 0);

    say(".hint", 0, 0.22, true);
    say('[data-line="1"]', 0.22, 0.55);
    say('[data-line="2"]', 0.88, 0.55);

    tl.to(extras, { opacity: 0, duration: 0.3, ease: "power1.out" }, 1.5);
    tl.to(".card-copy", { opacity: 0, duration: 0.28 }, 1.55);
    tl.to(gridCards, {
      x: function (i, el) { return el._grid.x; },
      y: function (i, el) { return el._grid.y; },
      width: function (i, el) { return el._grid.w; },
      height: function (i, el) { return el._grid.h; },
      rotation: 0,
      borderRadius: 10,
      duration: 0.9,
      ease: "power2.inOut",
      stagger: 0.02
    }, 1.55);

    say('[data-line="3"]', 2.35, 0.55);

    tl.to(thumbs, {
      opacity: 1,
      scale: 1,
      duration: 0.28,
      stagger: 0.07,
      ease: "power2.out"
    }, 2.85);

    say('[data-line="4"]', 3.0, 0.95);

    tl.to(gridCards, { opacity: 0, duration: 0.28, ease: "power1.in" }, 4.15);
    tl.to(markScene, { opacity: 1, duration: 0.55, ease: "power1.inOut" }, 4.22);
    tl.to({}, { duration: 4.5 }, 4.7);

    say('[data-line="5"]', 7.85, 1.45);

    tl.to(markScene, { opacity: 0, duration: 0.5, ease: "power1.inOut" }, 9.35);
    tl.set(".stage .devices", { opacity: 1 }, 9.5);
    tl.to(".stage .laptop", { x: 0, opacity: 1, duration: 0.5, ease: "power3.out" }, 9.5);
    tl.to(".stage .phone", { x: 0, opacity: 1, duration: 0.5, ease: "power3.out" }, 9.58);

    tl.to('[data-line="6"]', { opacity: 1, y: 0, duration: 0.22, ease: "power2.out" }, 9.55);
    tl.to({}, { duration: 0.45 }, 10.05);

    tl.eventCallback("onUpdate", function () {
      var from = 4.7;
      var to = 9.2;
      var p = (tl.time() - from) / (to - from);
      if (p < 0) p = 0;
      if (p > 1) p = 1;
      progressTarget = p;
      var seen = parseFloat(gsap.getProperty(markScene, "opacity")) || 0;
      if (seen > 0.01 || p > 0) startMark();
    });

    gsap.to(".progress", {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 0.2
      }
    });
  }

  function say(sel, at, hold, leaveUp) {
    tl.to(sel, { opacity: 1, y: 0, duration: 0.22, ease: "power2.out" }, at);
    tl.to(sel, {
      opacity: 0,
      y: leaveUp ? -8 : -14,
      duration: 0.18,
      ease: "power1.in"
    }, at + hold);
  }

  try {
    build();
  } catch (err) {
    ScrollTrigger.getAll().forEach(function (st) { st.kill(); });
    root.classList.remove("motion-ok");
    return;
  }

  var timer;
  window.addEventListener("resize", function () {
    clearTimeout(timer);
    timer = setTimeout(build, 200);
  });
})();
