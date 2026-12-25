const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const EMAIL = 'mollah2305101848@diu.edu.bd';

// Abir's portrait as 64x64 grey values (0 = empty). Used by the hero dots and the CNN lab.
const N = 64;
const PORTRAIT = Uint8Array.from(atob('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'), c => c.charCodeAt(0));

/* ---------- small helpers ---------- */

let toastTimer;
function toast(text) {
    const el = $('#toast');
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
}

async function copy(text, done) {
    try {
        await navigator.clipboard.writeText(text);
        toast(done);
    } catch {
        toast('Copying is blocked in this browser');
    }
}

function transition(update) {
    if (document.startViewTransition && !reduced.matches) return document.startViewTransition(update);
    update();
}

/* ---------- header: theme, menu, active link, scroll progress ---------- */

const themeBtn = $('#theme');
const isDark = () => root.dataset.theme === 'dark';
function themeIcon() {
    $('i', themeBtn).className = isDark() ? 'bi bi-sun' : 'bi bi-moon-stars';
}
function toggleTheme() {
    const b = themeBtn.getBoundingClientRect();
    root.style.setProperty('--tx', b.left + b.width / 2 + 'px');
    root.style.setProperty('--ty', b.top + b.height / 2 + 'px');
    root.classList.add('theming');
    const t = transition(() => {
        root.dataset.theme = isDark() ? 'light' : 'dark';
        themeIcon();
        try { localStorage.setItem('theme', root.dataset.theme); } catch { }
    });
    if (t) t.finished.finally(() => root.classList.remove('theming'));
    else root.classList.remove('theming');
}
themeIcon();
themeBtn.addEventListener('click', toggleTheme);

const nav = $('#nav'), menuBtn = $('#menu');
function setMenu(open) {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open);
    $('i', menuBtn).className = open ? 'bi bi-x-lg' : 'bi bi-list';
    document.body.style.overflow = open ? 'hidden' : '';
}
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => e.target.closest('a') && setMenu(false));
addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
});
matchMedia('(max-width: 900px)').addEventListener('change', () => setMenu(false));

const navLinks = $$('a', nav);
const linked = navLinks.map(a => $(a.getAttribute('href')));
const timeline = $('#timeline'), steps = $$('li', timeline);
let ticking = false;
function onScroll() {
    ticking = false;
    const y = scrollY, max = root.scrollHeight - innerHeight;
    $('#header').classList.toggle('scrolled', y > 20);
    const top = $('#to-top');
    top.classList.toggle('show', y > innerHeight * .6);
    top.style.setProperty('--scroll', max > 0 ? Math.min(1, y / max) : 0);

    let active = 0;
    linked.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .4) active = i; });
    if (max - y < 4) active = linked.length - 1;
    navLinks.forEach((a, i) => i === active ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));

    const box = timeline.getBoundingClientRect(), line = innerHeight * .7;
    timeline.style.setProperty('--p', Math.max(0, Math.min(1, (line - box.top) / (box.height - 40))));
    steps.forEach(li => li.classList.toggle('on', li.getBoundingClientRect().top < line));
}
function queueScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
}
addEventListener('scroll', queueScroll, { passive: true });
addEventListener('resize', queueScroll);
onScroll();

/* ---------- hero: role swap, dot portrait, lens ---------- */

const roles = $('.roles');
if (!reduced.matches) setInterval(() => document.hidden || roles.classList.toggle('swap'), 3400);

(function portrait() {
    const disc = $('.blue-bg'), cv = $('#dots'), c = cv.getContext('2d'), S = cv.width, u = S / N;
    const dots = [];
    for (let i = 0; i < N * N; i++) {
        if (!PORTRAIT[i]) continue;
        const a = Math.random() * Math.PI * 2, r = S * (.5 + Math.random() * .25);
        dots.push({
            x: (i % N + .5) * u, y: ((i / N | 0) + .5) * u, v: PORTRAIT[i] / 255,
            sx: S / 2 + Math.cos(a) * r, sy: S / 2 + Math.sin(a) * r, d: Math.random() * .45
        });
    }
    function draw(t) {
        c.clearRect(0, 0, S, S);
        c.fillStyle = '#fff';
        c.beginPath();
        for (const p of dots) {
            const k = Math.max(0, Math.min(1, (t - p.d) / .55)), e = 1 - (1 - k) ** 3;
            const x = p.sx + (p.x - p.sx) * e, y = p.sy + (p.y - p.sy) * e, r = u * .52 * (.16 + p.v * .84);
            c.moveTo(x + r, y);
            c.arc(x, y, r, 0, 7);
        }
        c.fill();
    }
    if (reduced.matches) return draw(1);

    disc.classList.add('building');
    setTimeout(() => disc.classList.remove('building'), 2700);
    const start = performance.now() + 400;
    (function frame(now) {
        const t = (now - start) / 1700;
        draw(Math.max(0, t));
        if (t < 1) requestAnimationFrame(frame);
    })(performance.now());

    // the lens drifts over the portrait by itself while it is on screen; a pointer takes over
    const img = $('img', disc);
    let held = false, seen = false, drifting = false;
    function lens(x, y) {
        const w = disc.clientWidth;
        disc.classList.add('lens');
        img.style.setProperty('--x', x + 'px');
        img.style.setProperty('--y', y + 'px');
        img.style.setProperty('--r', w * .24 + 'px');
    }
    function drift(now) {
        if (!seen || held) { drifting = false; return; }
        if (now - start > 3600) {
            const w = disc.clientWidth, t = now / 1000;
            // five seconds of dots, then four with the plain photo
            if ((now - start - 3600) % 9000 < 5000) lens(w * (.5 + .3 * Math.sin(t * .7)), w * (.5 + .26 * Math.sin(t * 1.1)));
            else disc.classList.remove('lens');
        }
        requestAnimationFrame(drift);
    }
    function startDrift() {
        if (!drifting && seen && !held) { drifting = true; requestAnimationFrame(drift); }
    }
    disc.addEventListener('pointermove', e => {
        const b = disc.getBoundingClientRect();
        held = true;
        lens(e.clientX - b.left, e.clientY - b.top);
    });
    for (const type of ['pointerleave', 'pointercancel']) disc.addEventListener(type, () => { held = false; startDrift(); });
    new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; startDrift(); }).observe(disc);

    if (matchMedia('(hover: hover)').matches) {
        const ring = $('.blue-bg-outer');
        $('#home').addEventListener('pointermove', e => {
            ring.style.setProperty('--px', (e.clientX / innerWidth - .5) * -22 + 'px');
            ring.style.setProperty('--py', (e.clientY / innerHeight - .5) * -22 + 'px');
        });
    }
})();

/* ---------- research stage: five looping scenes on one canvas ---------- */

const W = 480, H = 400, INK = '#33383C', DIM = '#8b9297';
const clamp = v => Math.max(0, Math.min(1, v));
const ease = (t, a, b) => { const k = clamp((t - a) / (b - a)); return k * k * (3 - 2 * k); };
const mix = (a, b, k) => a + (b - a) * k;
const rnd = i => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
const grey = v => `rgb(255 255 255 / ${clamp(v)})`;

const scenes = {
    endoscopy: {
        len: 9, note: 'Two views of one image, fused into one answer.',
        alt: 'An image is read by a small sliding CNN window and, at the same time, by a transformer that links all its patches. Both results fuse into one vector.',
        setup() {
            this.px = Array.from({ length: 100 }, (_, i) => {
                const x = i % 10 - 5.2, y = (i / 10 | 0) - 4.2, r = Math.hypot(x, y);
                return clamp(.12 + r * .09 + .22 * Math.sin(r * 2.1 + Math.atan2(y, x)));
            });
            const at = (x, y) => this.px[y * 10 + x];
            this.map = Array.from({ length: 64 }, (_, i) => {
                const x = i % 8 + 1, y = (i / 8 | 0) + 1;
                return clamp(.1 + Math.abs(at(x + 1, y) - at(x - 1, y)) * 1.1 + Math.abs(at(x, y + 1) - at(x, y - 1)) * 1.1);
            });
        },
        draw(c, t) {
            const X = 24, Y = 125, s = 15, out = 1 - ease(t, 8.5, 9);
            c.globalAlpha = ease(t, 0, .8) * out;
            this.px.forEach((v, i) => { c.fillStyle = grey(v); c.fillRect(X + i % 10 * s, Y + (i / 10 | 0) * s, s - 1, s - 1); });
            label(c, 'Image', X + 75, Y + 172, 'center');

            // CNN branch
            const n = clamp((t - 1) / 3) * 64, at = Math.min(63, n | 0);
            c.globalAlpha = ease(t, .6, 1.1) * out;
            label(c, 'CNN: local detail', 236, 34);
            c.strokeStyle = DIM; c.lineWidth = 1; c.strokeRect(236, 48, 112, 112);
            this.map.forEach((v, i) => { if (i < n) { c.fillStyle = grey(v); c.fillRect(236.5 + i % 8 * 14, 48.5 + (i / 8 | 0) * 14, 13, 13); } });
            if (t > 1 && t < 4.2) {
                const kx = X + at % 8 * s, ky = Y + (at / 8 | 0) * s, ox = 236 + at % 8 * 14, oy = 48 + (at / 8 | 0) * 14;
                c.strokeStyle = '#fff'; c.lineWidth = 3; c.strokeRect(kx - .5, ky - .5, s * 3, s * 3);
                c.lineWidth = 1; line(c, kx + s * 3, ky, ox, oy); line(c, kx + s * 3, ky + s * 3, ox, oy + 14);
            }

            // transformer branch
            c.globalAlpha = ease(t, .6, 1.1) * out;
            label(c, 'ViT: wide context', 236, 226);
            const pos = i => [236 + i % 5 * 24, 240 + (i / 5 | 0) * 24];
            for (let i = 0; i < 25; i++) {
                const k = ease(t, 1 + i * .06, 1.9 + i * .06), [px, py] = pos(i);
                if (!k) continue;
                const bx = X + i % 5 * 30, by = Y + (i / 5 | 0) * 30;
                for (let j = 0; j < 4; j++) {
                    const v = this.px[(i / 5 | 0) * 20 + i % 5 * 2 + j % 2 + (j >> 1) * 10], z = mix(15, 9, k);
                    c.fillStyle = grey(v);
                    c.fillRect(mix(bx, px, k) + j % 2 * z, mix(by, py, k) + (j >> 1) * z, z, z);
                }
            }
            const from = [12, 8, 16][Math.max(0, Math.min(2, (t - 3.4) / .7 | 0))];
            const al = ease(t, 3.4, 3.8) * (1 - ease(t, 5.6, 6.2)), [fx, fy] = pos(from);
            for (let i = 0; i < 25; i++) if (i !== from) {
                const [px, py] = pos(i);
                c.globalAlpha = al * out * (.25 + .75 * rnd(i + from * 7));
                c.strokeStyle = '#fff'; c.lineWidth = 1.2; line(c, fx + 9, fy + 9, px + 9, py + 9);
            }

            // fusion
            const f = ease(t, 5, 6.2);
            c.globalAlpha = f * out; c.strokeStyle = '#fff'; c.lineWidth = 2;
            curve(c, 352, 104, 412, 170, f); curve(c, 358, 300, 412, 230, f);
            for (let i = 0; i < 10; i++) {
                c.globalAlpha = ease(t, 5.8 + i * .08, 6.2 + i * .08) * out;
                c.fillStyle = grey(.3 + .7 * rnd(i + 3)); c.fillRect(416, 120 + i * 16, 22, 14);
            }
            c.globalAlpha = ease(t, 6.6, 7) * out; label(c, 'Fused', 427, 304, 'center');
        }
    },

    yolo: {
        len: 8, note: 'Many guesses, narrowed to one box per object.',
        alt: 'A grid sweeps over two construction workers, many rough boxes appear, then settle into single boxes labelled helmet and vest.',
        boxes: [[113, 112, 74, 42, 'helmet'], [109, 170, 82, 94, 'vest'], [299, 132, 66, 38, 'helmet'], [295, 186, 74, 86, 'vest']],
        worker(c, x, y, k) {
            c.save(); c.translate(x, y); c.scale(k, k);
            c.fillStyle = '#b9bfc4'; c.beginPath(); c.arc(0, 22, 22, 0, 7); c.fill();
            c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 18, 27, Math.PI, 0); c.fill(); c.fillRect(-33, 16, 66, 6);
            c.strokeStyle = '#b9bfc4'; c.lineWidth = 13; c.lineCap = 'round'; c.lineJoin = 'round';
            c.beginPath(); c.moveTo(-34, 64); c.lineTo(-50, 100); c.lineTo(-40, 130); c.moveTo(34, 64); c.lineTo(50, 100); c.lineTo(40, 130);
            c.moveTo(-15, 140); c.lineTo(-17, 205); c.moveTo(15, 140); c.lineTo(17, 205); c.stroke();
            c.fillStyle = '#727a80'; c.beginPath(); c.roundRect(-35, 52, 70, 88, 12); c.fill();
            c.fillStyle = '#fff'; c.fillRect(-35, 98, 70, 8); c.fillRect(-35, 114, 70, 8); c.fillRect(-22, 52, 8, 46); c.fillRect(14, 52, 8, 46);
            c.restore();
        },
        draw(c, t) {
            const out = 1 - ease(t, 7.5, 8);
            c.globalAlpha = ease(t, 0, .7) * out;
            c.strokeStyle = '#5b6268'; c.lineWidth = 3;
            for (const x of [40, 225, 440]) line(c, x, 40, x, 338);
            for (const y of [88, 214]) line(c, 20, y, 460, y);
            line(c, 40, 214, 225, 88); line(c, 225, 214, 440, 88);
            c.strokeStyle = '#b9bfc4'; line(c, 20, 338, 460, 338);
            this.worker(c, 150, 124, 1); this.worker(c, 332, 142, .9);

            const g = ease(t, .8, 2), ga = g * (1 - ease(t, 2.6, 3.4));
            c.strokeStyle = '#fff'; c.lineWidth = 1; c.globalAlpha = ga * .45 * out;
            for (let i = 1; i < 12; i++) line(c, i * 40, 0, i * 40, 400 * g);
            for (let i = 1; i < 10; i++) line(c, 0, i * 40, 480 * g, i * 40);

            this.boxes.forEach((b, n) => {
                const k = ease(t, 3.4 + n * .2, 4.3 + n * .2);
                c.strokeStyle = '#fff';
                for (let j = 0; j < 7; j++) {
                    const o = q => (rnd(n * 50 + j * 9 + q) - .5) * 56 * (1 - k);
                    c.globalAlpha = ease(t, 2 + j * .12, 2.3 + j * .12) * (j ? (1 - k) * .55 : mix(.55, 1, k)) * out;
                    c.lineWidth = j ? 1.2 : mix(1.2, 3, k);
                    c.strokeRect(b[0] + o(1), b[1] + o(2), b[2] + o(3), b[3] + o(4));
                }
                c.globalAlpha = ease(t, 4.2 + n * .2, 4.6 + n * .2) * out;
                c.font = font(16, 600);
                const w = c.measureText(b[4]).width + 14, below = b[4] === 'vest', y = below ? b[1] + b[3] : b[1] - 22;
                c.fillStyle = '#fff'; c.fillRect(b[0] - 1.5, y, w, 22);
                c.fillStyle = INK; c.fillText(b[4], b[0] + 5.5, y + 16);
            });
        }
    },

    poultry: {
        len: 8, note: 'The same photo through different CNN designs, side by side.',
        alt: 'One pixelated photo is sent through three convolutional networks of different depth at the same time.',
        rows: [['Shallow network', 3], ['Deeper network', 5], ['Deepest network', 8]],
        draw(c, t) {
            const out = 1 - ease(t, 7.5, 8);
            c.globalAlpha = ease(t, 0, .7) * out;
            for (let i = 0; i < 100; i++) {
                const x = i % 10, y = i / 10 | 0, d = Math.hypot(x - 4.6, (y - 4.8) * 1.2);
                c.fillStyle = grey(d < 3.6 ? .5 + rnd(i) * .5 : .1 + rnd(i + 200) * .12);
                c.fillRect(22 + x * 11, 155 + y * 11, 10, 10);
            }
            label(c, 'Photo', 77, 290, 'center');
            this.rows.forEach(([name, n], r) => {
                const y = 88 + r * 122, x0 = 196, step = 196 / n;
                c.globalAlpha = ease(t, .5, 1.2) * out;
                label(c, name, x0, y - 44);
                c.strokeStyle = DIM; c.lineWidth = 1.5; curve(c, 136, 210, x0 - 6, y, ease(t, .6, 1.4));
                const p = clamp((t - 1.6) / 3.6) * (n + 1);
                for (let i = 0; i < n; i++) {
                    const h = mix(62, 22, i / (n - 1)), w = Math.min(26, step - 7), near = Math.max(0, 1 - Math.abs(p - i - .5));
                    c.fillStyle = grey(p > i ? .35 + near * .65 : .14);
                    c.beginPath(); c.roundRect(x0 + i * step, y - h / 2 - near * 4, w, h + near * 8, 4); c.fill();
                }
                const done = ease(t, 5, 5.6);
                c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.arc(432, y, 17, 0, 7); c.stroke();
                c.fillStyle = '#fff'; c.beginPath(); c.arc(432, y, 10 * done, 0, 7); c.fill();
            });
        }
    },

    llm: {
        len: 10, note: 'A claim without support gets caught, then corrected.',
        alt: 'A model writes that the Padma Bridge opened in 2022 and is 9 km long. Evidence confirms the year but says 6.15 km, so the length is corrected.',
        draw(c, t) {
            const out = 1 - ease(t, 9.5, 10);
            c.globalAlpha = ease(t, 0, .4) * out;
            label(c, 'Model answer', 36, 50); label(c, 'Evidence', 36, 248);
            const fix = ease(t, 6.2, 6.9), bad = ease(t, 4.8, 5.3);
            const words = [['The', 0], ['Padma', 0], ['Bridge', 0], ['opened', 0], ['in', 0], ['2022', 1], ['and', 1], ['is', 1], ['9 km', 1], ['long.', 1]];
            c.font = font(27, 600);
            let x = 36, row = 0, year, km;
            words.forEach(([w, r], i) => {
                if (r !== row) { row = r; x = 36; }
                const y = 94 + r * 46, a = ease(t, .4 + i * .2, .7 + i * .2);
                let width = c.measureText(w).width;
                c.fillStyle = '#fff';
                if (w === '9 km') {
                    const old = width;
                    width = mix(old, c.measureText('6.15 km').width, fix);
                    km = [x, y, width];
                    c.globalAlpha = a * (1 - fix) * out; c.fillText(w, x, y - fix * 18);
                    c.fillRect(x, y - 10 - fix * 18, old * bad, 3);
                    c.globalAlpha = fix * out; c.fillText('6.15 km', x, y + (1 - fix) * 18);
                } else {
                    c.globalAlpha = a * out; c.fillText(w, x, y);
                    if (w === '2022') year = [x, y, width];
                }
                x += width + 9;
            });
            [['Opened 25 June 2022', 2.6], ['Main bridge is 6.15 km long', 2.9]].forEach(([s, a], i) => {
                const y = 264 + i * 56;
                c.globalAlpha = ease(t, a, a + .5) * out;
                c.strokeStyle = DIM; c.lineWidth = 1.5; c.beginPath(); c.roundRect(36, y, 300, 44, 22); c.stroke();
                c.fillStyle = '#fff'; c.font = font(17, 500); c.fillText(s, 56, y + 28);
            });
            const check = (w, y, lane, a, ok) => {
                const k = ease(t, a, a + .8), sx = w[0] + w[2] / 2, top = w[1] + 9;
                c.globalAlpha = k * out; c.strokeStyle = '#fff'; c.lineWidth = 2.5;
                line(c, w[0], top, w[0] + w[2], top);
                // the link grows from the word, along a lane on the right, into its evidence
                c.save(); c.beginPath(); c.rect(0, top, W, mix(0, y - top + 4, k)); c.clip();
                c.lineWidth = 2; c.setLineDash(ok ? [] : [6, 6]);
                c.beginPath(); c.moveTo(sx, top); c.arcTo(sx, lane[1], lane[0], lane[1], 16); c.arcTo(lane[0], lane[1], lane[0], y, 16); c.arcTo(lane[0], y, 340, y, 16); c.lineTo(340, y); c.stroke();
                c.restore();
            };
            check(year, 286, [390, 206], 3.2, true);
            check(km, 342, [430, 180], 4.2, fix > .9);
            c.globalAlpha = ease(t, 7, 7.4) * out; label(c, 'Both claims supported', 444, 50, 'right');
        }
    },

    dataset: {
        len: 9, note: 'Each dot is one of the 1,256 X-rays.',
        alt: '1,256 dots sort themselves into seven columns: chest 353, pelvis 246, teeth 231, leg 151, hand 99, neck 91, head 85.',
        classes: [['Chest', 353], ['Pelvis', 246], ['Teeth', 231], ['Leg', 151], ['Hand', 99], ['Neck', 91], ['Head', 85]],
        setup() {
            this.dots = [];
            let i = 0;
            this.classes.forEach(([, n], k) => {
                for (let j = 0; j < n; j++, i++) {
                    const s = (i * 619) % 1256, r = 158 * Math.sqrt((s + .5) / 1256), a = s * 2.39996;
                    this.dots.push([240 + Math.cos(a) * r, 190 + Math.sin(a) * r, 24 + k * 63 + j % 8 * 6, 350 - (j / 8 | 0) * 6, k * .22 + rnd(i) * .5]);
                }
            });
        },
        draw(c, t) {
            const back = ease(t, 8.2, 9);
            c.fillStyle = '#fff'; c.globalAlpha = 1; c.beginPath();
            for (const [sx, sy, x, y, d] of this.dots) {
                const k = ease(t, 1 + d, 2.4 + d) * (1 - back), lift = Math.sin(k * Math.PI) * 24;
                const px = mix(sx, x, k), py = mix(sy, y, k) - lift;
                c.moveTo(px + 2.1, py); c.arc(px, py, 2.1, 0, 7);
            }
            c.fill();
            this.classes.forEach(([name, n], k) => {
                const a = ease(t, 2.4 + k * .22, 2.9 + k * .22) * (1 - ease(t, 8, 8.3)), x = 45 + k * 63;
                c.globalAlpha = a;
                label(c, name, x, 376, 'center');
                label(c, n, x, 350 - Math.ceil(n / 8) * 6 - 5, 'center');
            });
        }
    }
};

function font(size, weight = 500) { return `${weight} ${size}px Outfit, sans-serif`; }
function label(c, s, x, y, align = 'left') {
    c.font = font(16); c.fillStyle = '#fff'; c.textAlign = align; c.fillText(s, x, y); c.textAlign = 'left';
}
function line(c, a, b, x, y) { c.beginPath(); c.moveTo(a, b); c.lineTo(x, y); c.stroke(); }
function curve(c, a, b, x, y, k) {
    if (k <= 0) return;
    const m = (a + x) / 2;
    c.save(); c.beginPath(); c.rect(a - 4, 0, (x - a) * k + 4, H); c.clip();
    c.beginPath(); c.moveTo(a, b); c.bezierCurveTo(m, b, m, y, x, y); c.stroke(); c.restore();
}

const stage = $('#stage'), sceneCv = $('#scene'), sc = sceneCv.getContext('2d');
let scene, sceneT = 0, playing = !reduced.matches, visible = false, last = 0, running = false;
Object.values(scenes).forEach(s => s.setup && s.setup());

function paint() {
    const w = sceneCv.clientWidth;
    if (!w || !scene) return;
    const px = Math.round(w * Math.min(2, devicePixelRatio || 1));
    if (sceneCv.width !== px) { sceneCv.width = px; sceneCv.height = Math.round(px * H / W); }
    sc.setTransform(px / W, 0, 0, px / W, 0, 0);
    sc.clearRect(0, 0, W, H);
    sc.save(); scene.draw(sc, sceneT); sc.restore();
}
function loop(now) {
    if (!playing || !visible) { running = false; return; }
    sceneT = (sceneT + Math.max(0, Math.min(.05, (now - last) / 1000))) % scene.len;
    last = now;
    paint();
    requestAnimationFrame(loop);
}
function run() {
    if (running || !playing || !visible) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(loop);
}
function setPlaying(p) {
    playing = p;
    const b = $('#scene-toggle');
    $('i', b).className = p ? 'bi bi-pause-fill' : 'bi bi-play-fill';
    b.setAttribute('aria-label', p ? 'Pause animation' : 'Play animation');
    run();
}
const narrow = matchMedia('(max-width: 900px)');
function placeStage() {
    // on small screens the animation sits inside the open paper, so it is never off screen
    const spot = narrow.matches ? $('.paper.open .paper-body > div') : $('.stage-slot');
    if (stage.parentNode !== spot) spot.append(stage);
    paint();
}
function openPaper(id) {
    $$('.paper').forEach(p => {
        const on = p.dataset.scene === id;
        p.classList.toggle('open', on);
        $('h3 button', p).setAttribute('aria-expanded', on);
    });
    scene = scenes[id];
    sceneT = playing ? 0 : scene.len - 1.2;
    $('#scene-note').textContent = scene.note;
    sceneCv.setAttribute('aria-label', scene.alt);
    placeStage();
    run();
}
$$('.paper h3 button').forEach(b => b.addEventListener('click', () => openPaper(b.closest('.paper').dataset.scene)));
$('#scene-toggle').addEventListener('click', () => setPlaying(!playing));
narrow.addEventListener('change', placeStage);
new ResizeObserver(paint).observe(sceneCv);
new IntersectionObserver(es => { visible = es[es.length - 1].isIntersecting; run(); }).observe(sceneCv);
setPlaying(playing);
openPaper('endoscopy');
if (document.fonts) document.fonts.ready.then(paint);

/* ---------- citations ---------- */

const aisei = '2026 International Conference on Artificial Intelligence for Sustainable Engineering and Innovation (AISEI)';
const paper = (key, title, author, pages, doi) => `@inproceedings{${key},
  title     = {${title}},
  author    = {${author}},
  booktitle = {${aisei}},
  publisher = {IEEE},
  year      = {2026},
  pages     = {${pages}},
  doi       = {${doi}}
}`;
const cites = {
    endoscopy: paper('Mollah_2026', 'Hybrid Vision Transformer and Convolutional Neural Network Architectures for Enhanced Multi-Class Classification in Gastrointestinal Endoscopy', 'Mollah, Md. Abir Mahmud and Alam, Md. Ashraf Bin and Efaz, Rashiful Islam and Hossain, Md Rana and Shehab, Hejbulla Asad and Rone, Ponchanon Datta', '344--349', '10.1109/AISEI68628.2026.11572866'),
    yolo: paper('Shehab_2026', 'A Systematic Comparison of YOLO Architectures for Automated Multi-Class Safety Equipment Detection on Construction Sites', 'Shehab, Hejbulla Asad and Leion, Hasiful Alam and Mollah, Md. Abir Mahmud and Ramit, Shahriar Sultan and Alam, Md. Ashraf Bin and Rahman, Md. Sadekur', '750--754', '10.1109/AISEI68628.2026.11572804'),
    poultry: paper('Alam_2026', 'Deep Learning-Based Poultry Disease Classification from Fecal Images: A Comparative Study of CNN Architectures', 'Alam, Md. Ashraf Bin and Khan, Md Tanvir Rahman and Mollah, Md. Abir Mahmud and Bose, Julius Caeser Joy and Shehab, Hejbulla Asad and Hasnat, Abul', '276--281', '10.1109/AISEI68628.2026.11572909'),
    dataset: `@misc{Mahmud_2026,
  title     = {A Multi-Class X-ray Image Dataset for Human Anatomy Classification},
  author    = {Mahmud, Abir},
  publisher = {Mendeley Data},
  version   = {V1},
  year      = {2026},
  doi       = {10.17632/dpzwsncw97.1}
}`
};
$$('[data-cite]').forEach(b => b.addEventListener('click', () => copy(cites[b.dataset.cite], 'BibTeX copied')));

/* ---------- CNN lab: a real 3x3 convolution ---------- */

(function lab() {
    const inCv = $('#lab-in'), outCv = $('#lab-out'), ic = inCv.getContext('2d'), oc = outCv.getContext('2d');
    const cells = $$('#cells input'), presets = $$('.presets button');
    let px = Float32Array.from(PORTRAIT), prev = null, queued = false;

    function show(ctx, get) {
        const im = ctx.createImageData(N, N);
        for (let i = 0; i < N * N; i++) {
            const v = clamp(get(i) / 255);
            im.data[i * 4] = 51 + v * 204; im.data[i * 4 + 1] = 56 + v * 199; im.data[i * 4 + 2] = 60 + v * 195; im.data[i * 4 + 3] = 255;
        }
        ctx.putImageData(im, 0, 0);
    }
    function update() {
        queued = false;
        const k = cells.map(c => +c.value || 0), sum = k.reduce((a, b) => a + b, 0), div = sum > 1 ? sum : 1;
        const at = (x, y) => px[Math.max(0, Math.min(N - 1, y)) * N + Math.max(0, Math.min(N - 1, x))];
        show(ic, i => px[i]);
        show(oc, i => {
            const x = i % N, y = i / N | 0;
            let s = 0;
            for (let j = 0; j < 9; j++) s += k[j] * at(x + j % 3 - 1, y + (j / 3 | 0) - 1);
            // edge filters sum to zero: show the strength, whichever direction it points
            return sum === 0 ? Math.abs(s) * .8 : s / div;
        });
    }
    function queue() { if (!queued) { queued = true; requestAnimationFrame(update); } }

    function dab(x, y) {
        for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) {
            const a = Math.round(x) + i, b = Math.round(y) + j, v = 255 * clamp(2.1 - Math.hypot(a - x, b - y));
            if (a >= 0 && b >= 0 && a < N && b < N) px[b * N + a] = Math.max(px[b * N + a], v);
        }
    }
    function stroke(e) {
        const r = inCv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * N - .5, y = (e.clientY - r.top) / r.height * N - .5;
        const [a, b] = prev || [x, y], n = Math.ceil(Math.hypot(x - a, y - b)) || 1;
        for (let i = 1; i <= n; i++) dab(mix(a, x, i / n), mix(b, y, i / n));
        prev = [x, y];
        queue();
    }
    inCv.addEventListener('pointerdown', e => { inCv.setPointerCapture(e.pointerId); prev = null; stroke(e); });
    inCv.addEventListener('pointermove', e => inCv.hasPointerCapture(e.pointerId) && stroke(e));

    const mark = () => {
        const now = cells.map(c => +c.value || 0).join();
        presets.forEach(b => b.setAttribute('aria-pressed', b.dataset.k === now));
    };
    presets.forEach(b => b.addEventListener('click', () => {
        b.dataset.k.split(',').forEach((v, i) => cells[i].value = v);
        mark(); queue();
    }));
    cells.forEach(c => c.addEventListener('input', () => { mark(); queue(); }));
    $('#lab-photo').addEventListener('click', () => { px = Float32Array.from(PORTRAIT); queue(); });
    $('#lab-clear').addEventListener('click', () => { px.fill(0); queue(); });
    update();
})();

/* ---------- skills graph ---------- */

(function graph() {
    const works = {
        llm: 'LLM hallucination research', yolo: 'Safety equipment paper', endo: 'Endoscopy paper', poultry: 'Poultry disease paper',
        data: 'X-ray dataset', xray: 'X-ray classifier app', face: 'Face Verification', carry: 'CarryBee dashboard',
        token: 'C Language Tokenizer', stranger: 'HeyStrangers', rovalty: 'Rovalty', products: 'LeadStal, 10XProfit, EcomStal', sites: 'Storefront and landing pages'
    };
    const skills = {
        'Natural language processing': ['llm'],
        'Object detection': ['yolo'],
        'Computer vision': ['endo', 'yolo', 'poultry', 'data', 'xray', 'face'],
        'Deep learning': ['endo', 'yolo', 'poultry', 'xray'],
        'Machine learning': ['data', 'xray', 'poultry', 'endo'],
        'Data science': ['data', 'carry'],
        'Python': ['xray', 'face', 'carry'],
        'SQL': ['carry'],
        'JavaScript': ['face', 'carry', 'token'],
        'Full-stack development': ['stranger', 'rovalty', 'face', 'carry'],
        'Front-end development': ['stranger', 'rovalty', 'products', 'carry', 'token', 'sites'],
        'HTML and CSS': ['carry', 'token', 'sites']
    };
    const box = $('#graph'), svg = $('svg', box), L = {}, R = {};
    const make = (col, key, text, store) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = text;
        b.addEventListener('click', () => select(store === L ? 's' : 'w', key));
        col.append(b);
        store[key] = b;
    };
    Object.keys(skills).forEach(k => make($('#skill-col'), k, k, L));
    Object.entries(works).forEach(([k, v]) => make($('#work-col'), k, v, R));
    const paths = [];
    for (const s in skills) for (const w of skills[s]) {
        const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        p.setAttribute('pathLength', 1);
        svg.append(p);
        paths.push({ s, w, p });
    }
    function layout() {
        const o = box.getBoundingClientRect();
        for (const { s, w, p } of paths) {
            const a = L[s].getBoundingClientRect(), b = R[w].getBoundingClientRect();
            const x1 = a.right - o.left, y1 = a.top + a.height / 2 - o.top, x2 = b.left - o.left, y2 = b.top + b.height / 2 - o.top, m = (x1 + x2) / 2;
            p.setAttribute('d', `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`);
        }
    }
    function select(kind, key) {
        const hit = paths.filter(e => e[kind] === key);
        for (const [id, store] of [['s', L], ['w', R]]) for (const k in store) {
            store[k].setAttribute('aria-pressed', id === kind && k === key);
            store[k].classList.toggle('linked', id !== kind && hit.some(e => e[id] === k));
        }
        paths.forEach(e => e.p.classList.remove('on'));
        svg.getBoundingClientRect(); // restart the line drawing
        hit.forEach(e => { e.p.classList.add('on'); svg.append(e.p); });
    }
    new ResizeObserver(layout).observe(box);
    if (document.fonts) document.fonts.ready.then(layout);

    // scrolling steps through the skills: pinned on wide screens, as the list passes by on small ones
    const names = Object.keys(skills), section = $('#skills'), pin = $('.skills-pin'), small = matchMedia('(max-width: 768px)');
    let step = -1, queued = false;
    section.style.setProperty('--steps', names.length);
    function follow() {
        queued = false;
        let p;
        if (small.matches) {
            const o = box.getBoundingClientRect();
            p = (innerHeight * .7 - o.top) / o.height;
        } else {
            const run = parseFloat(getComputedStyle(section, '::after').height);
            p = (pin.getBoundingClientRect().top - section.getBoundingClientRect().top - parseFloat(getComputedStyle(section).paddingTop)) / run;
        }
        const i = Math.min(names.length - 1, Math.floor(clamp(p) * names.length));
        if (i !== step) { step = i; select('s', names[i]); } // a clicked choice stays until the next step
    }
    if (reduced.matches) select('s', 'Computer vision');
    else {
        const queue = () => { if (!queued) { queued = true; requestAnimationFrame(follow); } };
        addEventListener('scroll', queue, { passive: true });
        addEventListener('resize', queue);
        follow();
    }
})();

/* ---------- toolkit: four loadouts as tabs ---------- */

(function kits() {
    const tabs = $$('.kit');
    const equip = tab => tabs.forEach(t => {
        const on = t === tab;
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        $('#' + t.getAttribute('aria-controls')).hidden = !on;
    });
    tabs.forEach((t, i) => {
        t.addEventListener('click', () => equip(t));
        t.addEventListener('keydown', e => {
            const to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
            if (to === undefined) return;
            e.preventDefault();
            const next = tabs[(to + tabs.length) % tabs.length];
            equip(next);
            next.focus();
        });
    });
    equip(tabs[0]);
})();

/* ---------- work trail: a line through every product, drawn as you scroll ---------- */

(function trail() {
    const box = $('#trail'), base = $('.trail-base', box), ink = $('.trail-ink', box), walker = $('.walker', box);
    const frames = $$('.frame, .chapter', box), small = matchMedia('(max-width: 768px)');
    let table = [], length = 0, queued = false;
    function update() {
        queued = false;
        if (!length) return;
        const y = reduced.matches ? Infinity : innerHeight * .55 - box.getBoundingClientRect().top;
        // y only ever grows along the path, so the reading line gives one position
        let i = table.findIndex(p => p.y >= y);
        if (i < 0) i = table.length - 1;
        const a = table[Math.max(0, i - 1)], b = table[i], k = b.y > a.y ? clamp((y - a.y) / (b.y - a.y)) : 1;
        walker.style.translate = `${mix(a.x, b.x, k)}px ${mix(a.y, b.y, k)}px`;
        ink.style.strokeDashoffset = length - mix(a.at, b.at, k);
    }
    function queue() { if (!queued) { queued = true; requestAnimationFrame(update); } }
    function measure() {
        const o = box.getBoundingClientRect(), pts = [];
        if (small.matches) {
            const n = frames.length * 2;
            for (let i = 0; i <= n; i++) pts.push([i % 2 ? 22 : 12, o.height * i / n]);
        } else {
            pts.push([o.width / 2, 0]);
            // offsets, not rects: the frames are tilted
            frames.forEach(f => pts.push([f.offsetLeft + f.offsetWidth / 2, f.offsetTop + f.offsetHeight / 2]));
            pts.push([o.width / 2, o.height]);
        }
        const d = pts.map(([x, y], i) => {
            if (!i) return `M${x} ${y}`;
            const [px, py] = pts[i - 1], m = (y - py) / 2;
            return `C${px} ${py + m} ${x} ${y - m} ${x} ${y}`;
        }).join('');
        base.setAttribute('d', d);
        ink.setAttribute('d', d);
        length = ink.getTotalLength();
        ink.style.strokeDasharray = length;
        table = Array.from({ length: 241 }, (_, i) => {
            const at = length * i / 240, p = ink.getPointAtLength(at);
            return { at, x: p.x, y: p.y };
        });
        update();
    }
    new ResizeObserver(measure).observe(box);
    addEventListener('scroll', queue, { passive: true });
})();

/* ---------- portfolio ---------- */

const cards = $$('.card');
function filterCards(f) {
    $$('.filters button').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f));
    return () => cards.forEach(c => c.hidden = f !== 'all' && c.dataset.cat !== f);
}
$$('.filters button').forEach(b => b.addEventListener('click', () => transition(filterCards(b.dataset.f))));
if (!reduced.matches) {
    const io = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { $('.thumb', e.target).classList.remove('wait'); io.unobserve(e.target); }
    }), { threshold: .15 });
    cards.forEach(c => { $('.thumb', c).classList.add('wait'); io.observe(c); });
}
{
    // previews play by themselves while a card is on screen, no hover needed
    const io = new IntersectionObserver(es => es.forEach(e => e.target.closest('.card, .stop').classList.toggle('lit', e.isIntersecting)), { threshold: .35 });
    [...cards, ...$$('.stop')].forEach(c => io.observe($('.thumb', c)));
}

(async function github() {
    const KEY = 'gh-repos';
    let repos;
    try {
        repos = JSON.parse(sessionStorage.getItem(KEY));
    } catch { }
    try {
        if (!repos) {
            const r = await fetch('https://api.github.com/users/atomic-abir/repos?sort=pushed&per_page=20');
            if (!r.ok) return;
            repos = (await r.json()).filter(x => !x.fork && x.size > 0 && x.name !== 'Abir-Protfolio').slice(0, 4)
                .map(x => ({ name: x.name, url: x.html_url, lang: x.language, at: x.pushed_at }));
            try { sessionStorage.setItem(KEY, JSON.stringify(repos)); } catch { }
        }
    } catch { return; } // offline or rate limited: the section simply stays hidden
    if (!repos.length) return;
    const date = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', year: 'numeric' });
    $('#github ul').append(...repos.map(x => {
        const li = document.createElement('li'), a = document.createElement('a');
        a.href = x.url; a.target = '_blank'; a.rel = 'noopener';
        for (const [tag, text] of [['b', x.name.replace(/-/g, ' ')], ['span', x.lang || ''], ['span', date.format(new Date(x.at))]]) {
            const el = document.createElement(tag); el.textContent = text; a.append(el);
        }
        li.append(a);
        return li;
    }));
    $('#github').hidden = false;
})();

/* ---------- contact ---------- */

// Many computers have no mail app, so mailto: does nothing there. Open Gmail's compose window instead; phones keep their mail app.
const webMail = matchMedia('(hover: hover) and (pointer: fine)').matches;
const mailUrl = (subject = '', body = '') => webMail
    ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    : `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
if (webMail) $$('a[href^="mailto:"]').forEach(a => { a.href = mailUrl(); a.target = '_blank'; a.rel = 'noopener'; });

const copyEmail = () => copy(EMAIL, 'Email address copied');
$('#copy-email').addEventListener('click', copyEmail);
$('#contact-form').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const url = mailUrl(`${f.get('topic')}: ${f.get('name')}`, `${f.get('message')}\n\n${f.get('name')}`);
    if (webMail) window.open(url, '_blank', 'noopener');
    else location.href = url;
    toast('Opening your email');
});

/* ---------- search (Ctrl K) ---------- */

(function palette() {
    const dlg = $('#palette'), input = $('#palette-input'), list = $('#palette-list');
    const go = el => () => el.scrollIntoView({ block: 'start' });
    const items = [
        ...$$('section[id]').map(s => [s.id === 'home' ? 'Home' : $('h2', s).textContent, 'Section', go(s)]),
        ...$$('.paper').map(p => [$('h3', p).textContent.trim(), 'Research', () => { openPaper(p.dataset.scene); p.scrollIntoView({ block: 'center' }); }]),
        ...$$('.stop').map(c => [$('h3', c).textContent, 'Work', () => c.scrollIntoView({ block: 'center' })]),
        ...cards.map(c => [$('h3', c).textContent, 'Project', () => { filterCards('all')(); c.scrollIntoView({ block: 'center' }); }]),
        ['Switch light or dark', 'Action', toggleTheme],
        ['Copy email address', 'Action', copyEmail],
        ['Download CV', 'Action', () => $('.actions .cv-btn').click()]
    ];
    let shown = [], at = 0;
    function mark() {
        $$('li', list).forEach((li, i) => {
            li.setAttribute('aria-selected', i === at);
            if (i === at) { li.scrollIntoView({ block: 'nearest' }); input.setAttribute('aria-activedescendant', li.id); }
        });
    }
    function render() {
        const q = input.value.trim().toLowerCase();
        shown = items.filter(([t, k]) => q.split(/\s+/).every(w => `${t} ${k}`.toLowerCase().includes(w)));
        at = 0;
        list.replaceChildren(...shown.map(([t, k], i) => {
            const li = document.createElement('li'), s = document.createElement('span');
            li.id = 'opt-' + i; li.setAttribute('role', 'option'); li.textContent = t; s.textContent = k; li.append(s);
            li.addEventListener('click', () => pick(i));
            return li;
        }));
        if (!shown.length) {
            const li = document.createElement('li');
            li.textContent = 'Nothing matches that';
            list.append(li);
            input.removeAttribute('aria-activedescendant');
        } else mark();
    }
    function pick(i) {
        if (!shown[i]) return;
        const run = shown[i][2];
        dlg.close();
        run();
    }
    function open() {
        setMenu(false);
        input.value = '';
        dlg.showModal();
        render();
        input.focus();
    }
    $('#open-palette').addEventListener('click', open);
    addEventListener('keydown', e => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); dlg.open ? dlg.close() : open(); }
    });
    input.addEventListener('input', render);
    input.addEventListener('keydown', e => {
        if (!shown.length) return;
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            at = (at + (e.key === 'ArrowDown' ? 1 : -1) + shown.length) % shown.length;
            mark();
        }
        if (e.key === 'Enter') { e.preventDefault(); pick(at); }
    });
    dlg.addEventListener('click', e => e.target === dlg && dlg.close());
})();
