/* Draws the site from content.js. You rarely need to change this file. */
{
  const S = window.SITE, $ = id => document.getElementById(id), root = document.documentElement;
  const e = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const all = (list, f) => (list || []).map(f).join("");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = (t, a, b) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };
  const todo = t => S.preview && t ? `<p class="todo"><b>To add:</b> ${e(t)}. This box only shows in preview.</p>` : "";
  const zoom = i => `<button type="button" data-zoom data-cap="${e(i.caption || i.alt)}" aria-label="Enlarge: ${e(i.alt)}"><img src="${e(i.src)}" alt="${e(i.alt)}" loading="lazy"></button>`;
  const arrow = d => `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="${d < 0 ? "M12 4 6 10l6 6" : "m8 4 6 6-6 6"}"/></svg>`;

  /* ---------- Galleries: swipe, arrows, dots and a count ---------- */
  const gal = (name, items, draw) => `<div class="gal" role="group" aria-label="${e(name)}">
    <div class="track" tabindex="0">${all(items, i => `<figure class="slide" data-cap="${e(i.caption || i.title)}">${draw(i)}</figure>`)}</div>
    <div class="foot pad"><div aria-live="polite"><span class="cap"></span> <span class="num"></span></div>
    <div class="dots">${all(items, (i, n) => `<button type="button" aria-label="Picture ${n + 1} of ${items.length}"></button>`)}</div>
    <div class="arrows"><button type="button" aria-label="Previous">${arrow(-1)}</button><button type="button" aria-label="Next">${arrow(1)}</button></div></div></div>`;
  const pic = i => `<div class="pic ${i.cut ? "cut" : i.full ? "full" : i.blend ? "blend" : ""}">${zoom(i)}</div>`;
  const wire = g => {
    const track = g.querySelector(".track"), n = track.children.length, dots = [...g.querySelectorAll(".dots button")], [prev, next] = g.querySelectorAll(".arrows button");
    let at = -1;
    const mark = () => {
      const k = clamp(Math.round(track.scrollLeft / Math.max(1, track.clientWidth)), 0, n - 1);
      if (k === at) return; at = k;
      g.querySelector(".cap").textContent = track.children[k].dataset.cap; g.querySelector(".num").textContent = `${k + 1} of ${n}`;
      dots.forEach((d, i) => i === k ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current"));
      prev.disabled = k === 0; next.disabled = k === n - 1;
    };
    const go = k => track.scrollTo({ left: clamp(k, 0, n - 1) * track.clientWidth, behavior: still ? "instant" : "smooth" });
    track.addEventListener("scroll", mark, { passive: true });
    dots.forEach((d, i) => d.addEventListener("click", () => go(i)));
    prev.addEventListener("click", () => go(at - 1)); next.addEventListener("click", () => go(at + 1));
    track.addEventListener("keydown", ev => { const d = { ArrowLeft: -1, ArrowRight: 1 }[ev.key]; if (d) { ev.preventDefault(); go(at + d); } });
    addEventListener("resize", () => { track.scrollTo({ left: at * track.clientWidth, behavior: "instant" }); });
    mark();
  };

  /* ---------- Home ---------- */
  $("headline").textContent = S.headline; $("intro").textContent = S.intro;
  $("heroObj").src = S.heroImage.src; $("heroObj").alt = S.heroImage.alt;
  $("heroCap").textContent = S.heroImage.caption; $("heroCap").href = S.heroImage.link;
  const say = p => `<div class="say pad"><h2 class="big">${e(p.title)}</h2><p>${e(p.short)}</p><a class="btn" href="#${e(p.id)}">View project</a></div>`;
  $("engineering").innerHTML = all(S.engineering, p => p.explode
    ? `<section class="boom ${p.explode === "weapon" ? "wpn" : "att"}" data-model="${e(p.explode)}"><div class="hold"><canvas role="img" aria-label="CAD parts of the ${e(p.title)} coming together"></canvas>${say(p)}</div></section>`
    : `<section class="over drift${p.wrap ? " wrap" : ""}"><img src="${e(p.photo)}" alt="">${say(p)}</section>`);
  const logo = i => `<figure><img src="${e(i.src)}" alt="${e(i.alt)}" class="${i.glow ? "glow" : ""}"><figcaption>${e(i.caption)}</figcaption></figure>`;
  document.querySelectorAll(".logorow").forEach(x => x.innerHTML = all(S.logos, logo));

  /* ---------- Project pages ---------- */
  const mech = m => `<section class="mech night band"><div class="in pad"><svg viewBox="0 0 640 400" role="img" aria-label="Diagram of the prongs aligning, pushing, twisting and locking"></svg><div><h2>${e(m.title)}</h2><ol>${all(m.steps, s => `<li><button type="button"><b>${e(s.title)}</b><span><i>${e(s.text)}</i></span></button></li>`)}</ol><p class="note">${e(m.note)}</p></div></div></section>`;
  $("pages").innerHTML = all(S.engineering, (p, n) => {
    const nx = S.engineering[(n + 1) % S.engineering.length];
    return `<article data-view="${e(p.id)}" hidden>
    <section class="lead"><div class="in pad"><h1 class="big">${e(p.title)}</h1><p class="meta">${e(p.meta)}</p><img class="obj" src="${e(p.hero.src)}" alt="${e(p.hero.alt)}"></div></section>
    <section class="band ice"><div class="about pad rv"><p>${e(p.summary)}</p><dl class="facts">${all(p.facts, ([k, v]) => `<div><dt>${e(k)}</dt><dd>${e(v)}</dd></div>`)}</dl></div></section>
    ${p.mechanism ? mech(p.mechanism) : ""}
    ${p.versions ? `<section class="sky" style="padding-top:clamp(48px,6vw,96px)"><h2 class="pad rv">${e(p.versionsTitle)}</h2>${gal(p.versionsTitle, p.versions, v => `<div class="ver pad"><img src="${e(v.src)}" alt="${e(v.alt)}" loading="lazy"><div class="txt"><h3>${e(v.title)}</h3><p class="status">${e(v.status)}</p><p><strong>Findings:</strong> ${e(v.problem)}</p><p><strong>Action:</strong> ${e(v.change)}</p></div></div>`)}</section>` : ""}
    ${p.clips ? `<section class="clips night${p.clips.length === 1 ? " solo" : ""}" aria-label="Test clips" tabindex="0">${all(p.clips, c => `<figure><video class="clip" muted loop playsinline controls preload="none" poster="${e(c.src)}" src="${e(c.video)}" aria-label="${e(c.alt)}"></video><figcaption>${e(c.caption)}</figcaption></figure>`)}</section>` : ""}
    ${p.tests ? `<section class="band ice"><div class="pad rv"><h2>${e(p.testsTitle)}</h2><table><thead><tr><th>Requirement</th><th>Target</th><th>Result</th><th>Status</th></tr></thead><tbody>${all(p.tests, r => `<tr>${all(r, c => `<td>${e(c)}</td>`)}</tr>`)}</tbody></table></div></section>` : ""}
    ${p.points ? `<section class="band blue"><h2 class="vh">Design Details</h2><div class="two pad rv">${all(p.points, x => `<div><h3>${e(x.title)}</h3><p>${e(x.text)}</p></div>`)}</div></section>` : ""}
    ${p.gallery ? `<section class="mist" style="padding-top:clamp(48px,6vw,96px)"><h2 class="pad rv">${e(p.galleryTitle)}</h2>${gal(p.galleryTitle, p.gallery, pic)}</section>` : ""}
    ${p.todo ? `<section class="band ice"><div class="pad">${todo(p.todo)}</div></section>` : ""}
    <section class="band ice"><a class="next pad" href="#${e(nx.id)}"><span class="meta">Next Project</span><h2>${e(nx.title)}</h2></a></section></article>`;
  });

  /* ---------- Experience, design, art, interests ---------- */
  const E = S.education, kv = l => all(l, ([k, v]) => `<div><dt>${e(k)}</dt><dd>${e(v)}</dd></div>`);
  $("face").innerHTML = S.photo ? `<img class="face" src="${e(S.photo.src)}" alt="${e(S.photo.alt)}">` : todo(S.photoTodo);
  $("edu").innerHTML = `<div class="job"><div><h3>${e(E.school)}</h3><p class="meta">${e(E.place)}. ${e(E.when)}.</p></div><div><p>${e(E.degree)}</p><p>GPA: ${e(E.gpa)}</p></div></div>`;
  $("jobs").innerHTML = all(S.experience, j => `<div class="job rv"><div><h3>${e(j.title)}</h3><p class="meta">${e(j.org)}</p><p class="meta">${e(j.when)}</p></div><ul>${all(j.points, x => `<li>${e(x)}</li>`)}</ul></div>`);
  $("skills").innerHTML = kv(S.skills);
  // Pictures side by side: each gets a width that matches its shape, so they share one height without cropping.
  const row = l => `<div class="row3">${all(l, i => zoom(i).replace("<button", `<button class="${i.big ? "bigp" : ""}"`))}</div>`;
  const scene = i => `<div class="scene">${zoom(i)}<div class="txt"><h3>${e(i.scene)}</h3><p class="status">${e(i.scheme)}</p><p>${e(i.text)}</p>${i.poem ? `<p class="poem">${all(i.poem, x => `<span>${e(x)}</span>`)}</p>` : ""}</div></div>`;
  const jump = d => `<a href="#${e(d.id)}">${e(d.link)}</a>`, main = S.design.filter(d => !d.last), end = S.design.filter(d => d.last);
  $("jump").innerHTML = all(main, jump) + ((S.animation || []).length ? `<a href="#animation">Animation and Video</a>` : "") + all(end, jump);
  const set = d => `<section class="set ${e(d.tone || "mist")}" id="${e(d.id)}"><div class="pad rv"><h2>${e(d.title)}</h2>${d.meta ? `<p class="meta">${e(d.meta)}</p>` : ""}<p>${e(d.text)}</p></div>${all(d.rows, row)}${d.objects ? `<div class="objs pad">${all(d.objects, zoom)}</div>` : ""}${d.gallery ? gal(d.title, d.gallery, i => i.row ? row(i.row) : i.scene ? scene(i) : pic(i)) : ""}</section>`;
  $("setsEnd").innerHTML = all(end, set);
  $("sets").innerHTML = all(main, set)
    + (S.preview && S.designTodo ? `<section class="band ice"><div class="pad">${todo(S.designTodo)}</div></section>` : "");
  const vids = S.animation || [];
  $("animation").hidden = !vids.length && !S.preview;
  $("vids").innerHTML = all(vids, v => {
    const im = v.poster ? `<img src="${e(v.poster)}" alt="${e(v.title)}">` : "";
    const m = v.video ? `<video controls playsinline preload="none" aria-label="${e(v.title)}" src="${e(v.video)}"${v.poster ? ` poster="${e(v.poster)}"` : ""}>${v.captions ? `<track kind="captions" srclang="en" label="English" src="${e(v.captions)}">` : ""}</video>` : v.link ? `<a href="${e(v.link)}" target="_blank" rel="noopener">${im}Watch ${e(v.title)}</a>` : im;
    return `<figure>${m}<figcaption><h3>${e(v.title)}</h3><p>${e(v.text)}</p></figcaption></figure>`;
  }) + todo(S.animationTodo);
  $("realism").innerHTML = gal("Realism studies", S.realism.map(r => ({ ...r, caption: `${r.title}, drawing and reference photo` })), r => `<div class="pairpic">${zoom({ src: r.drawing, alt: r.title + ", drawing" })}${zoom({ src: r.photo, alt: r.title + ", reference photo" })}</div>`);
  // Each drawing and photo gets a width that matches its shape, so the pair fills the screen at one height with almost no cropping.
  document.querySelectorAll(".pairpic img,.row3 img").forEach(i => { const fit = () => { if (i.naturalWidth) i.parentElement.style.flexGrow = i.naturalWidth / i.naturalHeight; }; i.complete ? fit() : i.addEventListener("load", fit); });
  // Art wall: each picture goes to the shortest column, so the columns end up about even.
  const hang = async () => {
    const pics = await Promise.all((S.art || []).map(a => new Promise(done => { const i = new Image(); i.onload = i.onerror = () => done([a, i.naturalHeight / i.naturalWidth || 1]); i.src = a.src; })));
    const cols = Array.from({ length: innerWidth > 860 ? 4 : 2 }, () => ({ h: 0, l: [] }));
    pics.sort((a, b) => b[1] - a[1]).forEach(([a, h]) => { const c = cols.reduce((x, y) => y.h < x.h ? y : x); c.h += h; c.l.push(a); });
    $("wall").innerHTML = all(cols, c => `<div>${all(c.l, a => a.caption ? `<figure>${zoom(a)}<figcaption>${e(a.caption)}</figcaption></figure>` : zoom(a))}</div>`);
  };
  $("hobs").innerHTML = all(S.hobbies.filter(h => h.image), h => `<section class="over drift${h.narrow ? " narrow" : ""}"><img src="${e(h.image.src)}" alt="${e(h.image.alt)}"${h.image.focus ? ` style="object-position:${e(h.image.focus)}"` : ""}><div class="say pad"><h2>${e(h.title)}</h2><p>${e(h.text)}</p>${todo(h.todo)}</div></section>`)
    + `<section class="band blue"><div class="two pad">${all(S.hobbies.filter(h => !h.image), h => `<div><h3>${e(h.title)}</h3><p>${e(h.text)}</p>${h.link ? `<p><a href="${e(h.link)}">View project</a></p>` : ""}${h.todo && S.preview ? `<div style="margin-top:16px">${todo(h.todo)}</div>` : ""}</div>`)}</div></section>`;
  $("links").innerHTML = `<a href="mailto:${e(S.email)}">${e(S.email)}</a><a href="${e(S.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>${S.resume ? `<a href="${e(S.resume)}" target="_blank" rel="noopener">Resume (PDF)</a>` : ""}`;
  if (S.resume) document.querySelectorAll("[data-resume]").forEach(a => { a.href = S.resume; a.hidden = false; });

  // They follow the scroll bar directly, so they also run when a computer has animation effects turned off.
  /* ---------- Exploded models. The parts are cut from Russell's own CAD views. t: 0 apart, 1 together ---------- */
  const part = n => { const i = new Image(); i.src = `img/${n}.webp`; return i; };
  const MODELS = {
    attachment: {
      size: [576, 625], far: [283, 300, 590], near: [288, 452, 330],
      draw(D, t) {
        const p = ease(t, 0, .4), f = ease(t, .22, .68), m = ease(t, .5, 1), y = 300 * m;
        D("att-base", 0, 0); D("att-plate", 2 * p, 94 * p); D("att-female-back", 5 * f, 190 * f);
        // The whole male adapter, fading to the version whose prongs sit hidden inside the lock.
        D("att-male", 6 * m, y); D("att-male-whole", 6 * m, y, 1 - ease(m, .8, 1)); D("att-female-front", 5 * f, 190 * f);
      },
      parts: ["att-base", "att-plate", "att-female-back", "att-male-whole", "att-male", "att-female-front"],
      labels: [["Male adapter", 384, 72], ["Female adapter", 420, 296], ["Spring plate", 407, 400], ["Cantilever springs", 425, 512]]
    },
    weapon: {
      size: [693, 716], far: [342, 368, 660], near: [425, 385, 640],
      draw(D, t) { const q = ease(t, 0, 1); D("wpn-back", 167 * q, 47 * q); D("wpn-mid", 83 * q, 23 * q); D("wpn-front", 0, 0); },
      parts: ["wpn-back", "wpn-mid", "wpn-front"], labels: [], then: "robot-assembly"
    }
  };
  // The phone case attachment is a real 3D model where the browser allows it. If not, the cut-out pictures above are used.
  let solid = null; try { solid = window.viewer3d?.() || null; } catch (err) { console.warn("3D model not available", err); }
  const STEPS = ["Align", "Push", "Twist", "Release"];
  const drawSolid = (cv, c, scroll, w, h, r) => {
    if (solid.lost()) solid = window.viewer3d() || solid;   // the browser can drop 3D after a long sleep
    const wide = w > 860, S = solid.pose.attachment(clamp((scroll - .03) / .9)), z = solid.size(S), room = wide ? h * .84 : h * .54, span = wide ? w * .46 : w * .9;
    const k = Math.min(room / z.high, span / (336 + (1 - S.near) * (wide ? 150 : 110)), (wide ? 1.9 : 1.2) * h / 900 + .3);
    const cx = wide ? w * (.67 + .05 * S.near) : w * (.38 + .12 * S.near), cy = wide ? h * .475 : h * .655;
    // Draw only the part of the panel that holds the model.
    const bw = Math.min(w, 380 * k), x0 = clamp(cx - bw / 2, 0, w - bw), V = { cx: (cx - x0) * r, cy: cy * r, k: k * r, x: 0, y: z.mid };
    const pic = solid.draw(S, Math.round(bw * r), Math.round(h * r), V, r);
    c.drawImage(pic, x0, 0, bw, h);
    const show = 1 - ease(scroll, .05, .14); c.fillStyle = c.strokeStyle = "#17133a"; c.textBaseline = "middle"; c.textAlign = "left";
    if (show > 0) {
      c.globalAlpha = show; c.lineWidth = 1.2; c.font = `600 ${wide ? 16 : 13}px "Instrument Sans",sans-serif`;
      for (const [s, x, y] of [["Male adapter", 133, 262], ["Female adapter", 168, -34], ["Spring plate", 149, -162], ["Cantilever springs", 168, -306]]) {
        const [X, Y] = solid.spot(S, { cx, cy, k, x: 0, y: z.mid }, x, y), len = w > 1200 ? 34 : 8;
        c.beginPath(); c.moveTo(X + 7, Y); c.lineTo(X + 7 + len, Y); c.stroke(); c.fillText(s, X + 13 + len, Y);
      }
    }
    const steps = ease(scroll, .3, .38);
    if (steps > 0) {
      const f = wide ? 20 : 16, gap = f * 1.5, face = b => `${b ? 700 : 500} ${f}px "Instrument Sans",sans-serif`;
      c.font = face(1); const ws = STEPS.map(s => c.measureText(s).width); let x = cx - (ws.reduce((a, b) => a + b, 0) + gap * 3) / 2; const y = h - (wide ? 36 : 26);
      STEPS.forEach((s, i) => { const on = i === S.step; c.globalAlpha = steps * (on ? 1 : .55); c.font = face(on); c.fillText(s, x, y); if (on) c.fillRect(x, y + f * .75, ws[i], 3); x += ws[i] + gap; });
    }
    c.globalAlpha = 1;
  };
  // The material labels follow their plates.
  const drawWeapon = (c, t, w, h, r, cx, cy, room, span, show) => {
    const wide = w > 860, S = solid.pose.weapon(t), z = solid.box(S), f = wide ? 18 : 14, pad = f * 2.6, k = Math.min((room - pad * 2) / z.high, span * .96 / z.wide);
    const bw = Math.min(w, (z.wide + 24) * k), x0 = clamp(cx - bw / 2, 0, w - bw), a = c.globalAlpha;
    c.drawImage(solid.draw(S, Math.round(bw * r), Math.round(h * r), { cx: (cx - x0) * r, cy: cy * r, k: k * r, x: z.x, y: z.y }, r), x0, 0, bw, h);
    c.globalAlpha = a * show; c.fillStyle = c.strokeStyle = "#17133a"; c.lineWidth = 1.4; c.font = `600 ${f}px "Instrument Sans",sans-serif`; c.textAlign = "center"; c.textBaseline = "middle";
    for (const [s, part, p, up] of [["Water-Jet Cut Steel", "mid", [-92, 239, -33], 1], ["3-D Printed PLA Plastic", "front", [4, -190, 0], -1]]) {
      const [x, y] = solid.land(S, part, p), X = cx + (x - z.x) * k, Y = cy - (y - z.y) * k, end = up > 0 ? cy - z.high * k / 2 - f * .9 : cy + z.high * k / 2 + f * .9, half = c.measureText(s).width / 2;
      c.beginPath(); c.moveTo(X, Y); c.lineTo(X, end); c.stroke(); c.beginPath(); c.arc(X, Y, 4, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.stroke(); c.strokeStyle = "#17133a";
      c.fillText(s, clamp(X, half + 12, w - half - 12), end - up * f * .85);
    }
    c.textAlign = "left"; c.globalAlpha = 1;
  };
  const booms = [...document.querySelectorAll(".boom[data-model]")].map(box => {
    const M = MODELS[box.dataset.model], cv = box.querySelector("canvas"), c = cv.getContext("2d"), im = {}, last = { t: 0 }, real = !!solid;
    const names = [...(real ? [] : M.parts), ...(M.then ? [M.then] : [])];
    const draw = t => {
      last.t = t;
      const w = cv.clientWidth, h = cv.clientHeight, r = Math.min(2, devicePixelRatio || 1);
      if (!w || names.some(n => !im[n].complete || !im[n].naturalWidth)) return;
      if (cv.width !== Math.round(w * r) || cv.height !== Math.round(h * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); }
      c.setTransform(r, 0, 0, r, 0, 0); c.clearRect(0, 0, w, h); c.imageSmoothingQuality = "high";
      if (real && !M.then) return drawSolid(cv, c, t, w, h, r);
      const wide = w > 860, cy = wide ? h * .5 : h * .67, room = wide ? h * .93 : h * .6, span = wide ? w * .5 : w * .92;
      const join = clamp((t - .08) / (M.then ? .5 : .74)), zoomIn = ease(join, M.then ? .35 : .5, 1), mix = i => M.far[i] + (M.near[i] - M.far[i]) * zoomIn;
      const k = Math.min(room / mix(2), span / (M.then ? 480 : wide ? 300 + 130 * (1 - zoomIn) : 300)), cx = wide ? w * (M.labels.length ? .67 + .05 * zoomIn : .72) : w * (M.labels.length ? .37 + .13 * zoomIn : .5), ox = cx - mix(0) * k, oy = cy - mix(1) * k;
      const D = (n, x, y, a = 1) => { if (a <= 0) return; const g = c.globalAlpha; c.globalAlpha = g * a; c.drawImage(im[n], ox + x * k, oy + y * k, M.size[0] * k, M.size[1] * k); c.globalAlpha = g; };
      const swap = M.then ? ease(t, .66, .84) : 0;
      if (swap < 1) { c.globalAlpha = 1 - swap; real ? drawWeapon(c, join, w, h, r, cx, cy, room, span, ease(t, .02, .1)) : M.draw(D, join); }
      if (swap > 0) {
        const q = im[M.then], s = Math.min(room * 1.02 / q.naturalHeight, span * 1.06 / q.naturalWidth) * (.9 + .1 * ease(t, .66, .96));
        c.globalAlpha = swap; c.drawImage(q, cx - q.naturalWidth * s / 2, cy - q.naturalHeight * s / 2, q.naturalWidth * s, q.naturalHeight * s);
      }
      const show = 1 - ease(join, .02, .2);
      if (show > 0 && M.labels.length) {
        c.globalAlpha = show; c.fillStyle = c.strokeStyle = "#17133a"; c.lineWidth = 1.2; c.font = `600 ${wide ? 16 : 13}px "Instrument Sans",sans-serif`; c.textBaseline = "middle";
        for (const [s, x, y] of M.labels) {
          const X = ox + x * k + 6, Y = oy + y * k, len = w > 1200 ? 34 : 8, tw = c.measureText(s).width, end = Math.min(X + len, w - tw - 14);
          c.beginPath(); c.moveTo(X, Y); c.lineTo(end, Y); c.stroke(); c.fillText(s, end + 6, Y);
        }
      }
      c.globalAlpha = 1;
    };
    names.forEach(n => { im[n] = part(n); im[n].onload = () => draw(last.t); });
    return { box, draw, last };
  });

  /* ---------- Wave and zoom: cutouts from one video, played once each time the section comes into view ---------- */
  document.querySelectorAll(".boom.me").forEach(box => {
    const cv = box.querySelector("canvas"), c = cv.getContext("2d"), say = box.querySelector(".say");
    // One picture per video frame (30 a second), 440 x 627 units with the top of the head at (325, 47). From CLOSE on they start at x = 60.
    const W = 440, H = 627, X = 325, Y = 47, FIRST = 47, CLOSE = 126, LAST = 159, COUNT = LAST - FIRST + 1, HOLD = .4, END = HOLD + (LAST - FIRST) / 30, AHEAD = 14;
    const files = [], shots = new Map(), busy = new Set();
    let near, s = 0, held = false, seen = false, playing = false, last = 0, raf = 0, pose = null;
    const get = name => { const i = new Image(); i.src = `img/wave/${name}.webp`; return i; };
    const load = () => {
      if (files.length) return;
      for (let n = 0; n < COUNT; n++) files[n] = get("f" + String(FIRST + n).padStart(3, "0"));
      near = get("close"); near.decode().catch(() => {}); ahead(); go();
    };
    const at = () => Math.min(COUNT - 1, Math.floor(Math.max(0, s - HOLD) * 30 + 1e-6));
    // Frames are unpacked a little ahead of time and let go once shown, so playback never waits for a picture and memory stays small.
    const ahead = () => {
      const n = at(), to = Math.min(COUNT, n + AHEAD);
      for (const [k, b] of shots) if (k < n - 3 || k >= to) { b.close?.(); shots.delete(k); }
      for (let k = n; k < to && busy.size < 4; k++) if (!shots.has(k) && !busy.has(k)) {
        busy.add(k); const i = files[k];
        i.decode().then(() => window.createImageBitmap ? createImageBitmap(i) : i).catch(() => null)
          .then(b => { busy.delete(k); if (b) shots.set(k, b); else files[k] = get("f" + String(FIRST + k).padStart(3, "0")); if (!raf) draw(); if (b) ahead(); });
      }
    };
    // The newest unpacked frame, at most three behind.
    const shot = () => { for (let n = at(), k = n; k >= n - 3; k--) if (shots.has(k)) return k; return -1; };
    const draw = () => {
      const w = cv.clientWidth, h = cv.clientHeight, r = Math.min(2, devicePixelRatio || 1); if (!w) return;
      if (cv.width !== Math.round(w * r) || cv.height !== Math.round(h * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); }
      const f = shot(), settled = s >= END && near?.complete && near.naturalWidth; if (f < 0 && !settled) return;
      c.setTransform(r, 0, 0, r, 0, 0); c.clearRect(0, 0, w, h); c.imageSmoothingQuality = "high";
      // On wide screens the figure stands left of the words, so the waving hand never crosses them.
      const wide = w > 860, top = wide ? h * .1 : say.lastElementChild.offsetTop + say.lastElementChild.offsetHeight + 24, room = h - top;
      const small = room / (H - Y - 2), big = Math.max(small, w * .3 / 300, Math.min(room / 178, w / (wide ? 365 : 150), 4.4)), zoomed = ease(s, 2.05, 3.6), k = small * Math.pow(big / small, zoomed);
      const cx = wide ? w * .3 : w * (.6 - .1 * zoomed), mix = settled ? clamp((s - END) / .4) : 0;
      if (f >= 0 && mix < 1) { const x = FIRST + f < CLOSE ? 0 : 60; c.globalAlpha = 1 - mix; c.drawImage(shots.get(f), cx - (X - x) * k, top - Y * k, (W - x) * k, H * k); }
      if (mix > 0) { c.globalAlpha = mix; c.globalCompositeOperation = "lighter"; c.drawImage(sway(w, h, r, k, cx, top), 0, 0, w, h); c.globalCompositeOperation = "source-over"; }
      c.globalAlpha = 1;
    };
    // The settled close-up is one picture that sways and breathes very slightly: the head leans from the collar, the whole figure rises a touch.
    const sway = (w, h, r, k, cx, top) => {
      const q = Math.min(r * 1.5, 4000 / Math.max(w, h)), id = [w, h, q, k, cx, top].join();
      if (!pose || pose.id !== id) {
        const mk = () => { const e = document.createElement("canvas"); e.width = Math.round(w * q); e.height = Math.round(h * q); return e; };
        pose = { id, still: mk(), bent: mk(), out: mk() };
        const g = pose.still.getContext("2d"); g.scale(q, q); g.imageSmoothingQuality = "high"; g.drawImage(near, cx - X * k, top - Y * k, W * k, H * k);
      }
      const { still: a, bent: b, out: o } = pose, g = b.getContext("2d"), t = s - END, on = ease(t, .3, 3), pi2 = 2 * Math.PI;
      const lean = on * k * q * (1.1 * Math.sin(t * pi2 / 7.3) + .5 * Math.sin(t * pi2 / 11.9)), rise = 1 + on * .0022 * (1 - Math.cos(t * pi2 / 4.6));
      const y0 = Math.max(0, Math.round(top * q)), y1 = Math.min(a.height, Math.round((top + 150 * k) * q)), row = 2;
      g.clearRect(0, 0, b.width, b.height);
      const put = (y, n, dx) => { if (n > 0) g.drawImage(a, 0, y, a.width, n, dx, y, a.width, n); };
      put(0, y0, lean); for (let y = y0; y < y1; y += row) { const u = (y1 - y) / (y1 - y0); put(y, Math.min(row, y1 - y), lean * u * u * (3 - 2 * u)); } put(y1, a.height - y1, 0);
      const z = o.getContext("2d"); z.setTransform(1, 0, 0, 1, 0, 0); z.clearRect(0, 0, o.width, o.height); z.setTransform(rise, 0, 0, rise, cx * q * (1 - rise), o.height * (1 - rise)); z.drawImage(b, 0, 0);
      return o;
    };
    const step = now => {
      raf = 0; if (!seen || held || still && s >= END + .4) return; // visitors who ask for less motion get the wave once, without the endless movement
      const d = clamp((now - last) / 100) / 10; last = now;
      // On a slow connection playback waits for the next frame instead of jumping.
      if (s >= END ? near.complete : shot() >= 0) s = s < END ? Math.min(END, s + d) : s + d;
      if (s < END + .4) ahead(); draw(); raf = requestAnimationFrame(step);
    };
    const go = () => { if (seen && playing && files.length && !raf) { last = performance.now(); raf = requestAnimationFrame(step); } else if (!raf) draw(); };
    const hush = box.querySelector(".hush");
    if (still) hush.remove();
    else hush.addEventListener("click", () => { held = !held; hush.setAttribute("aria-pressed", held); go(); });
    addEventListener("resize", draw);
    if (!("IntersectionObserver" in window)) { s = END + 1; return load(); }
    new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) load(); }, { rootMargin: "150% 0px" }).observe(box);
    new IntersectionObserver(es => {
      const x = es[es.length - 1]; seen = x.isIntersecting;
      if (!seen) { playing = false; s = 0; pose = null; if (files.length) ahead(); } else if (x.intersectionRatio >= .55) playing = true;
      go();
    }, { threshold: [0, .55] }).observe(box);
  });

  /* ---------- Twist-lock diagram ---------- */
  const NS = "http://www.w3.org/2000/svg";
  const cross = (r, R, half, turn, cx, cy) => {
    const pt = (q, a) => `${(cx + q * Math.cos(a)).toFixed(1)} ${(cy + q * Math.sin(a)).toFixed(1)}`; let d = "";
    for (let k = 0; k < 4; k++) { const a = turn + k * Math.PI / 2, n = a + Math.PI / 2; d += `${k ? "L" : "M"}${pt(r, a - half)}L${pt(R, a - half)}A${R} ${R} 0 0 1 ${pt(R, a + half)}L${pt(r, a + half)}A${r} ${r} 0 0 1 ${pt(r, n - half)}`; }
    return d + "Z";
  };
  document.querySelectorAll(".mech").forEach(box => {
    const svg = box.querySelector("svg"), steps = [...box.querySelectorAll("li")], el = {}, X = 170, CX = 480, CY = 200;
    const add = (id, tag, at) => { const x = document.createElementNS(NS, tag); for (const k in at) x.setAttribute(k, at[k]); svg.append(x); return el[id] = x; };
    for (const s of ["spL", "spR"]) add(s, "path", { fill: "none", stroke: "#7fd3e8", "stroke-width": 7, "stroke-linecap": "round" });
    add("plate", "rect", { x: X - 112, width: 224, height: 7, fill: "#e6eefa" }); add("male", "path", { fill: "#7a6cf0" });
    add("cup", "path", { fill: "#829ccb", d: `M${X - 140} 196H${X - 62}V214H${X - 66}V206H${X - 104}V214H${X - 120}V324H${X + 120}V214H${X + 104}V206H${X + 66}V214H${X + 62}V196H${X + 140}V344H${X - 140}Z` });
    add("hub", "rect", { x: X - 26, y: 306, width: 52, height: 18, fill: "#829ccb" });
    add("t1", "text", { x: X, y: 384, "text-anchor": "middle" }).textContent = "Section view";
    add("floor", "circle", { cx: CX, cy: CY, r: 132, fill: "#e6eefa" }); add("m2", "path", { fill: "#7a6cf0" });
    add("ring", "path", { fill: "#829ccb", "fill-rule": "evenodd", d: `M${CX - 144} ${CY}a144 144 0 1 0 288 0a144 144 0 1 0 -288 0Z${cross(66, 106, .3, 0, CX, CY)}` });
    add("dash", "path", { fill: "none", stroke: "#120e38", "stroke-width": 2, "stroke-dasharray": "6 5" });
    add("t2", "text", { x: CX, y: 384, "text-anchor": "middle" }).textContent = "Top view";
    const draw = t => {   // t: 0 align, 1 push, 2 twist, 3 release
      const press = clamp(t), turn = clamp(t - 1), up = clamp(t - 2), y = 96 + 144 * press - 34 * up, plate = Math.max(214, y + 18), w = 50 + 48 * ease(turn, .45, .95), s = y - 62;
      el.male.setAttribute("d", `M${X - 88} ${s - 14}H${X + 88}V${s}H${X + 30}V${y}H${X + w}V${y + 18}H${X - w}V${y}H${X - 30}V${s}H${X - 88}Z`);
      el.plate.setAttribute("y", plate);
      for (const [k, d] of [["spL", -1], ["spR", 1]]) el[k].setAttribute("d", `M${X + 20 * d} 314Q${X + 62 * d} 314 ${X + 96 * d} ${plate + 11}`);
      const c = cross(52, 98, .24, turn * Math.PI / 4, CX, CY); el.m2.setAttribute("d", c); el.dash.setAttribute("d", c); el.dash.setAttribute("opacity", turn);
    };
    let at = 0, now = 0, raf = 0, timer = 0, auto = !still;
    const go = k => {
      at = k; steps.forEach((x, i) => { x.classList.toggle("on", i === k); x.firstChild.setAttribute("aria-pressed", i === k); });
      const from = now, t0 = performance.now(); cancelAnimationFrame(raf);
      if (still) return draw(now = k);
      const run = n => { const q = ease((n - t0) / 900, 0, 1); draw(now = from + (k - from) * q); if (q < 1) raf = requestAnimationFrame(run); }; raf = requestAnimationFrame(run);
    };
    steps.forEach((x, i) => x.firstChild.addEventListener("click", () => { auto = false; clearInterval(timer); go(i); }));
    draw(0); go(0);
    if (auto && "IntersectionObserver" in window) new IntersectionObserver(es => { clearInterval(timer); if (es.at(-1).isIntersecting && auto) timer = setInterval(() => go((at + 1) % 4), 2600); }, { threshold: .35 }).observe(box);
  });

  /* ---------- Scroll motion ---------- */
  const drifts = [...document.querySelectorAll(".drift")], hero = document.querySelector(".hero");
  let due = false;
  const tick = () => {
    due = false; const h = innerHeight, y = scrollY;
    root.style.setProperty("--done", clamp(y / Math.max(1, root.scrollHeight - h)));
    for (const b of booms) { const r = b.box.getBoundingClientRect(); if (r.height && r.top < h && r.bottom > 0) b.draw(clamp((h * .125 - r.top) / (r.height - h))); }
    if (still) return;
    if (y < h * 1.5) hero.style.setProperty("--y", y);
    for (const d of drifts) { const r = d.getBoundingClientRect(); if (r.height && r.top < h && r.bottom > 0) d.style.setProperty("--p", clamp((h - r.top) / (h + r.height))); }
  };
  const ask = () => { if (!due) { due = true; requestAnimationFrame(tick); } };
  addEventListener("scroll", ask, { passive: true, capture: true }); addEventListener("resize", ask);
  const io = !still && "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(x => {
    if (!x.isIntersecting && x.boundingClientRect.top > 0) return;
    x.target.classList.add("come"); x.target.classList.remove("wait"); io.unobserve(x.target);
  }), { rootMargin: "0px 0px -8% 0px" }) : null;
  if (!still && "IntersectionObserver" in window) {
    const vo = new IntersectionObserver(es => es.forEach(x => x.isIntersecting ? x.target.play().catch(() => {}) : x.target.pause()), { threshold: .4 });
    document.querySelectorAll(".clip").forEach(v => vo.observe(v));
  }

  /* ---------- Pages: the name after # picks the page ---------- */
  const views = [...document.querySelectorAll("[data-view]")], seen = new Set();
  document.addEventListener("play", ev => document.querySelectorAll("#vids video").forEach(x => x !== ev.target && x.pause()), true);
  const show = () => {
    const id = location.hash.slice(1), v = views.find(x => x.dataset.view === id) || $(id)?.closest("[data-view]") || (id === "contact" ? views.find(x => !x.hidden) : null) || $("home");
    views.forEach(x => x.hidden = x !== v); if (v.dataset.view !== "design") document.querySelectorAll("#vids video").forEach(x => x.pause());
    const name = v.dataset.view, proj = S.engineering.some(p => p.id === name);
    document.querySelectorAll("nav a").forEach(a => { const on = a.hash === "#" + name || (proj && a.hash === "#engineering"); a.classList.toggle("on", on); if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    const to = id === name || !id ? null : $(id);
    if (to) to.scrollIntoView({ behavior: "instant" }); else scrollTo({ top: 0, behavior: "instant" });
    if (!seen.has(name)) {
      seen.add(name); if (name === "art") hang(); v.querySelectorAll(".gal").forEach(wire);
      if (io) v.querySelectorAll(".rv").forEach(x => { if (x.getBoundingClientRect().top > innerHeight) { x.classList.add("wait"); io.observe(x); } });
    }
    ask(); return [v, to];
  };
  // Screen readers and keyboards follow along to the new page, and the browser tab names it.
  const title = document.title, named = v => { const h = v.querySelector("h1"); document.title = v.dataset.view === "home" || !h ? title : `${h.textContent} | Russell Kasdon`; return h; };
  addEventListener("hashchange", () => { const [v, to] = show(), h = named(v), t = to || h; if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); } });
  named(show()[0]);
  $("skip").addEventListener("click", () => { const h = views.find(x => !x.hidden).querySelector("h1"); h.tabIndex = -1; h.focus(); });
  document.fonts?.ready.then(ask);

  // Summary video
  const film = $("film"), V = film.querySelector("video");
  if (S.summary) {
    const b = $("playSum"); b.hidden = false; b.innerHTML = `<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M5 3v14l12-7z"/></svg>${e(S.summary.label)}`;
    V.poster = S.summary.poster; V.src = S.summary.video; film.querySelector("span").textContent = S.summary.note;
    b.addEventListener("click", () => { film.showModal(); V.currentTime = 0; V.play().catch(() => {}); });
    film.addEventListener("close", () => V.pause());
    film.addEventListener("click", ev => { if (ev.target === film) film.close(); });
  }

  const box = $("box");
  document.addEventListener("click", ev => {
    const b = ev.target.closest("[data-zoom]");
    if (b) { const i = b.querySelector("img"); $("boxImg").src = i.src; $("boxImg").alt = i.alt; $("boxCap").textContent = b.dataset.cap; box.showModal(); }
    else if (ev.target === box) box.close();
  });
}
