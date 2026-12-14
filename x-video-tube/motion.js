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
  var film = document.querySelector(".stage .mark-film");
  var filmTarget = 0;
  var filmDuration = 21.583;
  var narrow = window.matchMedia("(max-width: 699px)");

  function filmSrc() {
    return narrow.matches
      ? "assets/x-reveal-scrub-mobile.mp4"
      : "assets/x-reveal-scrub.mp4";
  }

  var filmToken = 0;
  function loadFilm() {
    var next = filmSrc();
    if (film.dataset.file === next) return;
    film.dataset.file = next;
    var token = ++filmToken;
    fetch(next).then(function (res) {
      if (!res.ok) throw new Error("film");
      return res.blob();
    }).then(function (blob) {
      if (token !== filmToken) return;
      if (film._url) URL.revokeObjectURL(film._url);
      film._url = URL.createObjectURL(blob);
      film.src = film._url;
    }).catch(function () {
      if (token !== filmToken) return;
      film.removeAttribute("src");
      film.src = next;
    });
  }

  loadFilm();
  if (narrow.addEventListener) narrow.addEventListener("change", loadFilm);
  film.addEventListener("loadedmetadata", function () {
    if (isFinite(film.duration) && film.duration > 0) filmDuration = film.duration;
  });
  film.pause();

  if (!window.__xvtFilmTick) {
    window.__xvtFilmTick = true;
    var chase = function () {
      if (film.readyState >= 2 && !film.seeking) {
        var gap = filmTarget - film.currentTime;
        if (Math.abs(gap) > 0.04) {
          film.currentTime = film.currentTime + gap * 0.35;
        }
      }
      requestAnimationFrame(chase);
    };
    requestAnimationFrame(chase);
  }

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
      filmTarget = p * filmDuration;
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
