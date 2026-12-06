/* Orthographic equipment studies. Geometry is expressed in local engineering coordinates (Y up). */
(() => {
  'use strict';
  const tau = Math.PI * 2;
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const add = (a, b) => a.map((v, i) => v + b[i]);
  const sub = (a, b) => a.map((v, i) => v - b[i]);
  const mul = (a, b) => a.map((v) => v * b);
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
  const norm = (a) => mul(a, 1 / (Math.hypot(...a) || 1));
  const mix = (a, b, t) => a.map((v, i) => v * (1 - t) + b[i] * t);
  const swatches = {
    blue: [36, 64, 82],
    silver: [164, 184, 187],
    light: [196, 209, 209],
    dark: [68, 88, 91],
    gunmetal: [91, 114, 118],
    zinc: [140, 157, 157],
    concrete: [179, 177, 163],
    granite: [134, 137, 130],
    gasket: [47, 59, 60],
    glass: [222, 225, 201],
    brass: [152, 131, 95],
  };
  const sun = norm([-0.38, 0.86, 0.46]);
  const shine = norm([-0.37, 0.58, 0.73]);
  function mesh() {
    const faces = [];
    function face(points, part, material, options = {}) {
      const normal = norm(cross(sub(points[1], points[0]), sub(points[2], points[0])));
      const center = mul(points.reduce(add, [0, 0, 0]), 1 / points.length);
      faces.push({ points, center, normal, part, material, ...options });
    }
    function ring(origin, axis, radius, count, phase = 0) {
      const alignedY = Math.abs(axis[1]) > 0.9;
      const u = norm(cross(axis, alignedY ? [0, 0, 1] : [0, 1, 0]));
      const v = cross(axis, u);
      return Array.from({ length: count }, (_, i) => {
        const a = phase + (tau * i) / count;
        return add(origin, add(mul(u, radius * Math.cos(a)), mul(v, radius * Math.sin(a))));
      });
    }
    function bridge(a, b, part, mat, opts = {}) {
      for (let i = 0; i < a.length; i++) {
        const j = (i + 1) % a.length;
        face([a[i], a[j], b[j], b[i]], part, mat, opts);
      }
    }
    function tube(start, end, r1, r2, part, mat, count = 24, edge = false, phase = 0) {
      const axis = norm(sub(end, start));
      const a = ring(start, axis, r1, count, phase);
      const b = ring(end, axis, r2, count, phase);
      bridge(a, b, part, mat, { rim: edge });
      face([...a].reverse(), part, mat, { rim: true });
      face(b, part, mat, { rim: true });
    }
    function block(x, y, z, w, h, d, part, mat, tilt = 0, texture = null) {
      const p = (a, b, c) => [x + a, y + b - c * Math.sin(tilt), z + c * Math.cos(tilt)];
      const bottom = [
        p(-w / 2, -h / 2, -d / 2),
        p(-w / 2, -h / 2, d / 2),
        p(w / 2, -h / 2, d / 2),
        p(w / 2, -h / 2, -d / 2),
      ];
      const top = [
        p(-w / 2, h / 2, -d / 2),
        p(-w / 2, h / 2, d / 2),
        p(w / 2, h / 2, d / 2),
        p(w / 2, h / 2, -d / 2),
      ];
      face(top, part, mat, { rim: true, texture });
      face([...bottom].reverse(), part, mat, { rim: true });
      for (let i = 0; i < 4; i++) {
        let j = (i + 1) % 4;
        face([bottom[i], bottom[j], top[j], top[i]], part, mat, { rim: true });
      }
    }
    return { faces, face, tube, block, bridge };
  }
  function solarModel() {
    const m = mesh(),
      pitch = 0.26;
    for (const x of [-1.36, 1.36]) {
      for (const z of [-0.85, 0.85]) {
        m.block(x, 0.14, z, 0.76, 0.28, 0.52, 2, 'concrete', 0, 'aggregate');
        m.block(x, 0.3, z, 0.4, 0.065, 0.35, 1, 'zinc');
        const postHeight = 0.57 - z * Math.tan(pitch);
        m.block(x, 0.33 + postHeight / 2, z, 0.12, postHeight, 0.12, 1, 'silver');
        m.tube([x - 0.14, 0.33, z], [x - 0.14, 0.386, z], 0.044, 0.044, 1, 'gunmetal', 6);
        m.tube([x + 0.14, 0.33, z], [x + 0.14, 0.386, z], 0.044, 0.044, 1, 'gunmetal', 6);
      }
    }
    for (const z of [-0.85, 0.85]) {
      const y = 0.98 - z * Math.tan(pitch);
      m.block(0, y - 0.054, z, 4.15, 0.05, 0.15, 1, 'silver', pitch);
      m.block(0, y, z, 4.15, 0.083, 0.055, 1, 'gunmetal', pitch);
      m.block(0, y + 0.054, z, 4.15, 0.032, 0.18, 1, 'light', pitch);
    }
    m.block(0, 1.135, 0, 4.22, 0.11, 2.76, 0, 'silver', pitch, 'pv');
    return m.faces;
  }
  function hydroModel() {
    const m = mesh();
    m.tube([0, 0, -0.22], [0, 0, 0.22], 1.04, 1.04, 1, 'gunmetal', 52);
    m.tube([0, 0, -0.29], [0, 0, 0.29], 0.76, 0.76, 1, 'silver', 48);
    m.tube([0, 0, 0.29], [0, 0, 0.39], 0.55, 0.46, 1, 'zinc', 40);
    for (let i = 0; i < 10; i++) {
      const a = (tau * i) / 10,
        x = 0.636 * Math.cos(a),
        y = 0.636 * Math.sin(a);
      m.tube([x, y, 0.29], [x, y, 0.313], 0.081, 0.081, 1, 'dark', 14);
      m.tube([x, y, 0.313], [x, y, 0.37], 0.064, 0.064, 1, 'light', 6);
    }
    m.tube([0, 0, -1.62], [0, 0, 1.08], 0.23, 0.23, 2, 'silver', 32);
    m.tube([0, 0, -0.81], [0, 0, -0.49], 0.33, 0.33, 2, 'zinc', 32);
    m.tube([0, 0, 0.92], [0, 0, 1.16], 0.21, 0.195, 2, 'light', 32);
    m.tube([0, 0, 1.16], [0, 0, 1.165], 0.09, 0.09, 2, 'dark', 18);
    m.block(0, 0.239, 0.65, 0.082, 0.04, 0.55, 2, 'gunmetal');
    // Each bucket has two concave cups separated by the raised central splitter.
    for (let i = 0; i < 17; i++) {
      const angle = (tau * i) / 17,
        radial = [Math.cos(angle), Math.sin(angle), 0],
        tangent = [-Math.sin(angle), Math.cos(angle), 0];
      const local = (r, t, z) => add(mul(radial, r), add(mul(tangent, t), [0, 0, z]));
      m.tube(local(0.89, -0.12, 0), local(1.28, -0.055, 0), 0.17, 0.18, 0, 'gunmetal', 8);
      for (const side of [-1, 1]) {
        const rings = [],
          ringsN = 4,
          slices = 22;
        const shell = (vertices, back = false) => {
          const N = cross(sub(vertices[1], vertices[0]), sub(vertices[2], vertices[0]));
          if (dot(N, tangent) < 0 !== back) vertices.reverse();
          m.face(vertices, 0, back ? 'zinc' : 'silver');
        };
        for (let j = 0; j <= ringsN; j++) {
          const curve = j / ringsN;
          const boundary = [];
          for (let s = 0; s < slices; s++) {
            const a = (tau * s) / slices,
              R = Math.cos(a) * curve,
              W = Math.sin(a) * curve;
            const r = 1.46 + 0.55 * R;
            const z = side * (0.265 + 0.26 * W * (1 - 0.24 * R));
            const t = -0.14 + 0.17 * R + 0.31 * curve * curve - 0.16 * W + 0.055 * Math.max(0, -W);
            boundary.push(local(r, t, z));
          }
          rings.push(boundary);
        }
        const center = rings[0][0];
        for (let s = 0; s < slices; s++) {
          const n = (s + 1) % slices;
          shell([center, rings[1][s], rings[1][n]]);
          for (let j = 1; j < ringsN; j++) {
            shell([rings[j][s], rings[j + 1][s], rings[j + 1][n], rings[j][n]]);
          }
          const a = rings[ringsN][s],
            b = rings[ringsN][n];
          m.face([a, b, add(b, mul(tangent, -0.053)), add(a, mul(tangent, -0.053))], 0, 'light', {
            double: true,
          });
        }
        for (let j = 0; j < ringsN; j++) {
          const offset = (p) => add(p, mul(tangent, -0.053));
          for (let s = 0; s < slices; s++) {
            const n = (s + 1) % slices;
            const back = [offset(rings[j][s]), offset(rings[j + 1][s]), offset(rings[j + 1][n])];
            if (j) back.push(offset(rings[j][n]));
            shell(back, true);
          }
        }
      }
    }
    return m.faces;
  }
  function steelModel() {
    const m = mesh(),
      phase = Math.PI / 8;
    m.block(0, 0.19, 0, 1.37, 0.38, 1.37, 0, 'concrete', 0, 'aggregate');
    m.block(0, 0.411, 0, 1.02, 0.062, 1.02, 0, 'granite');
    m.block(0, 0.51, 0, 1.12, 0.13, 1.12, 0, 'zinc');
    for (const x of [-0.418, 0.418])
      for (const z of [-0.418, 0.418]) {
        m.tube([x, 0.57, z], [x, 0.603, z], 0.09, 0.09, 0, 'silver', 12);
        m.tube([x, 0.604, z], [x, 0.678, z], 0.078, 0.078, 0, 'gunmetal', 6);
        m.tube([x, 0.677, z], [x, 0.736, z], 0.039, 0.039, 0, 'silver', 12);
      }
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + 0.785,
        d = [Math.cos(a), 0, Math.sin(a)],
        side = [-d[2], 0, d[0]];
      const p = (r, y, w) => add(mul(d, r), add([0, y, 0], mul(side, w)));
      const v = [p(0.2, 0.576, -0.019), p(0.459, 0.576, -0.019), p(0.2, 0.98, -0.019)];
      const w = v.map((o) => add(o, mul(side, 0.038)));
      m.face(v, 1, 'silver', { double: true, rim: true });
      m.face(w, 1, 'silver', { double: true, rim: true });
      m.face([v[1], v[2], w[2], w[1]], 1, 'silver', { double: true, rim: true });
    }
    m.tube([0, 0.575, 0], [0, 2.69, 0], 0.254, 0.185, 1, 'zinc', 8, true, phase);
    m.tube([0, 2.68, 0], [0, 4.58, 0], 0.179, 0.113, 1, 'silver', 8, true, phase);
    m.tube([0, 2.666, 0], [0, 2.711, 0], 0.19, 0.189, 1, 'gunmetal', 8, false, phase);
    m.block(0, 1.32, 0.221, 0.129, 0.34, 0.025, 1, 'gunmetal');
    m.block(0, 1.32, 0.238, 0.102, 0.295, 0.014, 1, 'silver');
    m.tube([0, 4.55, 0], [0, 4.79, 0], 0.128, 0.115, 2, 'gunmetal', 12);
    m.tube([0, 4.71, 0], [0.7, 5.04, 0], 0.08, 0.073, 2, 'zinc', 14);
    m.tube([0.7, 5.04, 0], [1.13, 5.07, 0], 0.073, 0.066, 2, 'zinc', 14);
    const ellipse = (cx, y, z, xRad, zRad) =>
      Array.from({ length: 20 }, (_, i) => {
        const t = (tau * i) / 20;
        return [cx + xRad * Math.cos(t), y, z + zRad * Math.sin(t) * (1 + 0.22 * Math.cos(t))];
      });
    const rim = ellipse(1.37, 5.055, 0, 0.56, 0.24),
      top = ellipse(1.33, 5.18, 0, 0.41, 0.17),
      bottom = ellipse(1.42, 5.015, 0, 0.48, 0.194);
    m.bridge(rim, top, 2, 'gunmetal', { double: true });
    m.face(top, 2, 'gunmetal', { double: true, rim: true });
    m.bridge(bottom, rim, 2, 'dark', { double: true });
    m.face(bottom, 2, 'glass', { double: true, rim: true });
    return m.faces;
  }
  const catalog = {
    solar: {
      make: solarModel,
      yaw: 0.53,
      pitch: 0.47,
      offsets: [
        [0, 0.74, 0],
        [0, 0.22, 0],
        [0, 0, 0],
      ],
    },
    hydro: {
      make: hydroModel,
      yaw: 0.41,
      pitch: 0.23,
      offsets: [
        [0, 0, -0.58],
        [0, 0, 0.36],
        [0, 0, 1.75],
      ],
    },
    steel: {
      make: steelModel,
      yaw: -0.65,
      pitch: 0.22,
      offsets: [
        [0, 0, 0],
        [0, 0.59, 0],
        [0.17, 1.16, 0],
      ],
    },
  };
  function textures() {
    const panel = document.createElement('canvas');
    panel.width = 900;
    panel.height = 580;
    const c = panel.getContext('2d');
    if (!c) return {};
    c.fillStyle = '#aabfc3';
    c.fillRect(0, 0, 900, 580);
    c.fillStyle = '#879ea7';
    c.fillRect(6, 6, 888, 568);
    const cols = 10,
      rows = 6,
      w = 84,
      h = 89;
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < cols; i++) {
        const x = 11 + i * 88,
          y = 11 + j * 93,
          k = 4;
        const tone = (i * 11 + j * 7) % 9;
        c.fillStyle = 'rgb(' + [29 + tone, 57 + tone, 74 + tone * 2].join(',') + ')';
        c.beginPath();
        c.moveTo(x + k, y);
        c.lineTo(x + w - k, y);
        c.lineTo(x + w, y + k);
        c.lineTo(x + w, y + h - k);
        c.lineTo(x + w - k, y + h);
        c.lineTo(x + k, y + h);
        c.lineTo(x, y + h - k);
        c.lineTo(x, y + k);
        c.closePath();
        c.fill();
        c.beginPath();
        for (let n = 1; n < 16; n++) {
          const yy = y + (n * h) / 16;
          c.moveTo(x + 2, yy);
          c.lineTo(x + w - 2, yy);
        }
        c.strokeStyle = 'rgba(169,201,208,.46)';
        c.lineWidth = 0.8;
        c.stroke();
        c.beginPath();
        for (let b = 1; b < 5; b++) {
          const xx = x + (b * w) / 5;
          c.moveTo(xx, y);
          c.lineTo(xx, y + h);
        }
        c.strokeStyle = 'rgba(190,212,217,.76)';
        c.lineWidth = 1.15;
        c.stroke();
      }
    const glass = c.createLinearGradient(0, 0, 860, 575);
    glass.addColorStop(0, 'rgba(191,224,231,.21)');
    glass.addColorStop(0.5, 'rgba(175,208,217,.03)');
    glass.addColorStop(1, 'rgba(150,190,201,.1)');
    c.fillStyle = glass;
    c.fillRect(5, 5, 890, 570);
    const stone = document.createElement('canvas');
    stone.width = 104;
    stone.height = 104;
    const s = stone.getContext('2d');
    s.fillStyle = '#b8b7aa';
    s.fillRect(0, 0, 104, 104);
    let seed = 58;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    for (let i = 0; i < 430; i++) {
      s.fillStyle = i % 2 ? 'rgba(70,74,71,.18)' : 'rgba(250,247,227,.36)';
      s.fillRect(rnd() * 104, rnd() * 104, 1 + rnd() * 1.8, 1 + rnd());
    }
    return { pv: panel, aggregate: stone };
  }
  const cached = {};
  let materialMaps;
  function mount(canvas, options = {}) {
    if (!canvas || !canvas.getContext || !canvas.addEventListener) return null;
    let ctx;
    try {
      ctx = canvas.getContext('2d');
    } catch (_) {
      return null;
    }
    if (!ctx || typeof ctx.createLinearGradient !== 'function') return null;
    if (!materialMaps) materialMaps = textures();
    const reduced =
      options.reducedMotion ??
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    let sector = 'solar',
      part = -1,
      exploded = 0,
      spread = 0,
      yaw = catalog.solar.yaw,
      pitch = catalog.solar.pitch;
    let width = 0,
      height = 0,
      dpr = 1,
      ticket = 0,
      dead = false,
      drag = null,
      lastTick = 0;
    const originalTab = canvas.getAttribute('tabindex'),
      originalTouch = canvas.style.touchAction;
    canvas.style.touchAction = 'none';
    if (originalTab === null) canvas.tabIndex = 0;
    const request = window.requestAnimationFrame
      ? (cb) => window.requestAnimationFrame(cb)
      : (cb) => window.setTimeout(() => cb(Date.now()), 16);
    const cancel = window.cancelAnimationFrame
      ? (id) => window.cancelAnimationFrame(id)
      : (id) => window.clearTimeout(id);
    function invalidate() {
      if (!dead && !ticket) ticket = request(paint);
    }
    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return;
      width = rect.width;
      height = rect.height;
      dpr = clamp(window.devicePixelRatio || 1, 1, 2);
      const w = Math.round(width * dpr),
        h = Math.round(height * dpr);
      if (canvas.width !== w) canvas.width = w;
      if (canvas.height !== h) canvas.height = h;
      invalidate();
    }
    function paint(now) {
      ticket = 0;
      if (dead || !width || !height) return;
      const dt = clamp(now - lastTick || 16, 1, 48);
      lastTick = now;
      spread = reduced ? exploded : spread + (exploded - spread) * (1 - Math.exp(-dt / 78));
      if (Math.abs(spread - exploded) < 0.002) spread = exploded;
      const config = catalog[sector],
        geometry = cached[sector] || (cached[sector] = config.make());
      const sy = Math.sin(yaw),
        cy = Math.cos(yaw),
        sp = Math.sin(pitch),
        cp = Math.cos(pitch);
      const right = [cy, 0, -sy],
        up = [-sy * sp, cp, -cy * sp],
        camera = [sy * cp, sp, cy * cp];
      const offsets = config.offsets.map((v) => mul(v, spread));
      const surface = [],
        project = (p) => [dot(right, p), -dot(up, p)];
      let x0 = Infinity,
        x1 = -Infinity,
        y0 = Infinity,
        y1 = -Infinity,
        low = Infinity;
      for (const f of geometry) {
        const view = dot(f.normal, camera);
        if (view < -0.0001 && !f.double) continue;
        const displacement = offsets[f.part],
          center = add(f.center, displacement);
        const points = f.points.map((p) => {
          const coord = add(p, displacement),
            xy = project(coord);
          if (xy[0] < x0) x0 = xy[0];
          if (xy[0] > x1) x1 = xy[0];
          if (xy[1] < y0) y0 = xy[1];
          if (xy[1] > y1) y1 = xy[1];
          low = Math.min(low, coord[1]);
          return xy;
        });
        surface.push({
          face: f,
          points,
          depth: dot(center, camera),
          normal: view < 0 ? mul(f.normal, -1) : f.normal,
        });
      }
      const aboveModule =
        sector === 'solar' && dot(camera, [0, Math.cos(0.26), Math.sin(0.26)]) > 0.12;
      surface.sort((a, b) => {
        if (aboveModule && (a.face.part === 0) !== (b.face.part === 0))
          return a.face.part === 0 ? 1 : -1;
        return a.depth - b.depth;
      });
      const scale = Math.min(
        (width * 0.87) / Math.max(0.1, x1 - x0),
        (height * 0.83) / Math.max(0.1, y1 - y0),
      );
      const ox = width / 2 - (scale * (x0 + x1)) / 2,
        oy = height * 0.486 - (scale * (y0 + y1)) / 2;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      // A contact shadow anchors the exploded parts without tying the model to a background colour.
      const shadowCenter = project([0, low, 0]);
      const shadowSizes =
        sector === 'steel' ? [1.19, 0.24] : sector === 'hydro' ? [1.52, 0.17] : [2.25, 0.48];
      ctx.save();
      ctx.translate(ox + shadowCenter[0] * scale, oy + shadowCenter[1] * scale + 3);
      ctx.scale(shadowSizes[0] * scale, shadowSizes[1] * scale);
      const shade = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
      shade.addColorStop(0, 'rgba(32,52,55,.19)');
      shade.addColorStop(1, 'rgba(32,52,55,0)');
      ctx.fillStyle = shade;
      ctx.fillRect(-1, -1, 2, 2);
      ctx.restore();
      ctx.lineJoin = 'round';
      for (const item of surface) {
        const f = item.face,
          selected = f.part === part,
          p = item.points.map(([x, y]) => [ox + x * scale, oy + y * scale]);
        const base = swatches[f.material];
        const N = item.normal;
        const light = 0.62 + 0.39 * Math.max(0, dot(N, sun)) + 0.17 * Math.max(0, N[1]);
        const spec =
          Math.pow(Math.max(0, dot(N, shine)), 12) * (f.material === 'concrete' ? 3 : 33);
        const hsv = selected ? mix(base, [198, 130, 74], 0.66) : base;
        const rgb = hsv.map((v) => Math.round(clamp(v * light + spec, 0, 255)));
        const fill = 'rgb(' + rgb.join(',') + ')';
        ctx.beginPath();
        p.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.strokeStyle = f.rim ? (selected ? 'rgba(133,76,38,.67)' : 'rgba(41,62,66,.48)') : fill;
        ctx.lineWidth = f.rim ? 0.74 : 0.49;
        ctx.stroke();
        if (f.texture && materialMaps[f.texture]) {
          const map = materialMaps[f.texture],
            a = p[0],
            b = p[3],
            d = p[1];
          ctx.save();
          ctx.transform(
            (b[0] - a[0]) / map.width,
            (b[1] - a[1]) / map.width,
            (d[0] - a[0]) / map.height,
            (d[1] - a[1]) / map.height,
            a[0],
            a[1],
          );
          ctx.drawImage(map, 0, 0);
          if (selected) {
            ctx.strokeStyle = '#dc975c';
            ctx.lineWidth = f.texture === 'pv' ? 8 : 5;
            ctx.strokeRect(2.5, 2.5, map.width - 5, map.height - 5);
          }
          ctx.restore();
        }
      }
      if (spread !== exploded) invalidate();
    }
    const has = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
    function set(next = {}) {
      if (has(catalog, next.sector) && next.sector !== sector) {
        sector = next.sector;
        yaw = catalog[sector].yaw;
        pitch = catalog[sector].pitch;
      }
      if (has(next, 'part')) part = Number.isInteger(next.part) ? clamp(next.part, -1, 2) : -1;
      if (has(next, 'exploded')) exploded = next.exploded ? 1 : 0;
      invalidate();
    }
    const down = (e) => {
      if (drag || e.button !== 0) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
      if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId);
    };
    const move = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      yaw += (drag.x - e.clientX) * 0.009;
      pitch = clamp(pitch + (e.clientY - drag.y) * 0.007, -0.53, 1.16);
      drag.x = e.clientX;
      drag.y = e.clientY;
      invalidate();
    };
    const release = (e) => {
      if (drag && e.pointerId === drag.id) drag = null;
    };
    const key = (e) => {
      const adjustments = {
        ArrowLeft: [-0.13, 0],
        ArrowRight: [0.13, 0],
        ArrowUp: [0, 0.1],
        ArrowDown: [0, -0.1],
      };
      if (!has(adjustments, e.key)) return;
      e.preventDefault();
      const [a, b] = adjustments[e.key];
      yaw += a;
      pitch = clamp(pitch + b, -0.53, 1.16);
      invalidate();
    };
    const listeners = {
      pointerdown: down,
      pointermove: move,
      pointerup: release,
      pointercancel: release,
      lostpointercapture: release,
      keydown: key,
    };
    for (const [event, fn] of Object.entries(listeners)) canvas.addEventListener(event, fn);
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
    if (observer) observer.observe(canvas);
    else window.addEventListener('resize', resize);
    set(options);
    spread = exploded;
    resize();
    return {
      set,
      destroy() {
        dead = true;
        if (ticket) cancel(ticket);
        if (observer) observer.disconnect();
        else window.removeEventListener('resize', resize);
        for (const [event, fn] of Object.entries(listeners)) canvas.removeEventListener(event, fn);
        if (originalTab === null) canvas.removeAttribute('tabindex');
        else canvas.setAttribute('tabindex', originalTab);
        canvas.style.touchAction = originalTouch;
      },
    };
  }
  window.EnexModel = { mount };
})();
