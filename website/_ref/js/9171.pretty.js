(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [9171], {
    5568: (e, t, r) => {
      "use strict";
      r.d(t, {
        T: () => i
      });
      var a = r(32526),
        s = r(99506),
        n = r(56544);
      let i = () => {
        let e = (0, a.usePathname)(),
          t = (0, n.VZ)(e),
          r = /^\/(zh\/)?support\/?$/.test(e),
          [i, o] = (0, s.useState)("");
        return (0, s.useEffect)(() => {
          if (!r) return;
          let e = new URLSearchParams(window.location.search),
            t = new URLSearchParams;
          for (let r of ["ticket", "reply"]) {
            let a = e.get(r);
            a && t.set(r, a)
          }
          o(t.size ? `?${t}` : "")
        }, [r]), {
          ...t,
          otherHref: t.otherHref + (r ? i : "")
        }
      }
    },
    10307: (e, t, r) => {
      "use strict";
      r.d(t, {
        $: () => l
      });
      var a = r(69018),
        s = r(38918),
        n = r(70469),
        i = r(76144);
      let o = (0, s.F)("inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", {
        variants: {
          variant: {
            default: "bg-primary text-primary-foreground hover:bg-primary/90",
            destructive: "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40",
            outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
            secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
            ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
            link: "text-primary underline-offset-4 hover:underline"
          },
          size: {
            default: "h-9 px-4 py-2 has-[>svg]:px-3",
            xs: "h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
            sm: "h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5",
            lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
            icon: "size-9",
            "icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
            "icon-sm": "size-8",
            "icon-lg": "size-10"
          }
        },
        defaultVariants: {
          variant: "default",
          size: "default"
        }
      });

      function l({
        className: e,
        variant: t = "default",
        size: r = "default",
        asChild: s = !1,
        ...c
      }) {
        let d = s ? n.bL : "button";
        return (0, a.jsx)(d, {
          "data-slot": "button",
          "data-variant": t,
          "data-size": r,
          className: (0, i.cn)(o({
            variant: t,
            size: r,
            className: e
          })),
          ...c
        })
      }
    },
    12413: (e, t, r) => {
      Promise.resolve().then(r.bind(r, 46274)), Promise.resolve().then(r.bind(r, 41006)), Promise.resolve().then(r.t.bind(r, 61154, 23)), Promise.resolve().then(r.bind(r, 45811)), Promise.resolve().then(r.bind(r, 43709)), Promise.resolve().then(r.bind(r, 43989)), Promise.resolve().then(r.t.bind(r, 83701, 23)), Promise.resolve().then(r.bind(r, 47439)), Promise.resolve().then(r.t.bind(r, 46294, 23)), Promise.resolve().then(r.bind(r, 84797)), Promise.resolve().then(r.bind(r, 8394)), Promise.resolve().then(r.t.bind(r, 47710, 23)), Promise.resolve().then(r.t.bind(r, 51286, 23)), Promise.resolve().then(r.t.bind(r, 40875, 23)), Promise.resolve().then(r.bind(r, 37193)), Promise.resolve().then(r.t.bind(r, 1389, 23))
    },
    28727: (e, t, r) => {
      "use strict";
      r.d(t, {
        O: () => a,
        y: () => s
      });
      let a = [0, 110, 180, 240],
        s = e => a[Math.min(e, a.length - 1)]
    },
    40875: e => {
      e.exports = {
        grid: "ways_grid__E2ktc",
        stack: "ways_stack__2kQ7V",
        lead: "ways_lead__sJehj",
        side: "ways_side__FGPrf",
        leadArt: "ways_leadArt__SuieH",
        leadImg: "ways_leadImg__Dq6ye",
        sideArt: "ways_sideArt__Oo_JH",
        sideImg: "ways_sideImg__MkN2y",
        leadBody: "ways_leadBody__C4p6Y",
        sideBody: "ways_sideBody__GQjim"
      }
    },
    41006: (e, t, r) => {
      "use strict";
      r.d(t, {
        CompareScroller: () => l
      });
      var a = r(69018),
        s = r(99506),
        n = r(76144),
        i = r(61154),
        o = r.n(i);

      function l({
        children: e,
        label: t
      }) {
        let r = (0, s.useRef)(null),
          [i, c] = (0, s.useState)({
            start: !1,
            end: !1
          }),
          d = (0, s.useCallback)(() => {
            let e = r.current;
            if (!e) return;
            let t = e.scrollWidth - e.clientWidth;
            c({
              start: e.scrollLeft > 1,
              end: t > 1 && e.scrollLeft < t - 1
            })
          }, []);
        return (0, s.useEffect)(() => {
          let e = r.current;
          if (!e) return;
          d(), e.addEventListener("scroll", d, {
            passive: !0
          });
          let t = new ResizeObserver(d);
          return t.observe(e), () => {
            e.removeEventListener("scroll", d), t.disconnect()
          }
        }, [d]), (0, a.jsx)("div", {
          className: (0, n.cn)(o().frame, i.start && o().fadeStart, i.end && o().fadeEnd),
          children: (0, a.jsx)("section", {
            ref: r,
            className: o().scroller,
            tabIndex: 0,
            "aria-label": t,
            children: e
          })
        })
      }
    },
    43709: (e, t, r) => {
      "use strict";
      r.d(t, {
        Fanout: () => eu
      });
      var a = r(69018),
        s = r(99506);
      let n = "hypitHomeMediaReady";
      var i = r(76144);

      function o(e) {
        return `/conveyor/${e}?v=22dcbbb2`
      }

      function l(e) {
        return o(`sprites/${e}.avif`)
      }
      let c = [
          ["srcA-0", "outA-1", "outA-2", "outA-3"],
          ["srcB-0", "outB-1", "outB-2", "outB-3"],
          ["srcC-0", "outC-1", "outC-2", "outC-3"]
        ],
        d = c.flat(),
        u = new Map(c.flatMap((e, t) => e.map(e => [e, t])));
      var h = r(48926),
        p = r.n(h);
      let m = JSON.parse('{"width":2900,"height":1631,"phone":{"bottom":1332,"w":272,"h":472,"screen":{"x":7,"y":7,"w":258,"h":458,"r":21}},"pillarX":[690,920],"cutL":695,"cutR":887,"belt":{"left":{"x0":145,"x1":694,"top":[1324.048583984375,1286],"bot":[1338.86865234375,1338.0103759765625]},"right":{"x0":887,"x1":1922,"top":[1286,1304.9547119140625],"bot":[1338.9854736328125,1357.59423828125]}},"mouth":[{"x0":1936,"x1":2190,"cx":2063,"yLip":1145,"yTop":1134,"yBot":1289,"floor":1434},{"x0":2268,"x1":2478,"cx":2373,"yLip":1173,"yTop":1164,"yBot":1289,"floor":1473},{"x0":2545,"x1":2770,"cx":2657.5,"yLip":1204,"yTop":1163,"yBot":1211,"floor":1516}],"joint":{"L":{"elbow":[257.0242778119238,454.32114320835893],"wrist":[438.4953405017921,599.1935483870968],"tip":[440.91747572815535,791],"shoulder":[55,175]},"R":{"elbow":[2521.670977443609,439.17323308270676],"wrist":[2324.646611779607,586.692843571881],"tip":[2326.8903394255876,789],"shoulder":[2703,237]}},"frames":{"armL-base":{"x":0,"y":98,"w":309,"h":403},"armL-fore":{"x":209,"y":392,"w":313,"h":259},"armL-grip":{"x":389,"y":615,"w":181,"h":181},"armR-base":{"x":2473,"y":0,"w":426,"h":486},"armR-fore":{"x":2240,"y":376,"w":333,"h":261},"armR-grip":{"x":2190,"y":602,"w":184,"h":193},"phone":{"x":0,"y":0,"w":272,"h":472},"pillar":{"x":692,"y":835,"w":194,"h":601},"box1":{"x":1936,"y":1134,"w":255,"h":326},"box2":{"x":2268,"y":1164,"w":211,"h":336},"box3":{"x":2545,"y":1157,"w":226,"h":372},"plate":{"x":0,"y":0,"w":2900,"h":1631},"belt-left":{"x":187,"y":1287,"w":466,"h":51},"belt-right":{"x":929,"y":1286,"w":952,"h":52}}}'),
        f = 180 / Math.PI,
        g = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1]),
        x = e => {
          let t = m.joint[e],
            r = m.frames[`arm${e}-grip`],
            a = [r.x + r.w / 2, r.y + r.h / 2];
          return {
            L2: g(t.elbow, t.wrist),
            L3: g(t.wrist, a),
            a2: Math.atan2(t.wrist[1] - t.elbow[1], t.wrist[0] - t.elbow[0]),
            a3: Math.atan2(a[1] - t.wrist[1], a[0] - t.wrist[0]),
            ex0: t.elbow[0],
            ey0: t.elbow[1],
            wx0: t.wrist[0],
            wy0: t.wrist[1],
            eoff: t.elbow[0] - t.shoulder[0],
            gcx: a[0],
            gcy: a[1],
            dgx: a[0] - t.wrist[0],
            dgy: a[1] - t.wrist[1],
            side: Math.sign(t.elbow[0] - t.wrist[0]),
            dxMin: "R" === e ? -980 : -700,
            dxMax: 380 * ("R" === e),
            lead: "R" === e ? 90 : -90,
            flip: "R" === e ? 1 : -1
          }
        },
        _ = {
          L: x("L"),
          R: x("R")
        },
        v = 387,
        b = Math.ceil(451 / 360),
        w = 921 / 288,
        y = 841 / 288,
        $ = e => 791 + y * e + 80 * (1 - Math.exp(-e / 30)),
        k = 921 / 16,
        M = 921 / 16 * 6,
        L = 791 - 921 / 16 * 6,
        j = 921 / 16 * 6 / 144,
        R = 1332 - m.phone.h - 74,
        N = (e, t) => [Math.round(120 * e), Math.round(120 * t)],
        E = {
          reach: N(0, .089),
          aim: N(.089, .167),
          close: N(.167, .244),
          lift: N(.244, .367),
          swing: N(.244, .578),
          open: N(.578, .644),
          fall: N(.644, .822),
          back: N(.822, 1)
        },
        A = [77, 120],
        I = 1712,
        S = 120,
        z = {
          up: [9, 40],
          idle: [40, 120],
          out: [120, 216],
          grab: [216, 256],
          back: [256, 320],
          down: [320, 360]
        },
        C = [z.idle[0] + 16, z.idle[0] + 56],
        P = 349,
        T = e => Math.max(0, Math.min(1, e)),
        B = (e, t, r) => T((e - t) / (r - t)),
        H = e => e * e * (3 - 2 * e),
        O = (e, t, r) => e + (t - e) * r,
        V = (e, t) => H(B(e, t[0], t[1])),
        U = m.frames.phone,
        D = ["A", "B", "C"],
        F = 152 + 360 * b,
        W = 1080,
        G = 872 + z.down[0];

      function q(e) {
        return e < F ? e : F + (e - F) % W
      }
      let X = (e, t, r = !1) => {
          let a, s, n;
          return e < E.close[1] ? (a = $(288 + e), s = O(R - 46, R, V(e, E.reach)), n = 1 - H(B(e, E.close[0], E.close[1]))) : e < E.swing[1] ? (a = O($(288 + E.close[1]), t.cx, V(e, E.swing)), s = O(R, 400, V(e, E.lift)), n = 0) : e < E.fall[1] ? (a = r ? t.cx : O(t.cx, I, V(e, A)), s = 400, n = H(B(e, E.open[0], E.open[1]))) : (a = r ? t.cx : O(t.cx, I, V(e, A)), s = O(400, R - 46, V(e, E.back)), n = 1), {
            tx: a,
            ty: s,
            open: n,
            box: t,
            q: e,
            live: !0
          }
        },
        J = Math.ceil(832 / 360),
        Y = (e, t, r, a) => {
          let s, n, i, o, l = (n = t - (s = _[e]).dgx, i = r - s.dgy, o = Math.sqrt(Math.max(s.L2 * s.L2 - (i - s.ey0) ** 2, 1)), ((e, t, r, a) => {
              let s = _[e],
                n = s.ex0 + a,
                i = s.ey0,
                o = t - n,
                l = r - i,
                c = Math.hypot(o, l),
                d = s.L2 + s.L3 - .5,
                u = Math.abs(s.L2 - s.L3) + .5;
              if (c > d) {
                let e = d / c;
                o *= e, l *= e, c = d
              }
              if (c < u) {
                let e = u / c;
                o *= e, l *= e, c = u
              }
              let h = (s.L2 * s.L2 - s.L3 * s.L3 + c * c) / (2 * c),
                p = Math.sqrt(Math.max(s.L2 * s.L2 - h * h, 0)),
                m = o / c,
                g = l / c,
                x = n + h * m - s.flip * p * g,
                v = i + h * g + s.flip * p * m;
              return {
                dx: a,
                ex: n,
                ey: i,
                wx: x,
                wy: v,
                gripX: n + o,
                gripY: i + l,
                rot2: (Math.atan2(v - i, x - n) - s.a2) * f,
                rot3: (Math.atan2(r - v, t - x) - s.a3) * f
              }
            })(e, t, r, Math.max(s.dxMin, Math.min(s.dxMax, n - s.ex0 + s.side * o)))),
            c = m.joint[e];
          return {
            dx: l.dx,
            rot2: l.rot2,
            rot3: l.rot3,
            gx: l.wx - c.wrist[0],
            gy: l.wy - c.wrist[1],
            open: a
          }
        },
        Q = (e, t, r) => {
          let a = `out${D[t]}-${e+1}`,
            s = m.mouth[e],
            n = r - 288;
          if (n < E.close[1]) {
            let e = $(r),
              t = .67 + (1 - .67) * H(B(e, 791, 921));
            return {
              clip: a,
              cx: e,
              top: 1332 - U.h,
              scale: t,
              opacity: 1,
              clipL: m.cutR,
              shadow: {
                cx: e,
                k: t,
                clipL: m.cutR
              },
              videoAge: r
            }
          }
          let i = X(n, s),
            o = i.ty + 74;
          if (n < E.fall[0]) return {
            clip: a,
            cx: i.tx,
            top: o,
            scale: 1,
            opacity: 1,
            videoAge: r
          };
          let l = s.floor - 6,
            c = B(n, E.fall[0], E.fall[1]),
            d = 1 - (1 - .7) * c,
            u = O(o, i.box.yLip + 0 - U.h * (1 - .7), c * c);
          return {
            clip: a,
            cx: s.cx,
            top: u,
            scale: d,
            opacity: 1 - H(B(c, .42, 1)),
            clipBelow: l,
            videoAge: r
          }
        },
        Z = Math.ceil((424 + v) / 360);

      function K(e) {
        let t, r, a = e - 152,
          s = a < 0,
          n = T(e / 152),
          i = s ? 360 : (a % 360 + 360) % 360,
          o = Math.floor(a / 360),
          l = (Math.max(0, o) % 3 + 3) % 3,
          c = (Math.max(0, o + 1) % 3 + 3) % 3;
        s ? (t = O(-150, L, H(B(n, 0, .74))), r = O(600, 720, H(B(n, .52, .94)))) : i < z.up[1] ? (t = L, r = O(720, 600, V(i, z.up))) : i < z.idle[1] ? (t = L, r = 600 + Math.sin(Math.PI * B(i, C[0], C[1])) ** 2 * 10) : i < z.grab[1] ? (t = O(L, -150, V(i, z.out)), r = 600) : i < z.back[1] ? (t = O(-150, L, V(i, z.back)), r = 600) : (t = L, r = O(600, 720, V(i, [z.down[0], P])));
        let d = e => e < 0 ? 0 : 152 + 360 * e + z.grab[0],
          u = [],
          h = L + j * i;
        if (a >= 0 && i < 144) {
          let t = 1 - (1 - .67) * H(B(h, 661, 791));
          u.push({
            clip: `src${D[l]}-0`,
            cx: h,
            top: 1332 - U.h,
            scale: t,
            opacity: 1,
            clipR: m.cutL,
            shadow: {
              cx: h,
              k: t,
              clipR: m.cutL
            },
            videoAge: e - d(o - 1)
          })
        }
        for (let t = o - Z; t <= o + 1; t++) {
          if (t < 0) continue;
          let r = (t % 3 + 3) % 3;
          for (let a = 0; a < 3; a++) {
            let s = 152 + 360 * t + 184 + 120 * a;
            e < s || e >= s + v || u.push(Q(a, r, e - s))
          }
        }
        let p = s ? n >= .94 : i >= P;
        (s || i >= z.grab[0]) && u.push({
          clip: `src${D[c]}-0`,
          cx: t,
          top: p ? O(794, 1332 - U.h, B(i, P, 360) ** 2) : r + 74,
          scale: 1,
          opacity: B(i, z.grab[0], z.grab[1]),
          videoAge: e - d(o)
        });
        let f = (e => {
          var t;
          let r, a = Math.floor(e / 360),
            s = -1 / 0,
            n = 1 / 0,
            i = 2,
            o = Math.max(0, a - J);
          for (let t = o; t <= a + 1; t++)
            for (let r = 0; r < 3; r++) {
              let a = 360 * t + 184 + 120 * r + 288;
              if (e >= a && e < a + 120) return X(e - a, m.mouth[r], 2 === r && false);
              a + 120 <= e && a + 120 > s && (s = a + 120, i = r), a > e && (n = Math.min(n, a))
            }
          let l = Number.isFinite(s),
            c = l ? s : -152,
            d = l ? m.mouth[i].cx : I,
            u = n - c;
          return t = u > 0 && Number.isFinite(u) ? (e - c) / u : 0, {
            tx: O(d, I, H(B(r = T(t), 0, .32))) - 52 * ((e, t = .22) => {
              let r = (e - .3) / t;
              return r <= 0 || r >= 1 ? 0 : r < .18 ? H(r / .18) : r < .44 ? 1 : 1 - H((r - .44) / .56)
            })(r),
            ty: R - 46 + 11 * ((e, t = .3) => {
              let r = (e - .66) / t;
              return r <= 0 || r >= 1 ? 0 : Math.sin(Math.PI * r) ** 2
            })(r),
            open: 0,
            box: m.mouth[0],
            q: -1,
            live: !1
          }
        })(a);
        return {
          slatLeft: j * e % k,
          slatRight: w * e % k,
          phones: u,
          armL: Y("L", t, r, 0),
          armR: Y("R", f.tx, f.ty, f.open)
        }
      }
      let ee = m.frames.phone,
        et = m.phone.screen,
        er = m.frames["belt-left"],
        ea = m.frames["belt-right"],
        es = new Map(d.map((e, t) => [e, t])),
        en = k * Math.cos(6.8 * Math.PI / 180),
        ei = `repeating-linear-gradient(96.8deg,
  rgba(255,255,255,0) 0px, rgba(255,255,255,0.13) 3px, rgba(255,255,255,0) 9px,
  rgba(0,0,0,0) ${en-8}px, rgba(0,0,0,0.16) ${en-3}px,
  rgba(0,0,0,0) ${en}px)`,
        eo = 8 + 4 * d.length;

      function el({
        onMediaReady: e,
        onUnavailable: t
      }) {
        let r = (0, s.useRef)(null),
          n = (0, s.useRef)(e);
        n.current = e;
        let i = (0, s.useRef)(t);
        i.current = t, (0, s.useEffect)(() => {
          let e = r.current;
          if (!e) return;
          let t = function(e) {
            let t = t => e.querySelector(`[data-n="${t}"]`),
              r = t("slat-left"),
              a = t("slat-right");
            if (!r || !a) return null;
            let s = {},
              n = 2;
            for (let e of ["L", "R"])
              for (let r of ["base", "fore", "grip"]) {
                let a = t(`arm-${e}${r}`);
                if (!a) return null;
                s[`${e}${r}`] = a, n += 1
              }
            let i = [];
            for (let e of d) {
              let r = t(`phone-${e}`),
                a = t(`shadow-${e}`),
                s = t(`video-${e}`),
                o = t(`canvas-${e}`);
              if (!r || !a || !s || !o) return null;
              let l = o.getContext("2d");
              if (!l) return null;
              i.push({
                root: r,
                shadow: a,
                video: s,
                canvas: o,
                ctx: l
              }), n += 4
            }
            return n === eo ? {
              slatLeft: r,
              slatRight: a,
              arms: s,
              slots: i
            } : null
          }(e);
          if (!t) return void i.current();
          let a = [],
            s = () => {
              let t = e.clientWidth;
              t > 0 && e.style.setProperty("--conveyor-k", String(t / m.width))
            };
          s();
          let l = new ResizeObserver(s);
          l.observe(e), a.push(() => l.disconnect());
          let c = new Uint8Array(d.length),
            u = new Uint8Array(d.length),
            h = (e, r) => {
              t.arms[`${e}base`].style.transform = `translateX(${r.dx}px)`, t.arms[`${e}fore`].style.transform = `translateX(${r.dx}px) rotate(${r.rot2}deg)`, t.arms[`${e}grip`].style.transform = `translate(${r.gx}px, ${r.gy}px) rotate(${r.rot3}deg) scaleX(${1+.2*r.open})`
            },
            p = (e, t) => {
              let r = e.buffered;
              for (let e = 0; e < r.length; e += 1)
                if (t >= r.start(e) && t <= r.end(e)) return !0;
              return !1
            },
            f = e => {
              e.root.style.visibility = "hidden", e.shadow.style.visibility = "hidden", e.video.paused || e.video.pause()
            },
            g = (e, t, r) => {
              let a = e.root,
                s = e => ee.w / 2 + (e - t.cx) / t.scale,
                n = null == t.clipBelow ? 0 : Math.max(0, ee.h - (t.clipBelow - t.top - ee.h * (1 - t.scale)) / t.scale),
                i = null == t.clipR ? 0 : Math.max(0, ee.w - s(t.clipR)),
                o = null == t.clipL ? 0 : Math.max(0, s(t.clipL));
              a.style.transform = `translate(${t.cx-ee.w/2}px, ${t.top}px) scale(${t.scale})`, a.style.opacity = String(t.opacity), a.style.clipPath = n || i || o ? `inset(0px ${i}px ${n}px ${o}px)` : "none", a.style.visibility = "visible";
              let l = e.shadow,
                c = t.shadow;
              if (c) {
                let e = c.cx - ee.w / 2 - 14,
                  t = ee.w + 28,
                  r = null == c.clipR ? 0 : Math.max(0, e + t - c.clipR),
                  a = null == c.clipL ? 0 : Math.max(0, c.clipL - e);
                a + r >= t ? l.style.visibility = "hidden" : (l.style.transform = `translate(${e}px, 1306px)`, l.style.opacity = String(c.k), l.style.clipPath = a || r ? `inset(0px ${r}px 0px ${a}px)` : "none", l.style.visibility = "visible")
              } else l.style.visibility = "hidden";
              r && (((e, t) => {
                if (!e.src) return;
                let r = Math.max(0, t) / 60;
                if (e.paused) {
                  p(e, r) && (e.currentTime = r), e.play().catch(() => {});
                  return
                }
                Math.abs(e.currentTime - r) > .5 && p(e, r) && (e.currentTime = r)
              })(e.video, t.videoAge), (e => {
                let {
                  video: t,
                  canvas: r,
                  ctx: a
                } = e;
                if (t.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
                let s = t.videoWidth,
                  n = t.videoHeight;
                s && n && ((r.width !== s || r.height !== n) && (r.width = s, r.height = n), a.drawImage(t, 0, 0))
              })(e))
            },
            x = !1,
            _ = (r, a) => {
              if (!x) try {
                let s = K(r);
                for (let n of (e.dataset.frame = String(Math.floor(r)), t.slatLeft.style.transform = `translateX(${s.slatLeft}px)`, t.slatRight.style.transform = `translateX(${s.slatRight}px)`, h("L", s.armL), h("R", s.armR), c.fill(0), s.phones)) {
                  let e = es.get(n.clip);
                  void 0 !== e && (c[e] = 1, g(t.slots[e], n, a))
                }
                for (let e = 0; e < c.length; e += 1) !c[e] && u[e] && f(t.slots[e]);
                u.set(c)
              } catch (e) {
                x = !0, console.error("conveyor: falling back to the pre-rendered clips", e), i.current()
              }
            };
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return _(G, !1), n.current(), () => {
            for (let e of a) e()
          };
          let v = e => {
            for (let r of e) {
              let e = es.get(r);
              if (void 0 === e) continue;
              let a = t.slots[e].video;
              !a.src && (a.src = o(`screens/${r}@1x.mp4`), a.preload = "auto", a.load())
            }
          };
          v(K(G).phones.map(e => e.clip));
          let b = 0,
            w = 0,
            y = 0,
            $ = !1,
            k = () => {
              y = requestAnimationFrame(k), _(q(G + (w = Math.max(0, (performance.now() - b) * 60 / 1e3))), !0)
            };
          _(G, !1);
          let M = {
              onScreen: !0,
              tabOpen: !document.hidden
            },
            L = !0,
            j = () => (e => {
              if (e !== $)
                if ($ = e, e) b = performance.now() - 1e3 * w / 60, y = requestAnimationFrame(k);
                else
                  for (let e of (cancelAnimationFrame(y), y = 0, t.slots)) e.video.paused || e.video.pause()
            })(!L && M.onScreen && M.tabOpen),
            R = (window.requestIdleCallback ?? (e => setTimeout(e, 0)))(() => {
              L = !1, j()
            }, {
              timeout: 800
            });
          a.push(() => {
            (window.cancelIdleCallback ?? window.clearTimeout)(R)
          });
          let N = !1,
            E = [],
            A = [],
            I = () => {
              if (N) return;
              N = !0, n.current();
              let e = window.requestIdleCallback ?? (e => setTimeout(e, 0));
              for (let [t, r] of
                function() {
                  let e = new Map;
                  for (let t = 0; t < W && e.size < d.length; t += 1)
                    for (let r of K(q(G + t)).phones) e.has(r.clip) || e.set(r.clip, t);
                  let t = new Map;
                  for (let [r, a] of e) {
                    let e = t.get(a);
                    e ? e.push(r) : t.set(a, [r])
                  }
                  return [...t].sort((e, t) => e[0] - t[0])
                }()) {
                if (0 === t) continue;
                let a = Math.max(0, 1e3 * t / 60 - 2500 - 1500 - 1e3 * w / 60);
                A.push(window.setTimeout(() => {
                  E.push(e(() => v(r), {
                    timeout: 1500
                  }))
                }, a))
              }
            },
            S = t.slots[es.get("srcA-0") ?? 0].video;
          S.addEventListener("canplay", I, {
            once: !0
          });
          let z = window.setTimeout(I, 2500);
          a.push(() => {
            for (let e of (window.clearTimeout(z), S.removeEventListener("canplay", I), A)) window.clearTimeout(e);
            A = [];
            let e = window.cancelIdleCallback ?? window.clearTimeout;
            for (let t of E) e(t);
            E = []
          });
          let C = new IntersectionObserver(e => {
            M.onScreen = e.some(e => e.isIntersecting), j()
          }, {
            rootMargin: "200px"
          });
          C.observe(e);
          let P = () => {
            M.tabOpen = !document.hidden, j()
          };
          return document.addEventListener("visibilitychange", P), a.push(() => {
            C.disconnect(), document.removeEventListener("visibilitychange", P), cancelAnimationFrame(y)
          }), () => {
            for (let e of a) e()
          }
        }, []);
        let c = e => {
          let t = m.frames[e];
          return {
            left: t.x,
            top: t.y,
            width: t.w,
            height: t.h
          }
        };
        return (0, a.jsx)("div", {
          className: p().host,
          ref: r,
          children: (0, a.jsxs)("div", {
            className: p().stage,
            children: [(0, a.jsx)("img", {
              className: p().sprite,
              src: l("plate"),
              alt: "",
              style: {
                left: 0,
                top: 0,
                width: m.width,
                height: m.height
              },
              onError: () => i.current()
            }), [
              ["belt-left", er, "slat-left"],
              ["belt-right", ea, "slat-right"]
            ].map(([e, t, r]) => (0, a.jsx)("div", {
              className: p().beltMask,
              style: {
                ...c(e),
                maskImage: `url(${l(e)})`,
                WebkitMaskImage: `url(${l(e)})`
              },
              children: (0, a.jsx)("div", {
                className: p().beltTexture,
                "data-n": r,
                style: {
                  left: -k,
                  width: t.w + 2 * k,
                  height: t.h,
                  backgroundImage: ei
                }
              })
            }, e)), d.map(e => (0, a.jsxs)("div", {
              children: [(0, a.jsx)("div", {
                className: p().shadow,
                "data-n": `shadow-${e}`
              }), (0, a.jsxs)("div", {
                className: p().phone,
                "data-n": `phone-${e}`,
                children: [(0, a.jsx)("img", {
                  className: p().phoneArt,
                  src: l("phone"),
                  alt: ""
                }), (0, a.jsxs)("div", {
                  className: p().screen,
                  style: {
                    left: et.x,
                    top: et.y,
                    width: et.w,
                    height: et.h,
                    borderRadius: et.r
                  },
                  children: [(0, a.jsx)("video", {
                    "data-n": `video-${e}`,
                    muted: !0,
                    playsInline: !0,
                    preload: "none",
                    disablePictureInPicture: !0,
                    "data-group": u.get(e)
                  }), (0, a.jsx)("canvas", {
                    "data-n": `canvas-${e}`
                  })]
                })]
              })]
            }, e)), (0, a.jsx)("img", {
              className: p().sprite,
              src: l("pillar"),
              alt: "",
              style: c("pillar")
            }), [1, 2, 3].map(e => (0, a.jsx)("img", {
              className: p().sprite,
              src: l(`box${e}`),
              alt: "",
              style: c(`box${e}`)
            }, e)), ["L", "R"].map(e => ["base", "fore", "grip"].map(t => {
              let r = m.frames[`arm${e}-${t}`],
                s = "fore" === t ? m.joint[e].elbow : m.joint[e].wrist;
              return (0, a.jsx)("img", {
                className: `${p().sprite} ${p().mover}`,
                src: l(`arm${e}-${t}`),
                alt: "",
                "data-n": `arm-${e}${t}`,
                style: {
                  ...c(`arm${e}-${t}`),
                  transformOrigin: "base" === t ? void 0 : `${s[0]-r.x}px ${s[1]-r.y}px`
                }
              }, `${e}${t}`)
            }))]
          })
        })
      }
      var ec = r(68512),
        ed = r.n(ec);

      function eu() {
        let e = (0, s.useCallback)(() => {
            "true" !== document.documentElement.dataset[n] && (document.documentElement.dataset[n] = "true", window.dispatchEvent(new Event("hypit:home-media-ready")))
          }, []),
          [t, r] = (0, s.useState)(!1);
        return (0, a.jsx)("section", {
          className: ed().fanout,
          "aria-hidden": "true",
          children: (0, a.jsx)("div", {
            className: ed().wrap,
            children: (0, a.jsx)("figure", {
              className: ed().art,
              children: (0, a.jsx)("div", {
                className: (0, i.cn)(ed().frame, !t && ed().frameScene),
                children: t ? (0, a.jsx)("img", {
                  src: "/video/conveyor-poster.png?v=c32221b3",
                  alt: "",
                  className: ed().poster,
                  decoding: "async"
                }) : (0, a.jsx)(el, {
                  onMediaReady: e,
                  onUnavailable: () => r(!0)
                })
              })
            })
          })
        })
      }
    },
    43989: (e, t, r) => {
      "use strict";
      r.d(t, {
        GithubStarButton: () => h
      });
      var a = r(69018),
        s = r(99506),
        n = r(71912),
        i = r(86740),
        o = r(56544);
      let [l, c] = new URL(i.rl).pathname.slice(1).split("/"), d = `https://api.github.com/search/repositories?q=repo:${l}/${c}`, u = "hypit.stars";

      function h({
        label: e,
        lang: t,
        className: r
      }) {
        let [l, c] = (0, s.useState)(null);
        return (0, s.useEffect)(() => {
          c(function() {
            try {
              let e = Number(sessionStorage.getItem(u));
              return Number.isFinite(e) && e > 0 ? e : null
            } catch {
              return null
            }
          }());
          let e = null,
            t = async () => {
              if ("visible" === document.visibilityState) {
                e?.abort(), e = new AbortController;
                try {
                  let t = await fetch(d, {
                    cache: "no-store",
                    signal: e.signal,
                    headers: {
                      Accept: "application/vnd.github+json"
                    }
                  });
                  if (!t.ok) return;
                  let r = (await t.json())?.items?.[0]?.stargazers_count;
                  if ("number" != typeof r) return;
                  c(r);
                  try {
                    sessionStorage.setItem(u, String(r))
                  } catch {}
                } catch {}
              }
            };
          t();
          let r = window.setInterval(t, 6e4);
          return document.addEventListener("visibilitychange", t), () => {
            e?.abort(), clearInterval(r), document.removeEventListener("visibilitychange", t)
          }
        }, []), (0, a.jsxs)("a", {
          href: i.rl,
          ...(0, o.qn)(i.rl),
          className: r,
          children: [(0, a.jsx)(n.Nb, {
            className: "block size-[18px] shrink-0"
          }), (0, a.jsx)("span", {
            children: e
          }), null !== l && (0, a.jsx)("span", {
            className: "-my-1 ml-0.5 rounded-full bg-surface px-2 py-0.5 font-medium text-[13px] tabular-nums text-ink",
            title: l.toLocaleString("zh" === t ? "zh-CN" : "en-US"),
            children: new Intl.NumberFormat("zh" === t ? "zh-CN" : "en-US", {
              notation: "compact",
              maximumFractionDigits: 1
            }).format(l)
          })]
        })
      }
    },
    45811: (e, t, r) => {
      "use strict";
      r.d(t, {
        DemoSection: () => h
      });
      var a = r(69018),
        s = r(99506),
        n = r(4937),
        i = r(71912),
        o = r(28027),
        l = r(79321),
        c = r(5568),
        d = r(76144),
        u = r(84797);

      function h() {
        let {
          t: e,
          isZh: t
        } = (0, c.T)(), [r, i] = (0, s.useState)(0), h = (0, s.useRef)(null), [m, f] = (0, s.useState)(!1), [g, x] = (0, s.useState)(!1);
        (0, s.useEffect)(() => {
          let e = h.current;
          if (!e) return;
          if ("u" < typeof IntersectionObserver) {
            f(!0), x(!0);
            return
          }
          let t = new IntersectionObserver(([e]) => {
              e.isIntersecting && (f(!0), t.disconnect())
            }, {
              rootMargin: "50% 0px"
            }),
            r = new IntersectionObserver(([e]) => x(e.isIntersecting));
          return t.observe(e), r.observe(e), () => {
            t.disconnect(), r.disconnect()
          }
        }, []);
        let _ = e => i(t => (t + e + 3) % 3),
          v = (0, s.useCallback)(() => {
            (0, o.vo)([l.n.interview.fullVideo, l.n.podcast.fullVideo])
          }, []),
          b = [(0, a.jsx)(n.ReferenceVideoDemo, {
            demo: "ranking",
            active: g,
            showHeading: !1,
            isZh: t,
            onEnded: () => _(1),
            onPlaying: v
          }, "ranking"), (0, a.jsx)(n.ReferenceVideoDemo, {
            demo: "interview",
            active: g,
            showHeading: !1,
            isZh: t,
            onEnded: () => _(1)
          }, "interview"), (0, a.jsx)(n.ReferenceVideoDemo, {
            demo: "podcast",
            active: g,
            showHeading: !1,
            isZh: t,
            onEnded: () => _(1)
          }, "podcast")];
        return (0, a.jsxs)("section", {
          className: "page-shell pt-11",
          children: [(0, a.jsxs)(u.Reveal, {
            as: "header",
            className: "text-center",
            children: [(0, a.jsx)("h2", {
              className: "section-title",
              children: e.demo.title
            }), (0, a.jsx)("p", {
              className: "mx-auto mt-2.5 max-w-[920px] text-lede text-muted-ink",
              children: e.demo.lede
            })]
          }), (0, a.jsxs)("div", {
            ref: h,
            className: "mt-7 flex items-center gap-4",
            children: [(0, a.jsx)(p, {
              dir: "prev",
              label: e.demo.prev,
              onClick: () => _(-1)
            }), (0, a.jsx)("div", {
              className: (0, d.cn)("demo-frame svml-demo min-w-0 flex-1 animate-hy-fade", !m && "min-h-[720px]"),
              "aria-busy": !m,
              children: m ? b[r % b.length] : null
            }, r % b.length), (0, a.jsx)(p, {
              dir: "next",
              label: e.demo.next,
              onClick: () => _(1)
            })]
          })]
        })
      }

      function p({
        dir: e,
        label: t,
        onClick: r
      }) {
        return (0, a.jsx)("button", {
          type: "button",
          "aria-label": t,
          onClick: r,
          className: (0, d.cn)("grid h-11 w-10 shrink-0 cursor-pointer place-items-center rounded-md bg-paper text-ink", "shadow-[inset_0_0_0_1px_var(--line-soft)] transition-[box-shadow,color] duration-[var(--dur)]", "hover:text-brand hover:shadow-[inset_0_0_0_1px_var(--accent)]", "max-tablet:hidden"),
          children: (0, a.jsx)(i.Ek, {
            dir: e
          })
        })
      }
    },
    46274: (e, t, r) => {
      "use strict";
      r.d(t, {
        ApiAccessLink: () => n
      });
      var a = r(69018),
        s = r(90009);

      function n({
        lang: e,
        label: t,
        className: r
      }) {
        let {
          status: i
        } = (0, s.wV)(), o = "zh" === e ? "/zh/account?pane=api" : "/account?pane=api", l = "signed-in" === i ? o : `${"zh"===e?"/zh/login":"/login"}?return=${encodeURIComponent(o)}`;
        return (0, a.jsx)("a", {
          href: l,
          className: r,
          children: (0, a.jsx)("span", {
            children: t
          })
        })
      }
    },
    46294: e => {
      e.exports = {
        reveal: "reveal_reveal__OrW_A",
        "hero-rise": "reveal_hero-rise__pkS3a"
      }
    },
    48926: e => {
      e.exports = {
        host: "conveyor_host__kglxi",
        stage: "conveyor_stage__mg7n_",
        sprite: "conveyor_sprite__uYxG2",
        mover: "conveyor_mover__tThVM",
        beltMask: "conveyor_beltMask__dbCMb",
        beltTexture: "conveyor_beltTexture__aSaMQ",
        phone: "conveyor_phone__qJ7JW",
        phoneArt: "conveyor_phoneArt__umbEe",
        screen: "conveyor_screen__vg6DX",
        shadow: "conveyor_shadow__8skFP"
      }
    },
    51286: e => {
      e.exports = {
        section: "trusted_section__DR0AQ",
        title: "trusted_title__M869j",
        viewport: "trusted_viewport__FCYDD",
        track: "trusted_track__PiUm9",
        "trusted-drift": "trusted_trusted-drift__LG4Ok",
        item: "trusted_item__05AdF",
        logo: "trusted_logo__M9sA2"
      }
    },
    61154: e => {
      e.exports = {
        frame: "compare_frame__IHVMu",
        fadeStart: "compare_fadeStart__v3A6K",
        fadeEnd: "compare_fadeEnd__7IIab",
        scroller: "compare_scroller__B5IH2",
        table: "compare_table__Ogxzz",
        colLabel: "compare_colLabel__gD7Vp",
        colUs: "compare_colUs__59hWk",
        colRival: "compare_colRival___92p5",
        headLabel: "compare_headLabel__sAGiC",
        headUs: "compare_headUs__ny_AA",
        headRival: "compare_headRival__lOojB",
        us: "compare_us__wUsVP",
        rowHead: "compare_rowHead__MdkEy",
        cell: "compare_cell__h2nUg",
        usInner: "compare_usInner__eIiWO",
        tick: "compare_tick__P0Z5T",
        hypitMark: "compare_hypitMark__rC_PD",
        rivalMark: "compare_rivalMark__iJsEF",
        cards: "compare_cards__AtGwd",
        card: "compare_card__AxC1r",
        cardUs: "compare_cardUs__BG43u",
        cardHead: "compare_cardHead__mAhug",
        cardRows: "compare_cardRows__QU_7n",
        cardRow: "compare_cardRow__hPs0O",
        cardTerm: "compare_cardTerm__weQtR",
        cardValue: "compare_cardValue__JcEL2"
      }
    },
    68512: e => {
      e.exports = {
        wrap: "fanout_wrap__8BXmV",
        fanout: "fanout_fanout__2C3IL",
        art: "fanout_art__RHXEA",
        "fanout-rise": "fanout_fanout-rise__SODV0",
        frame: "fanout_frame___VEya",
        frameScene: "fanout_frameScene__EZxGY",
        clip: "fanout_clip__YRR1B",
        clipLoop: "fanout_clipLoop___nTWQ",
        isSpent: "fanout_isSpent__BJ6LA",
        isLive: "fanout_isLive__AHlgP",
        poster: "fanout_poster__O7YGM"
      }
    },
    83701: e => {
      e.exports = {
        layer: "hero-blend_layer__88nWy",
        ghost: "hero-blend_ghost___VB8n",
        ink: "hero-blend_ink__4I5sh"
      }
    },
    84797: (e, t, r) => {
      "use strict";
      r.r(t), r.d(t, {
        Reveal: () => l,
        STAGGER: () => i.O,
        stagger: () => i.y
      });
      var a = r(69018),
        s = r(99506),
        n = r(76144),
        i = r(28727);
      let o = s.useLayoutEffect;

      function l({
        delay: e = 0,
        as: t = "div",
        className: r,
        children: i
      }) {
        let c = (0, s.useRef)(null),
          [d, u] = (0, s.useState)("idle");
        return o(() => {
          let e = c.current;
          if (e && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            if (e.getBoundingClientRect().top < .9 * window.innerHeight) return void u("playing");
            u("waiting")
          }
        }, []), (0, s.useEffect)(() => {
          if ("waiting" !== d) return;
          let e = c.current;
          if (!e) return;
          let t = new IntersectionObserver(([e]) => {
            e.isIntersecting && (t.disconnect(), u("playing"))
          }, {
            threshold: .2
          });
          return t.observe(e), () => t.disconnect()
        }, [d]), (0, a.jsx)(t, {
          ref: c,
          className: (0, n.cn)("waiting" === d && "hy-lift-wait", "playing" === d && "animate-hy-lift", r),
          style: "playing" === d && e ? {
            "--d": `${e}ms`
          } : void 0,
          children: i
        })
      }
    },
    86740: (e, t, r) => {
      "use strict";
      r.d(t, {
        $K: () => h,
        GN: () => n,
        K_: () => l,
        k8: () => d,
        rl: () => s,
        tk: () => i
      });
      var a = r(71912);
      let s = "https://github.com/hypit-ai/hypit",
        n = [{
          label: "GitHub",
          href: s,
          Icon: a.Nb
        }, {
          label: "Discord",
          href: "https://discord.gg/DaSMDHM2bS",
          Icon: a.EI
        }];

      function i(e, t) {
        let r = e.replace(/\.html$/, "").replace(/\/+$/, ""),
          a = t.replace(/\/+$/, "");
        return "" === a ? "" === r : r === a || r.startsWith(`${a}/`)
      }
      let o = ["", "/changelog", "/checkout", "/commercial", "/account", "/integrations", "/blog", "/legal", "/login", "/oauth", "/resources", "/overview", "/product", "/solutions", "/developers", "/signup", "/templates", "/welcome"];

      function l(e) {
        let t = e.replace(/\.html$/, "").replace(/\/+$/, ""),
          r = "/zh" === t ? "" : t.replace(/^\/zh(?=\/|$)/, "");
        return o.some(e => r === e || "" !== e && r.startsWith(`${e}/`))
      }
      let c = ["/account"];

      function d(e) {
        let t = e.replace(/\.html$/, "").replace(/\/+$/, ""),
          r = "/zh" === t ? "" : t.replace(/^\/zh(?=\/|$)/, "");
        return c.some(e => r === e || r.startsWith(`${e}/`))
      }
      let u = ["/account", "/checkout", "/login", "/oauth", "/signup"];

      function h(e) {
        let t = e.replace(/\.html$/, "").replace(/\/+$/, ""),
          r = "/zh" === t ? "" : t.replace(/^\/zh(?=\/|$)/, "");
        return u.some(e => r === e || r.startsWith(`${e}/`))
      }
    },
    90009: (e, t, r) => {
      "use strict";
      r.d(t, {
        QC: () => w,
        u$: () => g,
        uI: () => f,
        wV: () => b
      });
      var a = r(99506),
        s = r(43439);
      let n = {
          status: "signed-out",
          user: null
        },
        i = {
          status: "signed-out",
          user: null
        },
        o = new Set,
        l = "",
        c = 0,
        d = -1;

      function u(e) {
        for (let t of (n = e, o)) t()
      }

      function h() {
        let e = (0, s.W6)(),
          t = e !== d;
        if (d = e, t && (l = ""), !(0, s.N)()) {
          c++, l = "", "signed-out" !== n.status && u({
            status: "signed-out",
            user: null
          });
          return
        }("signed-in" !== n.status || t) && u({
          status: "signed-in",
          user: t ? null : n.user
        });
        let r = (0, s.iD)();
        if (r === l) return;
        l = r;
        let a = ++c;
        (0, s.Y2)(`${s.tE}/auth/me`, {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${r}`
          }
        }).then(e => e.ok ? e.json() : Promise.reject(e.status)).then(e => {
          a === c && (0, s.iD)() === r && u({
            status: "signed-in",
            user: e
          })
        }).catch(() => {
          a === c && (0, s.iD)() === r && (l = "")
        })
      }

      function p(e) {
        (e.key === s.il || e.key === s.Ib || null === e.key) && h()
      }

      function m() {
        l = "", h()
      }

      function f() {
        h()
      }

      function g(e) {
        (0, s.N)() && (c++, u({
          status: "signed-in",
          user: e
        }))
      }

      function x(e) {
        return o.add(e), 1 === o.size && (window.addEventListener("storage", p), window.addEventListener(s.FN, m), window.addEventListener(s.W3, m)), () => {
          o.delete(e), 0 === o.size && (window.removeEventListener("storage", p), window.removeEventListener(s.FN, m), window.removeEventListener(s.W3, m))
        }
      }
      let _ = () => n,
        v = () => i;

      function b() {
        let e = (0, a.useSyncExternalStore)(x, _, v);
        (0, a.useEffect)(() => {
          h()
        }, []);
        let t = (0, a.useCallback)(() => {
          (0, s.CI)(), c++, l = "", u({
            status: "signed-out",
            user: null
          })
        }, []);
        return {
          ...e,
          signOut: t
        }
      }

      function w(e) {
        return e ? e.display_name.trim() || e.email.split("@")[0] || e.email : ""
      }
    },
    93599: (e, t, r) => {
      "use strict";
      r.d(t, {
        Cf: () => p,
        Es: () => f,
        HM: () => u,
        L3: () => g,
        c7: () => m,
        lG: () => l,
        rr: () => x,
        zM: () => c
      });
      var a = r(69018),
        s = r(69221),
        n = r(12783),
        i = r(10307),
        o = r(76144);

      function l({
        ...e
      }) {
        return (0, a.jsx)(n.bL, {
          "data-slot": "dialog",
          ...e
        })
      }

      function c({
        ...e
      }) {
        return (0, a.jsx)(n.l9, {
          "data-slot": "dialog-trigger",
          ...e
        })
      }

      function d({
        ...e
      }) {
        return (0, a.jsx)(n.ZL, {
          "data-slot": "dialog-portal",
          ...e
        })
      }

      function u({
        ...e
      }) {
        return (0, a.jsx)(n.bm, {
          "data-slot": "dialog-close",
          ...e
        })
      }

      function h({
        className: e,
        ...t
      }) {
        return (0, a.jsx)(n.hJ, {
          "data-slot": "dialog-overlay",
          className: (0, o.cn)("fixed inset-0 z-50 bg-black/50", "data-[state=open]:animate-hy-fade data-[state=closed]:animate-hy-fade-out", e),
          ...t
        })
      }

      function p({
        className: e,
        children: t,
        showCloseButton: r = !0,
        ...i
      }) {
        return (0, a.jsxs)(d, {
          "data-slot": "dialog-portal",
          children: [(0, a.jsx)(h, {}), (0, a.jsxs)(n.UC, {
            "data-slot": "dialog-content",
            className: (0, o.cn)("fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border bg-background p-6 shadow-lg outline-none sm:max-w-lg", "data-[state=open]:animate-hy-rise data-[state=closed]:animate-hy-rise-out", e),
            ...i,
            children: [t, r && (0, a.jsxs)(n.bm, {
              "data-slot": "dialog-close",
              className: "absolute top-4 right-4 rounded-xs opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
              children: [(0, a.jsx)(s.A, {}), (0, a.jsx)("span", {
                className: "sr-only",
                children: "Close"
              })]
            })]
          })]
        })
      }

      function m({
        className: e,
        ...t
      }) {
        return (0, a.jsx)("div", {
          "data-slot": "dialog-header",
          className: (0, o.cn)("flex flex-col gap-2 text-center sm:text-left", e),
          ...t
        })
      }

      function f({
        className: e,
        showCloseButton: t = !1,
        children: r,
        ...s
      }) {
        return (0, a.jsxs)("div", {
          "data-slot": "dialog-footer",
          className: (0, o.cn)("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", e),
          ...s,
          children: [r, t && (0, a.jsx)(n.bm, {
            asChild: !0,
            children: (0, a.jsx)(i.$, {
              variant: "outline",
              children: "Close"
            })
          })]
        })
      }

      function g({
        className: e,
        ...t
      }) {
        return (0, a.jsx)(n.hE, {
          "data-slot": "dialog-title",
          className: (0, o.cn)("text-lg leading-none font-semibold", e),
          ...t
        })
      }

      function x({
        className: e,
        ...t
      }) {
        return (0, a.jsx)(n.VY, {
          "data-slot": "dialog-description",
          className: (0, o.cn)("text-sm text-muted-foreground", e),
          ...t
        })
      }
    }
  }
]);