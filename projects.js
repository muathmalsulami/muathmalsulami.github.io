/* Pixel landscapes for the three editorial covers. All marks are illustrative. */
(() => {
  const W = 240,
    H = 144,
    cream = "#fff2c9",
    ink = "#21182f",
    rose = "#ffaaa5";
  const palettes = [
    ["#291c50", "#a85383", "#ffb584", "#ef816b"],
    ["#0f2047", "#23577b", "#79bdc7", "#f9cfa6"],
    ["#201843", "#6743a1", "#c17db1", "#f8b199"],
  ];
  const ar = () => document.documentElement.lang === "ar";
  const reduce = matchMedia("(prefers-reduced-motion:reduce)");
  function artwork(canvas, id) {
    const type = ["numoo", "ncm", "pathy"].indexOf(id);
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d", { alpha: false });
    const still = document.createElement("canvas");
    still.width = W;
    still.height = H;
    let pen = still.getContext("2d"),
      seed = 92 + type;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const box = (x, y, w, h, c) => {
      pen.fillStyle = c;
      pen.fillRect(Math.round(x), Math.round(y), w, h);
    };
    const disc = (x, y, r, c) => {
      for (let i = -r; i <= r; i++) {
        const d = Math.round(Math.sqrt(r * r - i * i));
        box(x - d, y + i, 2 * d + 1, 1, c);
      }
    };
    const line = (x, y, u, v, c, w = 1) => {
      const n = Math.ceil(Math.max(Math.abs(u - x), Math.abs(v - y))) || 1;
      for (let i = 0; i <= n; i++)
        box(x + ((u - x) * i) / n, y + ((v - y) * i) / n, w, w, c);
    };
    const grad = pen.createLinearGradient(0, 0, 0, 110);
    palettes[type].forEach((c, i) => grad.addColorStop(i / 3, c));
    box(0, 0, W, H, grad);
    for (let i = 0; i < 96; i++)
      box(rnd() * W, rnd() * 62, 1, 1, rnd() < 0.7 ? "#ffffff55" : "#ffebcbad");
    const [sx, sy, sr] = [
      [58, 59, 24],
      [177, 37, 15],
      [179, 54, 22],
    ][type];
    for (let i = 3; i; i--) disc(sx, sy, sr + i * 6, "#ffeccb0c");
    disc(sx, sy, sr, cream);
    if (type === 0)
      for (let i = 0; i < 7; i++) box(24, 61 + i * 3, 66, 1, "#ff8b7877");
    function bank(x, y, w, c, bright) {
      let h = 1;
      for (let k = 0; k < w; k += 2) {
        const p = k / w;
        h = Math.max(1, Math.min(22, h + Math.round((rnd() - 0.42) * 5)));
        const n = Math.ceil(h * Math.sin(p * Math.PI));
        box(x + k, y - n, 2, n, c);
        box(x + k, y - n, 2, 1, bright);
      }
    }
    for (let i = 0; i < 11; i++)
      bank(
        rnd() * 270 - 60,
        34 + rnd() * 51,
        28 + Math.floor(rnd() * 76),
        "#ffd3b622",
        "#ffcfba45",
      );
    const hill = (y, amp, c) => {
      let noise = 0;
      for (let x = 0; x < W; x++) {
        noise = noise * 0.92 + (rnd() - 0.5) * 3;
        let z = Math.round(
          y +
            amp *
              (0.52 * Math.sin(x * 0.045 + y) +
                0.25 * Math.cos(x * 0.09) +
                0.1 * Math.sin(x * 0.19)) +
            noise,
        );
        box(x, z, 1, H - z, c);
      }
    };
    const lights = [];
    if (type === 0) {
      hill(81, 12, "#a95673");
      hill(91, 14, "#763c66");
      for (let row = 0; row < 3; row++) {
        let x = -3;
        while (x < W) {
          const w = 6 + Math.floor(rnd() * 13),
            y =
              85 +
              row * 14 -
              Math.floor(rnd() * 24) -
              Math.round(12 * Math.sin(x * 0.04));
          const color = ["#69375d", "#43284f", "#271d3b"][row];
          box(x, y, w, H - y, color);
          box(x, y, 2, H - y, "#fc917340");
          box(x + 2, y - 3, w - 4, 3, color);
          if (rnd() < 0.4) box(x + 3, y - 8, 1, 8, color);
          for (let j = x + 2; j < x + w - 1; j += 4)
            for (let k = y + 3; k < 139; k += 5)
              if (rnd() < 0.43) {
                box(j, k, 2, 2, rnd() < 0.5 ? "#ffc29599" : "#e1959677");
                if (rnd() < 0.15) lights.push([j, k]);
              }
          x += w + 1;
        }
      }
      hill(137, 9, ink);
    } else if (type === 1) {
      bank(-10, 64, 133, "#495982", "#ffe1ca");
      bank(44, 76, 107, "#507299", "#e5bfd1");
      bank(126, 83, 131, "#53839b", "#ffe0c7");
      hill(93, 9, "#415777");
      box(0, 99, 240, 45, "#224765");
      for (let i = 0; i < 275; i++) {
        let x = rnd() * W,
          y = 99 + rnd() * 44;
        box(
          x,
          y,
          1 + Math.floor(rnd() * 9),
          1,
          Math.abs(x - 175) < rnd() * 36 ? "#ffc49a9c" : "#83b7d83b",
        );
      }
      hill(144, 10, ink);
      // The entire station rests on a continuous stone headland.
      for (let x = 0; x < 151; x++) {
        const y =
          x < 94
            ? 111
            : 111 +
              Math.floor((x - 94) * 0.58) +
              Math.round(2 * Math.sin(x * 0.24));
        box(x, y, 1, 145 - y, "#111b36");
        box(x, y, 1, 3, "#415073");
        if (x % 7 < 4) box(x, y + 4, 1, 3, "#273958");
      }
      box(13, 113, 84, 5, "#3b405e");
      box(12, 113, 85, 1, "#967782");
      for (let i = 0; i < 32; i++)
        box(
          Math.floor(rnd() * 102),
          119 + Math.floor(rnd() * 21),
          4,
          2,
          "#253252",
        );
      box(22, 99, 68, 17, ink);
      box(25, 96, 62, 4, "#342e49");
      box(30, 92, 25, 5, ink);
      for (let j = 29; j < 86; j += 6)
        box(j, 103, 3, 4, j % 4 === 1 ? "#ffca93" : "#657d9a");
      for (let x = 0; x < 3; x++) line(63, 76, 48 + 14 * x, 96, ink, 3);
      for (let i = -32; i <= 32; i++) {
        const x = 60 + i * 0.82,
          y = 66 - i * 0.54;
        line(
          x,
          y,
          x + 9 * (1 - (i * i) / 1024),
          y + 15 * (1 - (i * i) / 1024),
          ink,
          2,
        );
        box(x, y, 2, 1, "#ffdfbd");
      }
      line(36, 81, 47, 44, ink);
      line(84, 50, 47, 44, ink);
      line(62, 73, 47, 44, ink, 2);
      box(44, 41, 6, 5, ink);
    } else {
      hill(83, 24, "#8d578d");
      hill(92, 29, "#603d79");
      hill(103, 28, "#422e63");
      hill(122, 22, "#2c214c");
      for (let i = 0; i < 63; i++) {
        let x = rnd() * W,
          y = 122 + Math.abs(115 - x) * 0.14 + rnd() * 13,
          h = 6 + rnd() * 31;
        for (let k = 0; k < h; k++)
          if (k % 6 < 5)
            box(x - k * 0.19, y - h + k, 1 + Math.floor(k * 0.38), 2, ink);
      }
      hill(134, 10, ink);
      box(205, 27, 2, 57, ink);
      box(205, 25, 2, 3, cream);
    }
    const a =
      type === 0
        ? [
            [0, 97],
            [36, 82],
            [59, 88],
            [92, 61],
            [113, 71],
            [146, 43],
            [168, 55],
            [208, 25],
            [240, 30],
          ]
        : [
            [28, 100],
            [75, 100],
            [86, 89],
            [86, 65],
            [94, 57],
            [135, 57],
            [146, 68],
            [146, 89],
            [157, 100],
            [186, 100],
            [206, 80],
          ];
    const at = (p) => {
      const point = p * (a.length - 1),
        i = Math.min(a.length - 2, Math.floor(point));
      return a[i].map((v, j) => v + (a[i + 1][j] - v) * (point - i));
    };
    if (type === 2) {
      if (type === 2) line(75, 100, 157, 100, "#b992ff", 2);
      for (let i = 1; i < a.length; i++)
        line(...a[i - 1], ...a[i], type === 2 ? "#ffceae" : "#ffedd6ab", 1);
      a.forEach(([x, y], i) => {
        if (type === 2 && ![0, 1, 4, 5, 8, 10].includes(i)) return;
        disc(x, y, type === 2 ? 4 : 2, cream);
        disc(x, y, type === 2 ? 2 : 1, "#8d466c");
      });
    }
    pen = ctx;
    function glow(x, y, r, color) {
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
      gradient.addColorStop(0, color);
      gradient.addColorStop(1, color.slice(0, 7) + "00");
      box(x - r, y - r, r * 2, r * 2, gradient);
    }
    function sparkle(x, y, r) {
      glow(x, y, r * 4, "#ffb765aa");
      disc(x, y, 2, cream);
      line(x - r, y, x + r, y, "#fff7ca");
      line(x, y - r, x, y + r, "#fff7ca");
    }
    return (t) => {
      ctx.drawImage(still, 0, 0);
      if (type === 1) {
        const s = (t % 5) / 5;
        glow(177, 37, 37, "#fff2bf44");
        const angle = -2.66 + 1.18 * (0.5 - 0.5 * Math.cos(t * 1.12));
        for (let k = 0; k < 32; k++) {
          const ang = angle - k * 0.009;
          line(
            47,
            43,
            47 + Math.cos(ang) * 66,
            43 + Math.sin(ang) * 66,
            "#8bffff0b",
          );
        }
        line(
          47,
          43,
          47 + Math.cos(angle) * 66,
          43 + Math.sin(angle) * 66,
          "#affbffae",
        );
        glow(47, 43, 11, "#99fbffc0");
        for (let j = 0; j < 4; j++) {
          const x = 255 - ((t * 10 + j * 7) % 290),
            y = 33 + j * 2 + Math.sin(t * 0.8 + j) * 3;
          const wing = Math.sin(t * 4 + j) * 2;
          line(x - 3, y - wing, x, y, ink);
          line(x, y, x + 3, y - wing, ink);
        }
        for (let i = 0; i < 3; i++) {
          let u = (s + i / 3) % 1;
          ctx.globalAlpha = Math.sin(Math.PI * u) * 0.86;
          for (let k = 0; k <= 60; k++) {
            let theta = -2.58 + k * 0.017;
            box(
              47 + Math.cos(theta) * (10 + u * 38),
              44 + Math.sin(theta) * (10 + u * 38),
              2,
              2,
              "#b2fcff",
            );
          }
        }
        ctx.globalAlpha = 1;
        disc(47, 43, 1, cream);
        for (let i = 0; i < 13; i++)
          box(
            173 + Math.sin(i * 13 + t * 0.65) * 14,
            100 + i * 3,
            3 + (i % 4),
            1,
            "#ffe4aeaa",
          );
      } else {
        let head = (t % 5.8) / 5.8;
        const envelope = Math.min(1, head * 12, (1 - head) * 12);
        if (type === 0) {
          const sun = 0.5 + 0.5 * Math.cos(t * 0.85);
          glow(58, 59, 41 + sun * 17, "#ffcf874f");
          for (let j = 0; j < 8; j++) {
            const x = -40 + ((t * 5 + j * 43) % 320),
              y = 17 + ((j * 13) % 39);
            box(x, y, 20, 1, "#ffcca64f");
            box(x + 7, y - 1, 7, 1, "#ffccc634");
          }
          // An illustrative OHLC sequence, unrelated to any security or model output.
          const close = [
            83, 74, 79, 68, 58, 66, 73, 62, 52, 40, 51, 59, 48, 36, 41, 30, 34,
            22,
          ];
          const progress = (t % 8) / 8;
          const sweep = progress * (close.length + 3) - 1;
          const shade = ctx.createLinearGradient(0, 0, 0, 112);
          shade.addColorStop(0, "#1e123429");
          shade.addColorStop(0.7, "#180d337e");
          shade.addColorStop(1, "#180d3300");
          box(0, 0, W, 112, shade);
          for (let y = 23; y < 100; y += 17)
            for (let x = 1; x < 240; x += 5) box(x, y, 2, 1, "#fff5d42b");
          let lastY = 0;
          close.forEach((c, j) => {
            const x = 16 + j * 12,
              open = j ? close[j - 1] : 90,
              up = c < open;
            const color = up ? "#78f5cc" : "#ff817f";
            const dist = sweep - j,
              focus = Math.exp(-dist * dist * 1.1);
            const value = c + Math.round(focus * Math.sin(t * 6) * 2);
            const top = Math.min(open, value),
              bottom = Math.max(open, value);
            const hi = top - 3 - ((j * 5) % 6),
              lo = bottom + 3 + ((j * 3) % 5);
            ctx.globalAlpha = 0.83 + 0.17 * focus;
            box(x - 1, hi, 3, lo - hi + 1, "#25183288");
            box(x, hi, 1, lo - hi + 1, color);
            box(x - 4, top - 1, 9, bottom - top + 3, "#231637b5");
            box(x - 3, top, 7, bottom - top + 1, color);
            box(x - 3, top, 1, bottom - top + 1, "#ffffff66");
            const avg =
              Math.round((c + open + close[Math.max(0, j - 2)]) / 3) + 12;
            if (j) line(x - 12, lastY, x, avg, "#ffdb94");
            lastY = avg;
            ctx.globalAlpha = 1;
            if (focus > 0.03) {
              ctx.globalAlpha = focus;
              glow(x, value, 15, color + "ac");
              disc(x, value, 1, cream);
              ctx.globalAlpha = 1;
            }
          });
          const u = Math.round(16 + 12 * sweep);
          if (u > 0 && u < 236) {
            ctx.globalAlpha = Math.min(1, u / 24, (236 - u) / 24);
            for (let k = 0; k < 107; k += 4) box(u, k, 1, 2, "#fff2d590");
            const i = Math.max(0, Math.min(16, Math.floor(sweep))),
              f = Math.max(0, Math.min(1, sweep - i));
            const avg = (j) =>
              12 +
              (close[j] +
                close[Math.max(0, j - 1)] +
                close[Math.max(0, j - 2)]) /
                3;
            sparkle(u, avg(i) * (1 - f) + avg(i + 1) * f, 3);
            ctx.globalAlpha = 1;
          }
          for (let i = 0; i < 4; i++) {
            let x = ((t * (18 + i * 6) + i * 65) % 250) - 5,
              y = 123 + i * 4;
            box(x, y, 5, 1, i % 2 ? "#f89b99" : "#fed7a6");
            glow(x + 3, y, 5, "#ff948f88");
          }
        } else {
          const branch = (head * 10 - 1) / 7;
          if (branch >= 0 && branch < 1) {
            const x = 75 + 82 * branch;
            glow(x, 100, 12, "#cdabffca");
            disc(x, 100, 2, "#fff1ff");
          }
          for (let k = 0; k < 4; k++) {
            let x = 310 - ((t * 5 + k * 78) % 320),
              y = 25 + k * 7;
            box(x, y, 25, 1, "#efccff50");
            box(x + 4, y - 1, 14, 1, "#efccff45");
          }
        }
        if (type === 2) {
          ctx.globalAlpha = envelope;
          const point = at(head);
          sparkle(...point, 4);
          for (let j = 1; j < a.length; j++) {
            if (head * (a.length - 1) < j) break;
            ctx.globalAlpha = 0.82 * envelope;
            line(...a[j - 1], ...a[j], cream, 2);
          }
          ctx.globalAlpha = 1;
          for (let i = 0; i < 75; i++) {
            let u = head - i * 0.003;
            if (u < 0) break;
            ctx.globalAlpha =
              Math.min(1, head * 12, (1 - head) * 12) * (1 - i / 75);
            const [x, y] = at(u);
            box(x, y, 3, 2, cream);
            if (!i) {
              glow(x, y, 16, "#ffb661ba");
              disc(x, y, 2, "#fffbe6");
            }
          }
          ctx.globalAlpha = 1;
        }
        lights.forEach(([x, y], i) => {
          if (Math.sin(i * 3 + t * 1.1) > 0.56) box(x, y, 2, 2, cream);
        });
        if (type === 2)
          for (let i = 0; i < 17; i++)
            box(207 + i, 28 + 2.6 * Math.sin(i * 0.32 - t * 3), 1, 10, rose);
      }
    };
  }
  const covers = new Map(),
    visible = new Set();
  let frame = 0,
    last = 0;
  function tick(now) {
    frame = 0;
    if (
      reduce.matches ||
      document.hidden ||
      (!visible.size && !document.querySelector(".case-scene"))
    )
      return;
    if (now - last >= 30) {
      const active = document.querySelector("#projectDialog[open] .case-scene");
      if (active) {
        const src = document.querySelector(
          '.cover canvas[data-scene="' + active.dataset.id + '"]',
        );
        covers.get(src)(now / 1000);
        active.getContext("2d").drawImage(src, 0, 0);
      } else visible.forEach((el) => covers.get(el)(now / 1000));
      last = now;
    }
    frame = requestAnimationFrame(tick);
  }
  function refresh() {
    if (!frame) frame = requestAnimationFrame(tick);
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) =>
      e.isIntersecting ? visible.add(e.target) : visible.delete(e.target),
    );
    refresh();
  });
  document.addEventListener("visibilitychange", refresh);
  document.addEventListener("paint-study", refresh);
  reduce.addEventListener("change", refresh);
  for (const el of document.querySelectorAll(".cover canvas")) {
    const paint = artwork(el, el.dataset.scene);
    paint(2.8);
    covers.set(el, paint);
    io.observe(el);
  }
})();

const studyCopy = {
  numoo: [
    ["نمو · Numoo", "Numoo · نمو"],
    ["توقّع اتجاه الأسهم", "Stock direction forecasting"],
    [
      "كيف نعرض مخرجات نماذج مختلفة في تطبيق واحد؟",
      "How can one interface present predictions from several models?",
    ],
    [
      "طوّرت واجهات التطبيق وبنيت واجهة REST باستخدام Python وFlask. ترسل الواجهة المدخلات إلى الخدمة وتعرض التوقّع عند وصول الاستجابة.",
      "I developed the web interfaces and a REST API with Python and Flask. The interface submits inputs to the service and displays the prediction it returns.",
    ],
    [
      "درّب زملائي النماذج. الرسم توضيحي، والسجل يوثّق دوري الشخصي دون نشر كود الفريق أو نتائج النماذج.",
      "My teammates trained the models. The illustration and personal record describe my role. They do not include the team’s code or model results.",
    ],
    ["واجهة المستخدم", "Flask API", "نماذج الفريق"],
    ["Web UI", "Flask API", "Team models"],
  ],
  ncm: [
    ["المركز الوطني للأرصاد", "National Center for Meteorology"],
    [
      "تدريب تعاوني · جدة · 10 أبريل – 25 يوليو 2025",
      "Co-op · Jeddah · 10 April – 25 July 2025",
    ],
    [
      "كيف تتحوّل المقاييس والسجلات إلى صورة واضحة عن حالة الخدمة؟",
      "How do metrics and logs reveal service health?",
    ],
    [
      "تعاملت مع حاويات Docker وDocker Compose. تابعت مقاييس المضيف من Node Exporter عبر Prometheus، واستخدمت Grafana لقراءة المقاييس وسجلات Loki.",
      "I worked with Docker and Compose, monitored host metrics from Node Exporter via Prometheus, and used Grafana to explore metrics and Loki logs.",
    ],
    [
      "أعددت لوحات متابعة وتقارير في بيئة التدريب. المشهد فني وبيانات المختبر محاكاة، ولا يعرض أي منهما بيانات المركز.",
      "I prepared dashboards and reports in the training environment. The artwork and lab simulation contain no operational data from the center.",
    ],
  ],
  pathy: [
    ["Git × Pathy", "Git × Pathy"],
    ["تعلّم Git من خلال النشر", "Learning Git by publishing"],
    [
      "كيف ينتقل التغيير من نسخة محلية إلى موقع منشور؟",
      "How does a local change reach a published website?",
    ],
    [
      "طوّرت الواجهة والمحتوى على فروع منفصلة وتابعت التغييرات عبر طلبات الدمج حتى نشر الموقع التعليمي على GitHub Pages.",
      "I worked on the interface and lessons in separate branches, reviewed changes in pull requests and published the educational site on GitHub Pages.",
    ],
    [
      "يمكن مراجعة الكود وتاريخ التغييرات وطلبات الدمج في المستودع العام.",
      "The public repository contains the source code, commit history and pull requests.",
    ],
  ],
};
document
  .querySelectorAll("button.cover")
  .forEach((b) => (b.onclick = () => openCase(b.dataset.project, b)));
(() => {
  const $ = (s) => document.querySelector(s),
    dialog = $("#projectDialog"),
    reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const live =
    "https://github.com/muathmalsulami/muathmalsulami.github.io/blob/9fc31c0d43e16ad6ec9ccd768920079a51ea1862/app.js";
  document.querySelectorAll('.evidence-link[href^="#"]').forEach(
    (el) =>
      (el.onclick = (e) => {
        if (e.ctrlKey || e.shiftKey || e.metaKey) return;
        e.preventDefault();
        const target = $(el.hash);
        target.click();
        target.focus({ preventScroll: true });
        history.pushState(null, "", el.hash);
        $("#evidence").scrollIntoView({ block: "start" });
      }),
  );
  function clean() {
    if (!dialog.classList.contains("featured-case")) return;
    dialog.querySelector(".travelling")?.remove();
    dialog.classList.remove("featured-case");
    dialog.querySelector(".story-banner")?.remove();
    dialog.querySelector(".brief")?.remove();
    dialog.setAttribute("aria-labelledby", "modalTitle");
  }
  window.presentStudy = (id, opener) => {
    clean();
    const cover = $('.cover canvas[data-scene="' + id + '"]');
    if (!cover) return;
    const en = document.documentElement.lang === "en",
      i = +en,
      data = studyCopy[id];
    dialog.classList.add("featured-case");
    dialog.setAttribute("aria-labelledby", "story-title");
    const hero = document.createElement("div");
    hero.className = "story-banner";
    hero.innerHTML =
      '<canvas width="240" height="144" class="case-scene" aria-hidden="true" data-id="' +
      id +
      '"></canvas><div class="caption"><h2 id="story-title">' +
      data[0][i] +
      "</h2><p>" +
      data[1][i] +
      "</p></div>";
    const canvas = hero.firstChild;
    canvas.getContext("2d").drawImage(cover, 0, 0);
    const brief = document.createElement("div");
    brief.className = "brief";
    brief.innerHTML =
      "<h3>" +
      data[2][i] +
      "</h3><p>" +
      data[3][i] +
      "</p>" +
      (id === "numoo"
        ? '<div class="flow">' +
          data[5 + i]
            .map((name) => "<bdi>" + name + "</bdi>")
            .join('<i aria-hidden="true"></i>') +
          "</div>"
        : "") +
      '<p class="note">' +
      data[4][i] +
      "</p>";
    dialog.querySelector(".modal-heading").before(hero, brief);
    const links = $("#modalLinks");
    links.querySelector("span")?.remove();
    const link = document.createElement("a");
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    if (id !== "pathy") {
      link.href = live + (id === "numoo" ? "#L274-L296" : "#L298-L320");
      link.textContent = en ? "Personal record ↗" : "سجلّي الشخصي ↗";
      links.querySelector("a").textContent = en
        ? "Open simulation"
        : "جرّب المحاكاة";
    } else {
      link.href =
        "https://github.com/muathmalsulami/learn-git-with-pathy/pulls?q=is%3Apr+is%3Aclosed";
      link.textContent = en ? "Pull requests ↗" : "طلبات الدمج ↗";
      links.prepend(links.lastElementChild);
    }
    links.append(link);
    dialog.scrollTop = 0;
    document.dispatchEvent(new Event("paint-study"));
    source = cover;
    if (reduced.matches || !opener?.closest(".study")) {
      source = null;
      return;
    }
    travel(false);
  };
  let source,
    flight,
    closing = false;
  const duration = 720,
    easing = "cubic-bezier(.35,0,.18,1)";
  function travel(back) {
    const canvas = dialog.querySelector(".case-scene"),
      shell = dialog.querySelector(".modal-shell");
    const a = source.parentElement.getBoundingClientRect(),
      b = canvas.getBoundingClientRect();
    if (!b.width || !a.width) {
      if (back) dialog.close();
      return;
    }
    const layer = canvas.cloneNode();
    layer.className = "travelling";
    layer.setAttribute("aria-hidden", "true");
    dialog.append(layer);
    const paint = () => {
      if (!layer.isConnected) return;
      layer.getContext("2d").drawImage(source, 0, 0);
      requestAnimationFrame(paint);
    };
    paint();
    const box = (r, element, round) => ({
      left: r.x + "px",
      top: r.y + "px",
      width: r.width + "px",
      height: r.height + "px",
      objectPosition: getComputedStyle(element).objectPosition,
      borderRadius: round,
    });
    const frames = [
      box(a, source, "15px"),
      box(b, canvas, "18px 18px 0px 0px"),
    ];
    if (source.dataset.scene === "numoo")
      frames[0].borderRadius =
        innerWidth <= 800
          ? "20px 20px 0px 0px"
          : document.dir === "rtl"
            ? "20px 0px 0px 20px"
            : "0px 20px 20px 0px";
    const settings = {
      duration,
      easing,
      fill: "both",
      direction: back ? "reverse" : "normal",
    };
    const move = layer.animate([frames[0],{...frames[1],offset:.89},frames[1]], settings);
    const mask=canvas.animate([{opacity:0},{opacity:0,offset:.89},{opacity:1,offset:.9},{opacity:1}],settings);
    const rest = shell.animate(
      [
        { opacity: 0 },
        { opacity: 0, offset: 0.2 },
        { opacity: 1, offset: 0.91 },
        { opacity: 1 },
      ],
      settings,
    );
    const reveal = layer.animate(
      [{ opacity: 1 }, { opacity: 1, offset: 0.9 }, { opacity: 0 }],
      settings,
    );
    const veil = dialog.animate(
      [
        { backgroundColor: "rgba(5,3,12,0)", backdropFilter: "blur(0px)" },
        { backgroundColor: "rgba(5,3,12,.75)", backdropFilter: "blur(7px)" },
      ],
      { ...settings, pseudoElement: "::backdrop" },
    );
    const animations = [move, rest, reveal, veil, mask];
    source.style.visibility = "hidden";
    flight = { animations, layer };
    move.onfinish = () => {
      if (closing) dialog.close();
      endFlight();
    };
  }
  function endFlight() {
    if (flight) {
      flight.animations.forEach((a) => a.cancel());
      flight.layer.remove();
      flight = null;
    }
    if (source && (!dialog.open || closing)) source.style.visibility = "";
  }
  function dismiss(event) {
    if (!dialog.classList.contains("featured-case")) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (closing) return;
    closing = true;
    if (reduced.matches || !source) {
      dialog.close();
      return;
    }
    if (flight) {
      flight.animations.forEach((a) => a.reverse());
      return;
    }
    const offset = dialog.scrollTop;
    if (offset > 2) {
      const begin = performance.now();
      function rewind(now) {
        if (!dialog.open || !closing) return;
        const f = Math.min(1, (now - begin) / 240);
        dialog.scrollTop = offset * (1 - f) ** 3;
        if (f < 1) requestAnimationFrame(rewind);
        else travel(true);
      }
      requestAnimationFrame(rewind);
    } else travel(true);
  }
  dialog.addEventListener("cancel", dismiss);
  dialog.addEventListener(
    "click",
    (event) => {
      if (event.target === dialog || event.target.closest("#dialogClose"))
        dismiss(event);
    },
    true,
  );
  dialog.addEventListener("close", () => {
    endFlight();
    source = null;
    closing = false;
    clean();
  });
  window.addEventListener("resize", () => {
    if (flight) {
      endFlight();
      if (closing) dialog.close();
    }
  });
})();
