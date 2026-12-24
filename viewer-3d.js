/* Small 3D viewer for the phone case attachment and the robot weapon. Their parts are in attachment-model.js and weapon-model.js.
   viewer3d() returns { pose, size, draw, spot }, or null if the browser has no 3D, in which case app.js uses pictures instead.
   pose.attachment(t) and pose.weapon(t) hold the timing of each motion: t runs from 0 (apart) to 1 (together). */
window.viewer3d = () => {
  const DATA = window.MODELS3D;
  if (!DATA?.attachment || !DATA?.weapon) return null;
  const canvas = document.createElement("canvas"), gl = canvas.getContext("webgl", { antialias: true, alpha: true });
  if (!gl) return null;
  const make = (vs, fs) => {
    const p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); gl.attachShader(p, x); }
    gl.linkProgram(p); return p;
  };
  // move: x = turn, y = height, z = how far the springs are pressed, w = shift along the part's own axis. cam: tilt, roll. frame: scale x, scale y, centre x, centre y.
  const common = `precision highp float; uniform vec4 move, cam, frame;
    vec3 turn(vec3 p) { float c = cos(move.x), s = sin(move.x); return vec3(p.x*c - p.z*s, p.y, p.x*s + p.z*c); }
    vec3 place(vec3 p) { p.z += move.w; if (move.z > 0.) p.y -= move.z * smoothstep(37., 135., length(p.xz)); p = turn(p); p.y += move.y; return p; }
    vec3 look(vec3 p) { float y = p.y*cam.y - p.z*cam.x, z = p.y*cam.x + p.z*cam.y; return vec3(p.x*cam.w - y*cam.z, p.x*cam.z + y*cam.w, z); }
    vec4 shot(vec3 q) { return vec4((q.x - frame.z)*frame.x, (q.y - frame.w)*frame.y, -q.z/900., 1.); }`;
  const face = make(common + `attribute vec3 p, n; varying vec3 N; void main() { N = turn(n); gl_Position = shot(look(place(p/100.))); }`,
    `precision highp float; varying vec3 N; uniform vec4 color; uniform vec3 sun; void main() { float d = max(0., dot(normalize(N), sun)); float s = min(1., .45 + .72*d); gl_FragColor = vec4(color.rgb*s*color.a, color.a); }`);
  // Each edge is a thin quad. It shows if it is a real corner, or the outline of a round surface seen from here.
  const line = make(common + `attribute vec3 a, b, m, n; attribute vec2 k; uniform vec3 px;
    void main() { vec3 A = look(place(a/100.)), B = look(place(b/100.)); vec4 P = shot(A), Q = shot(B); vec2 d = (Q.xy - P.xy)*px.xy; d /= max(length(d), .0001);
      float u = look(turn(m)).z, v = look(turn(n)).z; bool on = dot(m, n) < 9000. ? (u > 0. || v > 0.) : u*v <= 0.;
      vec4 R = k.x < .5 ? P : Q; R.xy += (vec2(-d.y, d.x)*k.y + d*(k.x - .5))*px.z/px.xy; R.z -= .0022; gl_Position = on ? R : vec4(2., 2., 2., 1.); }`,
    `precision mediump float; uniform vec4 color; void main() { gl_FragColor = vec4(color.rgb*color.a, color.a); }`);
  const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer, buf = (d, t = gl.ARRAY_BUFFER) => { const b = gl.createBuffer(); gl.bindBuffer(t, b); gl.bufferData(t, d, gl.STATIC_DRAW); return b; };
  const parts = {};
  for (const [name, g] of Object.values(DATA).flatMap(Object.entries)) {
    const e = new Int16Array(bytes(g.e)), n = e.length / 12, q = new Int16Array(n * 6 * 14);
    for (let i = 0, o = 0; i < n; i++) for (const [s, w] of [[0, -1], [1, -1], [1, 1], [0, -1], [1, 1], [0, 1]]) { for (let j = 0; j < 12; j++) q[o++] = e[i * 12 + j]; q[o++] = s; q[o++] = w; }
    const ix = new Uint16Array(bytes(g.i));
    const v = new Int16Array(bytes(g.v)), some = []; for (let i = 0; i < v.length; i += 6 * 5) some.push([v[i] / 100, v[i + 1] / 100, v[i + 2] / 100]);
    parts[name] = { some, v: buf(v), i: buf(ix, gl.ELEMENT_ARRAY_BUFFER), count: ix.length, e: buf(q), lines: n * 6 };
  }
  const at = (p, n, size, stride, off) => { const l = gl.getAttribLocation(p, n); if (l < 0) return; gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.SHORT, false, stride, off); };
  const set = (p, n, ...v) => gl[`uniform${v.length}f`](gl.getUniformLocation(p, n), ...v);
  const ease = (t, a, b) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t, deg = Math.PI / 180;
  const SEAT = 128.1;   // height of the male adapter when it rests on the spring plate, level with the female adapter
  const pose = {};
  pose.attachment = t => {
    const join = ease(t, .06, .3), near = ease(t, .24, .46), drop = ease(t, .26, .44), slide = ease(t, .46, .55), push = ease(t, .57, .65), twist = ease(t, .67, .79), up = ease(t, .82, .87);
    const press = 14 * (push - up);
    return {
      order: ["base", "springs", "plate", "male"], clear: "female", sun: [-.39, .62, .68],
      male: { y: mix(mix(268.6, SEAT + 40, drop), SEAT, slide) - press, turn: (-41.1 * ease(t, .28, .43) + 45 * twist) * deg },
      female: { y: 0, turn: 0 }, plate: { y: mix(-160, -22, join) - press, turn: 0 }, base: { y: mix(-275.5, -35, ease(t, .1, .34)), turn: 0 },
      springs: { y: mix(-275.5, -35, ease(t, .1, .34)), turn: 0, press: Math.max(0, press) },
      glass: ease(t, .44, .53) * (1 - ease(t, .91, .97)), tilt: mix(16.9, 29, near) * deg, roll: mix(1.1, 0, near) * deg, near,
      step: t < .4 ? -1 : t < .56 ? 0 : t < .66 ? 1 : t < .81 ? 2 : 3
    };
  };
  // The view moves from Russell's exploded CAD view to the assembled one while the plates close up.
  pose.weapon = t => {
    const a = 1 - ease(t, .1, .72), b = 1 - ease(t, .28, .9), v = ease(t, .1, 1), turn = -mix(58.9, 50.2, v) * deg;
    return { order: ["back", "mid", "front"], sun: [.62, .55, .3], tilt: mix(29, 5, v) * deg, roll: 0, glass: 0,
      back: { y: 0, turn, z: -74 * a - 74 * b }, mid: { y: 0, turn, z: -74 * b }, front: { y: 0, turn, z: 0 } };
  };
  const COLOR = { back: [0, 0, .9], mid: [.6, .6, .6], front: [0, 0, .9], male: [0, 0, 1], female: [0, 1, 0], plate: [1, 0, 0], base: [1, 1, 0], springs: [1, 1, 0] };
  // view: { cx, cy, k } in pixels: where the middle of the model goes, and its scale
  const draw = (S, W, H, view, dpr) => {
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
    const sx = 2 * view.k / W, sy = 2 * view.k / H, use = (p, name, alpha) => {
      gl.useProgram(p); const m = S[name]; set(p, "move", m.turn, m.y, m.press || 0, m.z || 0); set(p, "cam", Math.sin(S.tilt), Math.cos(S.tilt), Math.sin(S.roll), Math.cos(S.roll));
      set(p, "frame", sx, sy, (W / 2 - view.cx) / view.k + view.x, (view.cy - H / 2) / view.k + view.y);
      const c = p === face ? COLOR[name] : [.03, .03, .12]; set(p, "color", ...c, alpha); if (p === face) set(p, "sun", ...S.sun); else set(p, "px", W / 2, H / 2, .55 * dpr);
    };
    const solid = (name, a = 1) => { const g = parts[name]; use(face, name, a); gl.bindBuffer(gl.ARRAY_BUFFER, g.v); at(face, "p", 3, 12, 0); at(face, "n", 3, 12, 6); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, g.i); gl.drawElements(gl.TRIANGLES, g.count, gl.UNSIGNED_SHORT, 0); };
    const edges = (name, a = 1) => { const g = parts[name]; use(line, name, a); gl.bindBuffer(gl.ARRAY_BUFFER, g.e); ["a", "b", "m", "n"].forEach((n, i) => at(line, n, 3, 28, i * 6)); at(line, "k", 2, 28, 24); gl.drawArrays(gl.TRIANGLES, 0, g.lines); };
    gl.disable(gl.BLEND);
    for (const n of S.order) { solid(n); edges(n); }
    if (!S.clear) return canvas;
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const a = 1 - .78 * S.glass;
    if (a < 1) { gl.colorMask(false, false, false, false); solid(S.clear); gl.colorMask(true, true, true, true); }
    solid(S.clear, a); edges(S.clear, 1 - .35 * S.glass);
    gl.getError();
    return canvas;
  };
  // Where a point on a part lands, in model units on screen.
  const land = (S, name, [x, y, z]) => { const m = S[name], c = Math.cos(m.turn), s = Math.sin(m.turn); z += m.z || 0; return [x * c - z * s, (y + m.y) * Math.cos(S.tilt) - (x * s + z * c) * Math.sin(S.tilt)]; };
  const box = S => { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (const n of S.order) for (const p of parts[n].some) { const [x, y] = land(S, n, p); a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y); d = Math.max(d, y); } return { wide: b - a, high: d - c, x: (a + b) / 2, y: (c + d) / 2 }; };
  // How tall the attachment is on screen, and where a point on it lands.
  const size = S => { const c = Math.cos(S.tilt), s = Math.sin(S.tilt), top = S.male.y * c + 133 * s, low = (S.base.y - 47.7) * c - 168 * s; return { high: top - low, mid: (top + low) / 2 }; };
  const spot = (S, view, x, y) => { const v = y * Math.cos(S.tilt), c = Math.cos(S.roll), s = Math.sin(S.roll); return [view.cx + (x * c - v * s - view.x) * view.k, view.cy - (x * s + v * c - view.y) * view.k]; };
  return { draw, pose, size, spot, land, box, lost: () => gl.isContextLost() };
};
