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
  function scene(canvas, id) {
    const type = [0, 2, 1, 2][id];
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
      [id === 1 ? 199 : 179, 54, 22],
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
      if (id === 3) box(205, 27, 2, 57, ink);
      if (id === 3) box(205, 25, 2, 3, cream);
    }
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
    const gold = "#ffce87",
      mint = "#89ffdd",
      violet = "#c4a5ff",
      night = "#181632";
    function panel(x, y, w, h, c = night) {
      box(x + 3, y - 1, w - 6, h + 2, ink);
      box(x - 1, y + 3, w + 2, h - 6, ink);
      box(x + 2, y, w - 4, h, c);
      box(x, y + 2, w, h - 4, c);
      box(x + 3, y, w - 6, 1, "#ffe6cd99");
    }
    function route(a, c, w = 1) {
      for (let i = 1; i < a.length; i++) line(...a[i - 1], ...a[i], c, w);
    }
    function runner(a, p, c) {
      if (p < 0 || p > 1) return;
      for (let j = 10; j >= 0; j--) {
        let u = Math.max(0, p - j * 0.009) * (a.length - 1),
          k = Math.min(a.length - 2, Math.floor(u)),
          [x, y] = a[k].map((v, i) => v + (a[k + 1][i] - v) * (u - k));
        if (!j) {
          glow(x, y, 11, c + "ad");
          disc(x, y, 2, cream);
        } else box(x, y, 2, 2, c);
      }
    }
    return (t) => {
      pen = ctx;
      ctx.drawImage(still, 0, 0);
      const p = (t / 8) % 1,
        ease = (x) =>
          0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, x)));
      const shade = ctx.createLinearGradient(0, 0, 0, 144);
      shade.addColorStop(0, "#100d2a33");
      shade.addColorStop(0.68, "#130f2955");
      shade.addColorStop(1, "#100d2aba");
      box(0, 0, 240, 144, shade);
      const sand = "#ffdeb2",
        ice = "#b8eedf";
      for (const [x, y] of lights) {
        ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 1.4 + x);
        box(x, y, 2, 1, sand);
      }
      ctx.globalAlpha = 1;
      if (id === 0) {
        let cols = [
          [23, 47, 63, 79, 95],
          [89, 38, 55, 72, 89, 106],
          [125, 48, 64, 80, 96],
          [158, 72],
        ];
        let pts = cols.map(([x, ...ys]) => ys.map((y) => [x, y]));
        for (let j = 0; j < 3; j++)
          for (const a of pts[j])
            for (const b of pts[j + 1]) {
              if (j !== 2 && Math.abs(a[1] - b[1]) > 24) continue;
              route([a, b], "#20162f6e", 2);
              route([a, b], "#ffe1d77d");
              if ((a[1] + b[1]) % 3 === 0 || j === 2)
                runner(
                  [a, b],
                  (p - j * 0.16 - (a[1] % 7) * 0.009 - 0.03) * 6,
                  sand,
                );
            }
        pts.forEach((col, j) =>
          col.forEach(([x, y]) => {
            let f = Math.max(0, 1 - Math.abs(p - j * 0.16 - 0.078) * 10);
            glow(x, y, 6 + 8 * f, "#ffb77572");
            disc(x, y, 3, night);
            disc(x, y, 2, f > 0.4 ? cream : j % 2 ? gold : ice);
          }),
        );
        let a = [
          [158, 72],
          [168, 64],
          [177, 70],
          [187, 54],
          [195, 58],
          [207, 40],
          [215, 46],
          [228, 30],
        ];
        for (let i = 1; i < 8; i++) {
          let [x, y] = a[i];
          box(x, y - 6, 1, 18, "#fff3dfb0");
          box(x - 2, y - 2, 5, 9, i % 2 ? ice : rose);
        }
        route(a, "#fff3da90");
        runner(a, (p - 0.56) * 3, sand);
      } else if (id === 1) {
        const phase = ease((p - 0.26) * 6) - ease((p - 0.76) * 6);
        const q = phase < 0.5 ? 0 : 1;
        box(0, 122, 240, 22, "#161229");
        box(0, 122, 240, 2, "#a67682");
        box(0, 126, 240, 1, "#533355");
        panel(29, 32, 144, 86, "#15122a");
        box(34, 37, 134, 74, "#282039");
        box(18, 118, 166, 4, "#b196aa");
        box(20, 120, 162, 2, "#685573");
        box(89, 118, 24, 2, ink);
        for (let i = 0; i < 3; i++)
          box(40 + i * 5, 41, 2, 2, [rose, gold, mint][i]);
        function layout(x, y, w, h, s) {
          let r = s ? 0 : 50,
            l = x + (w - r) * q,
            tx = x + (1 - q) * r + 5;
          if (r) {
            ctx.drawImage(still, 125, 18, 110, 112, Math.round(l), y, r, h);
          }
          for (let i = 0; i < 4; i++) {
            let len = Math.round((w - r - 10) * [0.72, 1, 0.86, 0.56][i]);
            box(
              tx + q * (w - r - 10 - len),
              y + 7 + i * 7,
              len,
              i ? 1 : 4,
              i ? "#b6a6c5" : cream,
            );
          }
          box(tx + q * (w - r - 26), y + 37, 16, 5, "#e2b0ad");
        }
        ctx.globalAlpha = Math.abs(1 - 2 * phase);
        layout(40, 50, 122, 54, false);
        ctx.globalAlpha = 1;
        panel(162, 57, 38, 68);
        box(165, 61, 32, 60, "#372748");
        box(177, 61, 9, 1, ink);
        ctx.globalAlpha = Math.abs(1 - 2 * phase);
        layout(165, 68, 32, 50, true);
        ctx.globalAlpha = 1;
        box(204, 122, 26, 1, "#eead83");
      } else if (id === 2) {
        for (let i = 0; i < 22; i++)
          box(
            151 + ((i * 17) % 55) + 3 * Math.sin(t + i),
            104 + (i % 17) * 2,
            2 + (i % 5),
            1,
            "#ffdda677",
          );
        for (let i = 0; i < 3; i++) {
          let f = (p * 2 + i / 3) % 1,
            r = 6 + f * 30;
          ctx.globalAlpha = Math.sin(Math.PI * f) * 0.8;
          for (let k = -0.65; k < 0.8; k += 0.025)
            box(47 - r * Math.cos(k), 44 + r * Math.sin(k), 1, 1, ice);
        }
        ctx.globalAlpha = 1;
        glow(47, 44, 11, "#ffcc8899");
        disc(47, 44, 1, cream);
        box(99, 57, 131, 52, "#101d36bb");
        for (let i = 0; i < 4; i++) box(104, 63 + i * 10, 121, 1, "#bad6e520");
        let a = Array.from({ length: 121 }, (_, i) => {
          let u = (i + Math.floor(p * 120)) % 120;
          return [
            104 + i,
            78 +
              Math.round(
                3 * Math.sin(u * 0.157) +
                  2 * Math.cos(u * 0.314) -
                  14 * Math.exp(-((u - 60) ** 2) / 75),
              ),
          ];
        });
        route(a, ice);
        runner(a, (p * 2) % 1, ice);
        for (let i = 0; i < 3; i++) {
          box(105, 91 + 5 * i, 3, 2, i === 1 ? gold : ice);
          box(
            112,
            91 + 5 * i,
            Math.round(57 + 25 * Math.sin((t * Math.PI) / 2 + i)),
            2,
            "#a3b7d4",
          );
        }
      } else {
        let a = [
            [16, 95],
            [58, 95],
            [81, 72],
            [81, 60],
            [97, 44],
            [141, 44],
            [158, 61],
            [158, 75],
            [178, 95],
          ],
          b = [
            [58, 95],
            [178, 95],
          ],
          c = [
            [178, 95],
            [224, 95],
          ];
        for (let v of [a, b, c]) {
          route(v, "#22183699", 3);
          route(v, v === a ? "#ffe3cb" : "#d8c4ff");
        }
        for (let [x, y] of [
          [16, 95],
          [58, 95],
          [97, 44],
          [118, 44],
          [141, 44],
          [178, 95],
          [224, 95],
        ]) {
          disc(x, y, 4, ink);
          disc(x, y, 2, sand);
        }
        runner(a, p * 1.36, sand);
        runner(b, (p - 0.095) * 1.57, violet);
        runner(c, (p - 0.735) * 4, ice);
        if (p > 0.7) {
          glow(178, 95, 16, "#98ffe580");
          disc(178, 95, 3, ice);
        }
      }
    };
  }
  let haltPixel = () => {};
  function pixelField(canvas, id) {
    haltPixel();
    const paint = scene(canvas, id),
      media = matchMedia("(prefers-reduced-motion: reduce)");
    let frame,
      start = performance.now(),
      last = 0,
      visible = false;
    function tick(now) {
      if (now - last > 41) {
        paint((now - start) / 1000);
        last = now;
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (media.matches) paint(6.4);
      else if (visible && !document.hidden) frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    paint(media.matches ? 6.4 : 0);
    haltPixel = () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }
  document.addEventListener("DOMContentLoaded", () => {
    const root = document.querySelector("#skills"),
      nav = document.createElement("div"),
      body = document.createElement("div");
    nav.className = "field-nav";
    body.className = "field-body";
    nav.innerHTML = "<i></i>";
    root.querySelector(".section-head").after(nav, body);
    const groups = [
      [
        "الذكاء والبيانات",
        "AI & data",
        "python ai api sql vision",
        "من الطلب إلى التنبؤ",
        "From request to prediction",
        "numoo",
        "Numoo",
      ],
      [
        "تطوير الويب",
        "Web development",
        "html css javascript ux flask",
        "بناء واجهة ثنائية اللغة",
        "Building a bilingual interface",
        "portfolio",
        "MUATH",
      ],
      [
        "الأنظمة",
        "Systems",
        "docker prometheus grafana loki linux observability",
        "قراءة المقاييس والسجلات",
        "Reading metrics and logs",
        "ncm",
        "NCM",
      ],
      [
        "سير العمل",
        "Workflow",
        "git github gitactions writing",
        "من الفرع إلى الدمج",
        "From branch to merge",
        "pathy",
        "Pathy",
      ],
    ];
    let active = 0;
    function position() {
      const el = nav.children[active + 1];
      Object.assign(nav.firstChild.style, {
        width: el.offsetWidth + "px",
        height: el.offsetHeight + "px",
        transform: "translate(" + el.offsetLeft + "px," + el.offsetTop + "px)",
      });
    }
    function draw(n) {
      active = n;
      const en = +(document.documentElement.lang === "en"),
        g = groups[n],
        motion = !matchMedia("(prefers-reduced-motion: reduce)").matches;
      root.querySelector("#skillsTitle").textContent = en
        ? "Skills in practice"
        : "المهارات في التطبيق";
      root.querySelector(".section-head p").textContent = en
        ? "Explore the tools behind each project."
        : "اختر مجالًا لتعرف كيف استخدمت أدواته.";
      groups.forEach((v, j) => {
        let b = nav.children[j + 1];
        b.textContent = v[en];
        b.setAttribute("aria-pressed", j === n);
      });
      position();
      body.innerHTML = `<div class="field-art"><div class="field-code">0${n + 1} / ${g[6].toUpperCase()}</div><canvas aria-hidden="true"></canvas><h3>${g[3 + en]}</h3><button>${en ? "Case study" : "دراسة الحالة"} ↗</button></div><div class="field-list"></div>`;
      pixelField(body.querySelector("canvas"), n);
      const btn = body.querySelector("button");
      btn.onclick = () => openCase(g[5], btn);
      g[2].split(" ").forEach((key, i) => {
        let card = root
          .querySelector('.skills-grid [data-skill="' + key + '"]')
          .cloneNode(true);
        body.lastChild.append(card);
        if (motion)
          card.animate(
            [
              { opacity: 0, transform: "translateY(9px)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 360, delay: i * 38, fill: "backwards" },
          );
      });
    }
    groups.forEach((v, i) => {
      let b = document.createElement("button");
      b.onclick = () => {
        if (i !== active) draw(i);
      };
      nav.append(b);
    });
    new MutationObserver(() => draw(active)).observe(
      root.querySelector("#skillsDevelopment"),
      { childList: true },
    );
    new ResizeObserver(position).observe(nav);
    draw(0);
  });
})();

document.addEventListener('DOMContentLoaded',()=>{
const root=document.querySelector('#journey'),frame=document.createElement('div');
frame.className='ridge';root.append(frame);root.classList.add('ridge-ready');
frame.innerHTML='<div class="skyline"><canvas aria-hidden="true"></canvas><div class="stops"><i class="trail"></i></div></div><div class="chapter"><span></span><section id="journeyDetail" aria-live="polite"></section><button></button></div>';
const canvas=frame.querySelector('canvas'),ctx=canvas.getContext('2d'),nav=frame.querySelector('.stops'),detail=frame.querySelector('section'),next=frame.querySelector('.chapter button'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
let current=0,en=0;
function sky(){
let w=canvas.width=Math.round(canvas.clientWidth*160/canvas.clientHeight),h=canvas.height=160,seed=567;
const r=()=> (seed=seed*16807%2147483647)/2147483647;
const rect=(x,y,a,b,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.floor(x),Math.floor(y),Math.ceil(a),Math.ceil(b))};
const gradient=ctx.createLinearGradient(0,0,0,116);
['#17102f','#49306c','#b06890','#ffc495'].forEach((c,i)=>gradient.addColorStop(i/3,c));rect(0,0,w,h,gradient);
for(let i=0;i<w*.48;i++)rect(r()*w,r()*67,1,1,'#f7dcff88');
let x=Math.round(w*.29);
for(let i=5;i>=0;i--){ctx.fillStyle=i?'#ffdcac0b':'#ffdbac';ctx.beginPath();ctx.arc(x,61,15+5*i,0,7);ctx.fill()}
for(let j=0;j<3;j++){let noise=0;for(let i=0;i<w;i++){noise=noise*.93+r()*3-1.5;let y=72+j*15+Math.sin(i*.042+j)*8+Math.sin(i*.108+j)*3+noise;rect(i,y,1,145,['#74446b','#50335f','#291d47'][j])}}
for(let i=0;i<w;i+=4){let y=91+r()*17;rect(i,y,5,50,'#251b3b');for(let j=0;j<6;j++)if(r()<.6)rect(i+r()*4,y+3+j*4,1,1,'#ffc990')}
x=Math.floor(w*.67);
const dark='#211937';for(let i=-3;i<=3;i++){let y=67+Math.abs(i)*6;rect(x+i*12-6,y,12,112-y,dark);for(let j=0;j<3;j++)rect(x+i*12-4+j*3,y+2,1,105-y,'#76516c')}
rect(x-9,43,19,59,dark);rect(x-10,59,21,2,'#d69a76');rect(x-10,41,21,2,'#d69a76');
for(let i=0;i<10;i++)rect(x-i,31+i,2*i+1,1,dark);
rect(x,15,1,18,'#efbd87');rect(x-1,22,3,10,dark);
ctx.strokeStyle='#ffcb89';ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(x,14,3,-.6,3.9);ctx.stroke();
ctx.fillStyle='#ffdda0';ctx.beginPath();ctx.arc(x+.5,51,7,0,7);ctx.fill();ctx.strokeStyle=dark;ctx.beginPath();ctx.moveTo(x-3,49);ctx.lineTo(x,51);ctx.lineTo(x+4,47);ctx.stroke();
for(let i=-6;i<=6;i+=3)rect(x+i,63,1,32,'#936178');
for(let i=0;i<w;i++)rect(i,112+6*Math.sin(i*.06)+r()*4,1,50,'#171229')
}
new ResizeObserver(sky).observe(canvas);sky();
const entries=[
['الجامعة','Study','جامعة أم القرى · مكة','Umm Al-Qura University · Makkah','بدأت دراسة الذكاء الاصطناعي في جامعة أم القرى. تعرّفت خلال الدراسة على البرمجة وتحليل البيانات، ثم جمعت بينهما في مشروع التخرج.','I studied artificial intelligence, programming and data analysis at Umm Al-Qura University.'],
['التدريب','Co-op','المركز الوطني للأرصاد · جدة','National Center for Meteorology · Jeddah','من أبريل إلى يوليو 2025، تدربت على مراقبة الخدمات داخل الحاويات. استخدمت Grafana لقراءة المقاييس من Prometheus والسجلات من Loki.','From April to July 2025, I worked with containerized services and explored Prometheus metrics and Loki logs in Grafana.'],
['التخرّج','Degree','بكالوريوس الذكاء الاصطناعي بمرتبة الشرف الثانية','AI degree · Second Class Honors','تخرّجت في 28 يونيو 2026. في مشروع «نمو» طوّرت واجهات التطبيق وربطتها عبر Flask بنماذج توقّع اتجاه الأسهم التي درّبها زملائي.','I graduated on June 28, 2026. For Numoo, I built the UI and Flask API for my teammates’ forecasting models.'],
['كاوست','KAUST','KAUST Academy · الذكاء الاصطناعي','KAUST Academy · Artificial Intelligence','بدأت الرحلة باللقاء التعريفي في أكتوبر 2026، ثم قُبلت رسميًا في نوفمبر. اجتزت المرحلة الأولى وتأهلت للمرحلة الثانية المقررة في يناير 2027.','My journey began at an October 2026 information session. I was formally accepted in November, passed Stage 1, and qualified for Stage 2 in January 2027.'],
['باثي','Pathy','من الفروع إلى النشر','From branches to deployment','طبّقت دورة العمل باستخدام Git وGitHub في مشروع باثي، من إنشاء الفروع ومراجعة التغييرات إلى نشر الموقع.','I used Git and GitHub to take Pathy from feature branches through review to a published site.'],
['نَسَب','NASAB','نشر الإصدار الأصلي لبحث نَسَب','NASAB original research release','نشرت المصدر الأصلي لبحث تحديد السلف المباشر للشيفرة البرمجية، مع توثيق منهج التقييم وحدوده. يمكنك استكشاف دراسة الحالة والتجربة في قسم الأعمال.','I published the original code-lineage research source, with evaluation methods and their limitations. Explore the case study and demonstration in selected work.']
];
function show(i){
current=i;const a=entries[i];nav.firstChild.style.transform='scaleX('+(i/(entries.length-1))+')';
nav.querySelectorAll('button').forEach((b,k)=>b.setAttribute('aria-pressed',i===k));
frame.querySelector('.chapter span').textContent=String(i+1).padStart(2,'0')+' / '+String(entries.length).padStart(2,'0');
Array.from(detail.children).forEach((el,k)=>{el.setAttribute('aria-hidden',k!==i);el.style.visibility=k===i?'visible':'hidden'});
next.textContent=i===entries.length-1?(en?'Back to start':'العودة للبداية'):(en?'Next milestone →':'المحطة التالية ←');
detail.getAnimations().forEach(a=>a.cancel());if(!reduce.matches)detail.animate([{opacity:.25,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'})
}
function refresh(){
en=+(document.documentElement.lang==='en');root.querySelector('h2').textContent=en?'My journey':'مسيرتي المهنية';
root.querySelector('.section-head p').textContent=en?'Explore six milestones, starting in Makkah.':'اختر محطة من رحلتي التي بدأت في مكة.';
detail.innerHTML=entries.map(a=>'<div><h3>'+a[2+en]+'</h3><p>'+a[4+en]+'</p></div>').join('');
entries.forEach((a,i)=>{let b=nav.children[i+1]||document.createElement('button');b.innerHTML='<strong>'+(['2022','2025','2026',en?'Oct 26':'أكتـ 26','2026',en?'Dec 26':'ديسـ 26'][i])+'</strong><i></i><small>'+a[en]+'</small>';b.onclick=()=>show(i);b.setAttribute('aria-controls','journeyDetail');if(!b.parentNode)nav.append(b)});show(current)}
nav.addEventListener('keydown',e=>{
let k=current;
if(e.key==='Home')k=0;else if(e.key==='End')k=entries.length-1;
else if(['ArrowLeft','ArrowRight'].includes(e.key))k=(current+entries.length+((e.key==='ArrowRight')===Boolean(en)?1:-1))%entries.length;
else return;
e.preventDefault();show(k);nav.children[k+1].focus({preventScroll:true})
});
next.onclick=()=>show((current+1)%entries.length);new MutationObserver(refresh).observe(document.querySelector('#journeyTrack'),{childList:true});refresh();
});
document.addEventListener('DOMContentLoaded',()=>{
const $=s=>document.querySelector(s),root=document.documentElement,rm=matchMedia('(prefers-reduced-motion: reduce)'),en=()=>root.lang==='en';
const wash=document.createElement('div');wash.className='evening';wash.ariaHidden='true';document.body.prepend(wash);
const zone=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting)wash.dataset.zone=e.target.id},{rootMargin:'-39% 0px -39% 0px'});
document.querySelectorAll('main>section').forEach(s=>zone.observe(s));
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('in-shot',e.isIntersecting)),{threshold:.12});
for(const sel of ['.about-image','.contact-panel']){
const host=$(sel),sig=$('.portrait-signature').cloneNode(true);sig.setAttribute('class','ink-name');host.append(sig);reveal.observe(host)
}
const stars=document.createElement('div');stars.className='window-lights';stars.ariaHidden='true';
for(let i=0;i<32;i++){const s=document.createElement('i');s.style.cssText='left:'+((i*37+5)%99)+'%;top:'+(i%3?58+(i*7%9):10+(i*11%24))+'%;animation-delay:-'+i*.61+'s';stars.append(s)}
$('.skyline').prepend(stars);reveal.observe($('.skyline'));
const lab=$('#proofLab'),flow=document.createElement('div'),run=document.createElement('button');
flow.className='request-line';flow.dir='ltr';flow.ariaHidden='true';$('.console-graph').after(flow);
run.className='run-demo';run.type='button';$('#scenarioControls').after(run);
let timer=0,auto=false,runningMode='';
function refresh(){
 const integrate=lab.dataset.lab==='integrate',i=['steady','surge','recover'].indexOf(lab.dataset.signal);
 lab.querySelectorAll('.scenario-controls button').forEach((el,k)=>{el.classList.toggle('active',k===i);el.setAttribute('aria-pressed',k===i)});
 run.textContent=timer?(en()?'Stop demo':'إيقاف العرض'):(en()?integrate?'Trace one request →':'Play the incident →':integrate?'تتبّع طلبًا واحدًا ←':'شغّل سيناريو الضغط ←');
 flow.innerHTML=['UI','Flask','Model','UI'].map((t,k)=>'<span class="'+([0,1,1,2][k]===i?'lit':'')+'">'+t+'</span>').join('<i></i>');
 const copy=integrate?[
 ['تتحقق الواجهة من المدخلات وتجهّز الطلب.','The interface validates the input and prepares the request.'],
 ['يمرّر Flask الطلب إلى المكوّن الذي طوّره الفريق ويستقبل النتيجة.','Flask calls the team’s model component and receives its result.'],
 ['تعرض الواجهة النتيجة. هذا شرح للمسار ولا يُشغّل نموذجًا فعليًا.','The interface displays the result. This demo does not run a model.']
 ]:[
 ['هذه نقطة المقارنة. راقب كيف يتغير المؤشر عند رفع الحمل.','This is the baseline. Raise the load to compare the signal.'],
 ['ارتفع المؤشر. نراجع السجلات في الفترة نفسها قبل تحديد السبب.','The signal rose. Check logs from the same time window before attributing a cause.'],
 ['انخفض المؤشر. قارنه بخط الأساس وتحقق من استقرار الخدمة.','The signal fell. Compare it with the baseline and check that the service stays stable.']
 ];
 $('#labLesson').textContent=copy[i][+en()];
 $('.proof-case-link').textContent=en()?(integrate?'Numoo case study ↗':'NCM case study ↗'):(integrate?'دراسة حالة نمو ↗':'دراسة تدريب الأرصاد ↗');
}
function stop(){clearTimeout(timer);timer=0;refresh()}
function step(i){runningMode=lab.dataset.lab;auto=true;lab.querySelectorAll('[data-signal]')[i].click();auto=false;timer=setTimeout(()=>i===2?stop():step(i+1),3300);refresh()}
run.onclick=()=>timer?stop():step(0);
lab.addEventListener('click',e=>{if(!auto&&e.target.closest('button[data-signal],button[data-lab-mode]'))stop()},true);
$('.proof-case-link').addEventListener('click',e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();e.stopImmediatePropagation();stop();openCase(lab.dataset.lab==='integrate'?'numoo':'ncm',e.currentTarget)},true);
new MutationObserver(()=>{if(timer&&lab.dataset.lab!==runningMode)stop();else refresh()}).observe(lab,{attributes:true,attributeFilter:['data-lab','data-signal']});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
new IntersectionObserver(([e])=>{if(!e.isIntersecting&&timer)stop()}).observe(lab);
refresh();
});
