(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
      [711], {
        4937: (e, t, n) => {
          "use strict";
          n.d(t, {
            ReferenceVideoDemo: () => w
          });
          var r = n(69018),
            a = n(99506),
            s = n(79321);

          function l({
            enabled: e,
            onToggle: t
          }) {
            return (0, r.jsx)("button", {
              className: "live-audio-toggle",
              type: "button",
              "aria-label": e ? "静音" : "取消静音",
              title: e ? "静音" : "取消静音",
              onClick: e => {
                e.stopPropagation(), t()
              },
              children: (0, r.jsxs)("svg", {
                className: "audio-glyph",
                width: "18",
                height: "18",
                viewBox: "0 0 16 16",
                fill: "none",
                "aria-hidden": "true",
                children: [(0, r.jsx)("path", {
                  d: "M8.5 3L5 5.75H3v4.5h2L8.5 13V3Z",
                  fill: "currentColor"
                }), e ? (0, r.jsx)("path", {
                  d: "M10.8 6.1a2.7 2.7 0 0 1 0 3.8M12.6 4.3a5.2 5.2 0 0 1 0 7.4",
                  stroke: "currentColor",
                  strokeWidth: "1.3",
                  strokeLinecap: "round"
                }) : (0, r.jsx)("path", {
                  d: "M11 6.2l3.2 3.6M14.2 6.2L11 9.8",
                  stroke: "currentColor",
                  strokeWidth: "1.3",
                  strokeLinecap: "round"
                })]
              })
            })
          }

          function i(e, t) {
            return t.reduce((t, n) => t + (e[n] ?? 1), 0)
          }

          function o({
            start: e,
            end: t,
            focus: n,
            alignment: r,
            rowBudget: a,
            rowSpans: s,
            totalLines: l
          }) {
            let c = e => i(s, e),
              d = (e, t) => {
                let n = e[0] - 1;
                for (; n >= t && c(e) + (s[n] ?? 1) <= a;) e.unshift(n), n -= 1
              },
              u = (e, t) => {
                let n = e[e.length - 1] + 1;
                for (; n <= t && c(e) + (s[n] ?? 1) <= a;) e.push(n), n += 1
              },
              p = (e, t, n) => ("end" === r ? (d(e, t), u(e, n)) : (u(e, n), d(e, t)), e),
              m = Array.from({
                length: t - e + 1
              }, (t, n) => e + n);
            return c(m) <= a ? p(m, 0, l - 1) : p([Math.max(e, Math.min(t, n))], e, t)
          }

          function c(e, t, n, r, a, s, l) {
            let i = e[0] - 1,
              o = e[e.length - 1] + 1,
              c = ("end" === l ? [i, o] : [o, i]).find(e => e >= 0 && e < a && !s.has(e) && n + (t[e] ?? 1) <= r);
            return void 0 !== c && (c < e[0] ? e.unshift(c) : e.push(c), !0)
          }

          function d({
            ref: e,
            lines: t,
            decoratedLines: n,
            rangeBounds: s,
            activeSelectionIds: l,
            activeWordIndex: u,
            topFocus: p,
            bottomLine: m,
            active: h,
            isZh: f,
            onInspectLine: g,
            onInspectToken: y,
            onLayout: x
          }) {
            let k = (0, a.useRef)(null),
              b = (0, a.useRef)(null),
              v = (0, a.useRef)(null),
              w = (0, a.useRef)(null),
              $ = (0, a.useRef)(null),
              M = (0, a.useRef)(null),
              [C, E] = (0, a.useState)(!0),
              [S, j] = (0, a.useState)(27),
              [R, A] = (0, a.useState)(() => t.map(() => 1)),
              [L, N] = (0, a.useState)({
                width: 0,
                height: 0
              }),
              [I, F] = (0, a.useState)({}),
              B = (0, a.useRef)(!0);
            B.current = C;
            let T = (0, a.useRef)(x);
            T.current = x;
            let H = (0, a.useRef)(s);
            H.current = s;
            let W = (0, a.useMemo)(() => C ? function({
                lines: e,
                rowSpans: t,
                rowBudget: n,
                topRanges: r,
                topFocus: a,
                bottomLine: s
              }) {
                let l = 2 * n,
                  d = r.find(e => i(t, Array.from({
                    length: e.end - e.start + 1
                  }, (t, n) => e.start + n)) <= n) ?? r.at(-1),
                  u = o({
                    start: d?.start ?? a,
                    end: d?.end ?? a,
                    focus: a,
                    alignment: "end",
                    rowBudget: n,
                    rowSpans: t,
                    totalLines: e.length
                  }),
                  p = o({
                    start: s,
                    end: s,
                    focus: s,
                    alignment: "start",
                    rowBudget: Math.max(1, l - i(t, u)),
                    rowSpans: t,
                    totalLines: e.length
                  }),
                  m = t => ({
                    key: `line-${t}`,
                    kind: "line",
                    index: t,
                    line: e[t]
                  }),
                  h = new Set(u),
                  f = new Set(p),
                  g = i(t, u),
                  y = i(t, [...f].filter(e => !h.has(e)));
                for (; g + y < l;) {
                  let n = !1;
                  for (let r of g <= y ? ["top", "bottom"] : ["bottom", "top"])
                    if ("top" === r ? c(u, t, g + y, l, e.length, f, "end") && (h.clear(), u.forEach(e => h.add(e)), y = i(t, [...f].filter(e => !h.has(e))), g = i(t, u), n = !0) : c(p, t, g + y, l, e.length, h, "start") && (f.clear(), p.forEach(e => f.add(e)), y = i(t, [...f].filter(e => !h.has(e))), n = !0), n) break;
                  if (!n) break
                }
                let x = [...new Set(u)].sort((e, t) => e - t),
                  k = [...new Set(p)].filter(e => !h.has(e)).sort((e, t) => e - t),
                  b = Math.floor(((x.at(-1) ?? 0) + (k[0] ?? e.length - 1)) / 2);
                return [...x.map(m), {
                  key: `fold-${x.at(-1)??-1}-${k[0]??"end"}`,
                  kind: "fold",
                  index: b,
                  line: null
                }, ...k.map(m)]
              }({
                lines: t,
                rowSpans: R,
                rowBudget: Math.max(3, Math.floor((S - 1) / 2)),
                topRanges: l.map(e => s.find(t => t.id === e)).filter(e => void 0 !== e).sort((e, t) => e.depth - t.depth),
                topFocus: p,
                bottomLine: m
              }) : t.map((e, t) => ({
                key: `line-${t}`,
                kind: "line",
                index: t,
                line: e
              })), [C, S, R, t, s, l, p, m]),
              U = (0, a.useCallback)(() => {
                let e = b.current;
                if (!e) return;
                let t = e.getBoundingClientRect(),
                  n = e.clientWidth,
                  r = e.offsetWidth ? t.width / e.offsetWidth : 1,
                  a = e.offsetHeight ? t.height / e.offsetHeight : 1,
                  s = Array.from(e.querySelectorAll(":scope > .code-line")).at(-1),
                  l = Number.parseFloat(getComputedStyle(e).paddingBottom) || 0,
                  i = s ? s.offsetTop + s.offsetHeight + l : e.clientHeight,
                  o = Math.max(e.clientHeight, i),
                  c = {},
                  d = Array.from(e.querySelectorAll(".syn-marker[data-selection]"));
                for (let s of H.current) {
                  let l = d.find(e => e.dataset.selection === s.id && RegExp(`^~?@${s.id.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}~?$`).test(e.textContent?.trim() ?? "")),
                    i = d.find(e => e.dataset.selection === s.id && RegExp(`^@/${s.id.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}~?$`).test(e.textContent?.trim() ?? "")),
                    o = l?.closest(".code-line"),
                    u = i?.closest(".code-line");
                  if (!l || !i || !o || !u) continue;
                  let p = Array.from(l.getClientRects()),
                    m = Array.from(i.getClientRects()),
                    h = p[0] ?? l.getBoundingClientRect(),
                    f = m.at(-1) ?? i.getBoundingClientRect(),
                    g = n - 12 + 3,
                    y = Math.max(3, Math.min(n - 3, (h.left - t.left) / r + e.scrollLeft - 3)),
                    x = Math.max(3, Math.min(n - 3, (f.right - t.left) / r + e.scrollLeft + 3)),
                    k = Number.parseFloat(getComputedStyle(o).lineHeight) || 28,
                    b = ((h.top + h.bottom) / 2 - t.top) / a + e.scrollTop,
                    v = ((f.top + f.bottom) / 2 - t.top) / a + e.scrollTop,
                    w = b - k / 2 - 0,
                    $ = b + k / 2,
                    M = v - k / 2,
                    C = v + k / 2 + 0,
                    E = Math.abs(b - v) < k / 2 ? [{
                      x: y,
                      y: w
                    }, {
                      x: x,
                      y: w
                    }, {
                      x: x,
                      y: C
                    }, {
                      x: y,
                      y: C
                    }] : [{
                      x: y,
                      y: w
                    }, {
                      x: g,
                      y: w
                    }, {
                      x: g,
                      y: M
                    }, {
                      x: x,
                      y: M
                    }, {
                      x: x,
                      y: C
                    }, {
                      x: 41,
                      y: C
                    }, {
                      x: 41,
                      y: $
                    }, {
                      x: y,
                      y: $
                    }];
                  c[s.id] = {
                    path: function(e, t = 6) {
                      let n = e.map((n, r) => {
                        let a = e[(r - 1 + e.length) % e.length],
                          s = e[(r + 1) % e.length],
                          l = Math.hypot(a.x - n.x, a.y - n.y) || 1,
                          i = Math.hypot(s.x - n.x, s.y - n.y) || 1,
                          o = Math.min(t, l / 2, i / 2),
                          c = {
                            x: n.x + (a.x - n.x) * o / l,
                            y: n.y + (a.y - n.y) * o / l
                          },
                          d = {
                            x: n.x + (s.x - n.x) * o / i,
                            y: n.y + (s.y - n.y) * o / i
                          };
                        return `${0===r?"M":"L"} ${c.x} ${c.y} Q ${n.x} ${n.y} ${d.x} ${d.y}`
                      });
                      return `${n.join(" ")} Z`
                    }(E),
                    depth: s.depth
                  }
                }
                N(e => e.width === n && e.height === o ? e : {
                  width: n,
                  height: o
                }), F(e => {
                  let t = Object.keys(e),
                    n = Object.keys(c);
                  return t.length === n.length && n.every(t => e[t]?.path === c[t].path && e[t]?.depth === c[t].depth) ? e : c
                })
              }, []),
              O = (0, a.useCallback)(() => {
                let e = b.current;
                if (!e) return;
                let n = Math.max(7, Math.floor(e.clientHeight / 28));
                n % 2 == 0 && (n -= 1), j(e => e === n ? e : n);
                let r = Math.max(0, (e.clientHeight - 28 * n) / 2);
                e.style.setProperty("--source-vertical-padding", `${r}px`);
                let a = Array.from(v.current?.querySelectorAll("[data-measure-line]") ?? []).map(e => Math.max(1, Math.ceil(e.getBoundingClientRect().height / 28)));
                A(e => a.length === t.length && a.some((t, n) => t !== e[n]) ? a : e)
              }, [t.length]),
              z = (0, a.useCallback)(() => {
                O(), U(), T.current?.()
              }, [O, U]),
              q = (0, a.useCallback)(e => {
                if (!B.current) return;
                let t = b.current,
                  n = e?.target instanceof Element && t ? e.target.closest("[data-source-line]") : null;
                !n && e && t && (n = Array.from(t.querySelectorAll("[data-source-line]")).find(t => {
                  let n = t.getBoundingClientRect();
                  return e.clientY >= n.top && e.clientY <= n.bottom
                }) ?? null);
                let r = Number(n?.dataset.sourceLine),
                  a = e?.target instanceof Element ? e.target.closest("[data-selection]")?.dataset.selection : void 0,
                  l = n?.getBoundingClientRect();
                if (M.current = Number.isInteger(r) && l ? {
                    lineIndex: r,
                    viewportTop: l.top
                  } : null, B.current = !1, E(!1), a) {
                  w.current = a;
                  let e = s.find(e => e.id === a);
                  (e?.depth ?? 0) > 0 && ($.current = a), Y.current(a, Number.isInteger(r) ? r : 0)
                }
              }, [s]),
              _ = (0, a.useRef)(g);
            _.current = g;
            let Y = (0, a.useRef)(y);
            Y.current = y;
            let G = (0, a.useCallback)(() => {
              _.current(void 0, -1), B.current = !0, E(!0)
            }, []);
            (0, a.useLayoutEffect)(() => {
              if (C) return;
              let e = b.current,
                t = M.current;
              if (!e || !t) return;
              let n = !1,
                r = 0,
                a = 0,
                s = () => {
                  if (n) return;
                  let r = e.querySelector(`[data-source-line="${t.lineIndex}"]`);
                  if (!r) return;
                  let a = r.getBoundingClientRect().top - t.viewportTop;
                  Math.abs(a) > .1 && (e.scrollTop += a), U()
                };
              return s(), r = requestAnimationFrame(() => {
                s(), a = requestAnimationFrame(s)
              }), M.current = null, () => {
                n = !0, cancelAnimationFrame(r), cancelAnimationFrame(a)
              }
            }, [C, U]);
            let {
              sourceUsesHover: P,
              usesHoverRef: V,
              handleSourcePointerMove: D,
              handleSourcePointerDown: Z,
              handleSourceClick: K,
              handleSourceWheel: Q,
              handleSourcePointerLeave: J
            } = function(e, t) {
              let [n, r] = (0, a.useState)(!0), s = (0, a.useRef)(!0), l = (0, a.useRef)(t);
              l.current = t;
              let i = (0, a.useCallback)(e => {
                s.current = e, r(e)
              }, []);
              (0, a.useEffect)(() => {
                let t = window.matchMedia("(hover: hover) and (pointer: fine)"),
                  n = () => {
                    i(t.matches), t.matches || l.current.collapse()
                  },
                  r = t => {
                    if (s.current || l.current.active?.() === !1) return;
                    let n = t.target;
                    n instanceof Node && e.current?.contains(n) || l.current.collapse()
                  };
                return n(), t.addEventListener("change", n), document.addEventListener("pointerdown", r, !0), () => {
                  t.removeEventListener("change", n), document.removeEventListener("pointerdown", r, !0)
                }
              }, [e, i]);
              let o = (0, a.useCallback)(e => {
                  s.current && l.current.expand(e)
                }, []),
                c = (0, a.useCallback)(e => {
                  s.current && l.current.expand(e)
                }, []),
                d = (0, a.useCallback)(e => {
                  s.current || l.current.expand(e)
                }, []),
                u = (0, a.useCallback)(e => {
                  s.current && l.current.expand(e)
                }, []),
                p = (0, a.useCallback)(() => {
                  s.current && l.current.collapse()
                }, []);
              return {
                sourceUsesHover: n,
                usesHoverRef: s,
                handleSourcePointerMove: o,
                handleSourcePointerDown: c,
                handleSourceClick: d,
                handleSourceWheel: u,
                handleSourcePointerLeave: p
              }
            }(k, {
              active: () => h,
              expand: q,
              collapse: G
            });
            (0, a.useImperativeHandle)(e, () => ({
              syncHoverState: () => {
                var e;
                if (!V.current) return void G();
                let t = null != (e = k.current) && e.matches(":hover");
                t || _.current(void 0, -1), B.current = !t, E(!t)
              },
              resumeFollow: G,
              usesHover: () => V.current,
              updateLayout: z,
              updateRangeGeometry: U
            }), [V, G, z, U]);
            let X = W.map(e => e.key).join("|");
            (0, a.useEffect)(() => {
              O();
              let e = requestAnimationFrame(() => {
                z(), requestAnimationFrame(z)
              });
              return () => cancelAnimationFrame(e)
            }, [X, C, O, z]), (0, a.useLayoutEffect)(() => {
              if (!C) return;
              let e = b.current;
              e && 0 !== e.scrollTop && (e.scrollTop = 0)
            }, [C, X]), (0, a.useEffect)(() => {
              let e = b.current;
              if (z(), window.addEventListener("resize", z), !e) return () => window.removeEventListener("resize", z);
              let t = new ResizeObserver(z);
              t.observe(e);
              let n = 0,
                r = new MutationObserver(() => {
                  cancelAnimationFrame(n), n = requestAnimationFrame(U)
                });
              return r.observe(e, {
                childList: !0,
                subtree: !0
              }), () => {
                window.removeEventListener("resize", z), t.disconnect(), r.disconnect(), cancelAnimationFrame(n)
              }
            }, [z, U]);
            let ee = (e, t, n = !1) => {
                let r = e.target instanceof Element ? e.target.closest("[data-selection]") : null,
                  a = r?.dataset.selection;
                if (!a || !n && w.current === a) return;
                let l = $.current ? s.find(e => e.id === $.current) : void 0,
                  i = s.find(e => e.id === a);
                l && i && i.id !== l.id && i.start <= l.start && i.end >= l.end && (i.start < l.start || i.end > l.end) || ((i?.depth ?? 0) > 0 ? $.current = a : i?.id !== l?.id && ($.current = null), w.current = a, y(a, t))
              },
              et = f ? P ? C ? "移入查看所有源码" : "移出查看精简视图" : C ? "点击代码查看所有源码" : "点击空白处返回精简视图" : P ? C ? "Hover to see the full source" : "Move away for the compact view" : C ? "Tap the code to view all source" : "Tap outside for the compact view",
              en = e => e.selection && l.includes(e.selection) ? s.find(t => t.id === e.selection)?.depth ?? 0 : -1;
            return (0, r.jsxs)("div", {
              ref: k,
              className: `source-panel${C?" source-following":""}`,
              onPointerMove: e => {
                D(e), e.target instanceof Element && e.target.closest("[data-selection]") && ee(e, Number(e.target.closest("[data-source-line]")?.dataset.sourceLine ?? 0))
              },
              onPointerDown: Z,
              onClick: K,
              onWheel: Q,
              onPointerLeave: () => {
                w.current = null, $.current = null, J()
              },
              children: [(0, r.jsx)("div", {
                ref: v,
                className: "source-measure",
                "aria-hidden": "true",
                children: n.map((e, t) => (0, r.jsxs)("div", {
                  className: "code-line",
                  "data-measure-line": t,
                  children: [(0, r.jsx)("span", {
                    className: "line-number",
                    children: t + 1
                  }), (0, r.jsx)("code", {
                    dangerouslySetInnerHTML: {
                      __html: e || "&nbsp;"
                    }
                  })]
                }, t))
              }), (0, r.jsx)("div", {
                className: "source-follow-hint",
                children: et
              }), (0, r.jsxs)("div", {
                ref: b,
                className: "code-scroll",
                "aria-label": "SVML source code",
                onScroll: U,
                children: [L.width > 0 && L.height > 0 ? (0, r.jsxs)("svg", {
                  className: "semantic-range-canvas",
                  width: L.width,
                  height: L.height,
                  viewBox: `0 0 ${L.width} ${L.height}`,
                  "aria-hidden": "true",
                  children: [(0, r.jsx)("title", {
                    children: "Semantic range outlines"
                  }), l.map(e => (0, r.jsx)("path", {
                    className: `depth-${I[e]?.depth??0}`,
                    d: I[e]?.path
                  }, e))]
                }) : null, W.map(e => "fold" === e.kind ? (0, r.jsx)("div", {
                  className: "code-line code-fold",
                  "data-source-line": e.index,
                  "aria-hidden": "true",
                  children: (0, r.jsx)("code", {
                    children: "\xb7\xb7\xb7"
                  })
                }, e.key) : e.line ? (0, r.jsxs)("div", {
                  className: ["code-line", en(e.line) >= 0 ? "binding-active" : "", 1 === en(e.line) ? "binding-depth-1" : "", 2 === en(e.line) ? "binding-depth-2" : ""].filter(Boolean).join(" "),
                  "data-source-line": e.index,
                  onMouseOver: t => ((e, t, n) => {
                    if (e.target instanceof Element && e.target.closest("[data-selection]")) return;
                    let r = $.current ? s.find(e => e.id === $.current) : void 0,
                      a = n ? s.find(e => e.id === n) : void 0;
                    r && a && a.start <= r.start && a.end >= r.end && (a.start < r.start || a.end > r.end) || (a?.depth === 0 && ($.current = null), n && w.current !== n && (w.current = n, g(n, t)))
                  })(t, e.index, e.line?.range ?? e.line?.selection),
                  onFocus: () => void 0,
                  children: [(0, r.jsx)("span", {
                    className: "line-number",
                    children: e.index + 1
                  }), (0, r.jsx)("code", {
                    dangerouslySetInnerHTML: {
                      __html: function(e, t, n, r) {
                        let a = e;
                        for (let e of (void 0 !== t && (a = a.replace(`class="script-word" data-word-index="${t}"`, `class="script-word active" data-word-index="${t}"`)), n)) {
                          let t = r.find(t => t.id === e)?.depth ?? 0;
                          a = a.replaceAll(`semantic-token" data-selection="${e}"`, `semantic-token semantic-active semantic-depth-${t}" data-selection="${e}"`)
                        }
                        return a
                      }(n[e.index], u, l, s) || "&nbsp;"
                    },
                    onMouseOver: t => ee(t, e.index),
                    onFocus: t => ee(t, e.index),
                    onClick: t => ee(t, e.index, !0),
                    onKeyDown: t => {
                      ("Enter" === t.key || " " === t.key) && (t.preventDefault(), ee(t, e.index, !0))
                    }
                  })]
                }, e.key) : null)]
              })]
            })
          }
          n(75302);
          let u = "svml-demo-audio-enabled",
            p = !1,
            m = !1,
            h = !1,
            f = new Set,
            g = e => (f.add(e), () => void f.delete(e)),
            y = () => {
              for (let e of f) e()
            },
            x = () => p,
            k = () => m;

          function b() {
            if (h) return;
            h = !0;
            let e = !1;
            try {
              let t = window.localStorage.getItem(u);
              ("true" === t || "false" === t) && (e = "true" === t)
            } catch {}
            p = e, m = e && !!navigator.userActivation?.hasBeenActive, y()
          }
          let v = () => !1;

          function w({
            demo: e,
            active: t = !0,
            showHeading: n = !0,
            isZh: i,
            onEnded: o,
            onPlaying: c
          }) {
            let h = s.n[e],
              f = (0, a.useMemo)(() => {
                var e, t;
                let n;
                return e = h.selections.map(e => ({
                  ...e,
                  depth: +("overlay" === e.layer)
                })), t = h.lines, (n = e.map(e => ({
                  id: e.id,
                  start: t.findIndex(t => RegExp(`>~?@${e.id.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}~?</span>`).test(t.html)),
                  end: t.findIndex(t => RegExp(`>@/${e.id.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}~?</span>`).test(t.html)),
                  depth: e.depth
                })).filter(e => e.start >= 0 && e.end >= e.start)).map(e => ({
                  ...e,
                  depth: e.depth ?? n.filter(t => t.id !== e.id && t.start <= e.start && t.end >= e.end).length
                }))
              }, [h]),
              $ = (0, a.useMemo)(() => h.lines.map(e => (function(e, t) {
                if (!e.tokens) return e.html;
                let n = e.tokens[0],
                  r = e.tokens[1],
                  a = e => {
                    let s = e => {
                        let a = "",
                          s = 0;
                        for (; n < r;) {
                          let r = t[n];
                          if (!r || "string" != typeof r.text) break;
                          let l = e.toLocaleLowerCase().indexOf(r.text.toLocaleLowerCase(), s);
                          if (-1 === l) break;
                          a += e.slice(s, l), a += `<span class="script-word" data-word-index="${r.index}">${e.slice(l,l+r.text.length)}</span>`, s = l + r.text.length, n += 1
                        }
                        return a + e.slice(s)
                      },
                      l = "",
                      i = 0;
                    for (; i < e.length;) {
                      let t = e.slice(i).match(/^<span\b[^>]*>/iu);
                      if (!t) {
                        let t = e.slice(i).search(/<span\b/iu),
                          n = t < 0 ? e.length : i + t;
                        l += s(e.slice(i, n)), i = n;
                        continue
                      }
                      let n = t[0],
                        r = 1,
                        o = i + n.length,
                        c = /<span\b[^>]*>|<\/span>/giu,
                        d = -1,
                        u = -1;
                      for (let t of e.slice(o).matchAll(c)) {
                        let e = o + (t.index ?? 0);
                        if (t[0].startsWith("<span") ? r += 1 : r -= 1, 0 === r) {
                          d = e, u = e + t[0].length;
                          break
                        }
                      }
                      if (d < 0) {
                        l += s(e.slice(i));
                        break
                      }
                      let p = e.slice(i, u);
                      /class="[^"]*\bselection-hit\b/i.test(n) ? l += `${n}${a(e.slice(i+n.length,d))}</span>` : l += p, i = u
                    }
                    return l
                  };
                return a(e.html)
              })(e, h.words)), [h]),
              M = h.selections.filter(e => "scene" === e.layer),
              C = h.selections.filter(e => "overlay" === e.layer),
              E = (0, a.useRef)(null),
              S = (0, a.useRef)(null),
              [j, R] = (0, a.useState)(0),
              [A, L] = (0, a.useState)(M[0]),
              [N, I] = (0, a.useState)([]),
              [F, B] = (0, a.useState)(h.words[0] ?? null),
              T = (0, a.useRef)(M[0]),
              H = (0, a.useRef)([]),
              W = (0, a.useRef)(h.words[0] ?? null),
              U = (0, a.useCallback)((e, t = !1) => {
                let n = h.scenes.findIndex(t => e >= t.start && e < t.end),
                  r = M.find(t => e >= t.start && e < t.end) ?? M[M.length - 1],
                  a = C.filter(t => e >= t.start && e < t.end),
                  s = function(e, t) {
                    for (let [n, r] of e.entries()) {
                      let a = e[n + 1]?.start,
                        s = void 0 !== a && a > r.end ? Math.min(a, r.end + .5) : r.end;
                      if (t >= r.start && t < s) return r
                    }
                    return null
                  }(h.words, e);
                (t || n !== j) && R(Math.max(0, n)), (t || T.current?.id !== r?.id) && (T.current = r, L(r));
                let l = H.current.length !== a.length || H.current.some((e, t) => e.id !== a[t]?.id);
                return (t || l) && (H.current = a, I(a)), (t || W.current?.index !== s?.index) && (W.current = s ?? null, B(s ?? null)), t || n !== j
              }, [h, j, M, C]),
              O = (0, a.useCallback)(e => {
                S.current && (S.current.style.transform = `translate(${Math.max(0,Math.min(100,e/h.duration*100))}%, -50%)`)
              }, [h.duration]),
              {
                audioEnabled: z,
                clearInspection: q,
                pinnedSelection: _,
                programTime: Y,
                registerCanonicalVideo: G,
                seekTo: P,
                toggleAudio: V
              } = function(e) {
                let t = (0, a.useRef)(e);
                t.current = e;
                let n = (0, a.useSyncExternalStore)(g, x, v),
                  r = (0, a.useSyncExternalStore)(g, k, v),
                  [s, l] = (0, a.useState)(null),
                  [i, o] = (0, a.useState)(!1),
                  c = (0, a.useRef)(null),
                  d = (0, a.useRef)(null),
                  h = (0, a.useRef)([]),
                  f = (0, a.useRef)(null),
                  w = (0, a.useRef)(0),
                  $ = (0, a.useRef)(0),
                  M = (0, a.useRef)(-1),
                  C = (0, a.useRef)(!1),
                  E = (0, a.useRef)(0),
                  S = (0, a.useRef)(!1),
                  j = (0, a.useCallback)(e => {
                    S.current !== e && (S.current = e, o(e))
                  }, []),
                  R = (0, a.useCallback)(e => {
                    let n = t.current.scenes,
                      r = n.findIndex(t => e >= t.start && e < t.end);
                    return -1 === r ? n.length - 1 : r
                  }, []),
                  A = (0, a.useCallback)((e, t) => {
                    e && (h.current[t] = e)
                  }, []),
                  L = (0, a.useCallback)(e => {
                    f.current = e
                  }, []),
                  N = (0, a.useCallback)((e = !1) => {
                    let n = f.current;
                    if (n) {
                      n.muted = !k(), (e || Math.abs(n.currentTime - w.current) > .08) && (n.currentTime = Math.max(0, w.current)), t.current.active && n.paused && n.play().catch(() => void 0);
                      return
                    }
                    let r = R(w.current),
                      a = t.current.scenes[r];
                    if (!a) return;
                    let s = a.sourceStart + Math.max(0, w.current - a.start),
                      l = M.current !== r;
                    h.current.forEach((n, a) => {
                      if (n) {
                        if (a === r && "auto" !== n.preload && (n.preload = "auto", n.readyState === HTMLMediaElement.HAVE_NOTHING && n.load()), n.muted = !k() || a !== r, a !== r) return void n.pause();
                        (e || l) && (n.currentTime = s), t.current.active && n.paused && n.play().catch(() => void 0)
                      }
                    }), M.current = r
                  }, [R]),
                  I = (0, a.useCallback)(e => {
                    let n = t.current;
                    if (!n.active) {
                      E.current = 0;
                      return
                    }
                    $.current || ($.current = e);
                    let r = Math.min(.05, (e - $.current) / 1e3);
                    $.current = e;
                    let a = R(w.current),
                      s = n.scenes[a],
                      i = h.current[a],
                      o = f.current,
                      u = o ?? i;
                    if (!(u && u.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && (!u.paused || u.currentTime > .01 || u.ended))) {
                      j(!1), N(), n.onFrame(w.current), E.current = requestAnimationFrame(I);
                      return
                    }
                    j(!0);
                    let p = o && !o.paused && o.readyState >= 2 ? o.currentTime : i && !i.paused && i.readyState >= 2 ? s.start + i.currentTime - s.sourceStart : w.current + r,
                      m = !1;
                    if (c.current) {
                      let e = n.selections.find(e => e.id === c.current);
                      e && p >= e.end && (d.current = null, c.current = null, l(null))
                    } else p >= n.duration && (C.current || (C.current = !0, n.onEnded?.()), p = 0, m = !0);
                    w.current = p;
                    let g = n.sync(p, m);
                    (m || g) && N(!0), n.syncExtraMedia?.(m, p), n.onFrame(p), E.current = requestAnimationFrame(I)
                  }, [R, N, j]),
                  F = (0, a.useCallback)(() => {
                    for (let e of (cancelAnimationFrame(E.current), E.current = 0, $.current = 0, j(!1), h.current)) e?.pause();
                    f.current?.pause()
                  }, [j]),
                  B = (0, a.useCallback)(() => {
                    F(), j(!1), w.current = 0, M.current = -1, C.current = !1, d.current = null, c.current = null, l(null), t.current.sync(0, !0), N(!0), t.current.syncExtraMedia?.(!0, 0), t.current.onFrame(0), t.current.onStart?.(), E.current = requestAnimationFrame(I)
                  }, [F, N, I, j]),
                  T = (0, a.useCallback)(e => {
                    d.current = e.id, l(e.id), c.current = e.id, j(!1), w.current = e.start, $.current = 0, t.current.sync(e.start, !0), N(!0), t.current.syncExtraMedia?.(!0, e.start), t.current.onFrame(e.start)
                  }, [N, j]),
                  H = (0, a.useCallback)(() => {
                    d.current = null, c.current = null, l(null)
                  }, []),
                  W = (0, a.useCallback)(() => {
                    ! function() {
                      b();
                      let e = !p;
                      p = e, m = e;
                      try {
                        window.localStorage.setItem(u, e ? "true" : "false")
                      } catch {}
                      y()
                    }(), N()
                  }, [N]);
                (0, a.useEffect)(() => {
                  b();
                  let e = e => {
                    e?.target instanceof Element && e.target.closest(".live-audio-toggle") || (b(), p && !m && (m = !0, y(), 1) && N())
                  };
                  return window.addEventListener("pointerdown", e, {
                    capture: !0,
                    once: !0
                  }), window.addEventListener("keydown", e, {
                    capture: !0,
                    once: !0
                  }), navigator.userActivation?.hasBeenActive && e(), () => {
                    window.removeEventListener("pointerdown", e, !0), window.removeEventListener("keydown", e, !0)
                  }
                }, [N]);
                let U = e.active;
                return (0, a.useEffect)(() => {
                  if (!U) return void F();
                  let e = requestAnimationFrame(B);
                  return () => {
                    cancelAnimationFrame(e), F()
                  }
                }, [U, B, F]), {
                  audioEnabled: n,
                  audioPlayback: r,
                  clearInspection: H,
                  mediaReady: i,
                  pinnedSelection: s,
                  pinnedRef: d,
                  programTime: w,
                  registerBaseVideo: A,
                  registerCanonicalVideo: L,
                  seekTo: T,
                  syncBaseVideos: N,
                  toggleAudio: W
                }
              }({
                active: t,
                onEnded: o,
                scenes: h.scenes,
                duration: h.duration,
                selections: h.selections,
                rangeBounds: f,
                sync: U,
                onFrame: O,
                onStart: () => E.current?.syncHoverState()
              }),
              D = (0, a.useMemo)(() => {
                if (!_) return [A, ...N];
                let e = h.selections.find(e => e.id === _);
                if (!e) return [A];
                let t = h.selections.find(t => {
                    var n;
                    let r;
                    return t.id === (n = e.id, (r = f.find(e => e.id === n)) ? f.filter(e => e.id !== r.id && e.depth < r.depth && e.start <= r.start && e.end >= r.end).sort((e, t) => e.depth - t.depth)[0]?.id ?? n : n)
                  }),
                  n = t && t.id !== e.id ? [t, e] : [e];
                return "scene" !== e.layer ? n : [...n, ...N.filter(t => t.start >= e.start && t.end <= e.end)]
              }, [N, A, h.selections, _, f]),
              Z = (0, a.useMemo)(() => _ ? D.map(e => e.id) : [A, ...N].map(e => e.id), [A, N, _, D]),
              K = f.find(e => e.id === (F ? A.id : D[0]?.id))?.start ?? 0,
              Q = Z.find(e => C.some(t => t.id === e)),
              J = Q ? h.lines.findIndex(e => e.selection === Q) : -1,
              X = Q ? J >= 0 ? J : h.lines.findIndex(e => e.html.includes(`data-selection="${Q}"`)) : h.lines.findIndex(e => e.selection === A.id);
            return (0, r.jsxs)("section", {
              className: "svml-demo semantic-video-demo",
              "aria-label": i ? "SVML 交互式实时渲染预览" : "Interactive SVML live-render preview",
              children: [n ? (0, r.jsx)("header", {
                className: "demo-heading",
                children: (0, r.jsx)("h2", {
                  children: i ? "悬停标记范围，查看对应画面" : "Hover a marked range to see the corresponding frame"
                })
              }) : null, (0, r.jsxs)("div", {
                className: "demo-shell real-demo-shell",
                children: [(0, r.jsx)(d, {
                  ref: E,
                  lines: h.lines,
                  decoratedLines: $,
                  rangeBounds: f,
                  activeSelectionIds: Z,
                  activeWordIndex: F?.index,
                  topFocus: K,
                  bottomLine: X >= 0 ? X : 0,
                  active: t,
                  isZh: i,
                  onInspectLine: e => {
                    let t = e ? h.selections.find(t => t.id === e) : void 0;
                    t ? P(t) : q()
                  },
                  onInspectToken: e => {
                    let t = h.selections.find(t => t.id === e);
                    t && P(t)
                  }
                }), (0, r.jsxs)("div", {
                  className: "preview-panel",
                  children: [(0, r.jsx)("div", {
                    className: "real-preview-body",
                    children: (0, r.jsxs)("div", {
                      className: "semantic-live-stage stage-reference",
                      children: [(0, r.jsx)("video", {
                        ref: G,
                        className: "canonical-demo-video",
                        src: h.fullVideo,
                        poster: h.fullPoster,
                        muted: !0,
                        playsInline: !0,
                        preload: "metadata",
                        onLoadedMetadata: () => U(Y.current, !0),
                        onPlaying: c
                      }), (0, r.jsx)(l, {
                        enabled: z,
                        onToggle: V
                      })]
                    })
                  }), (0, r.jsx)("div", {
                    className: "real-semantic-controls",
                    children: (0, r.jsxs)("div", {
                      className: "semantic-timeline",
                      children: [(0, r.jsx)("div", {
                        className: "timeline-labels ranking-labels demo-progress-labels",
                        children: M.map(e => (0, r.jsxs)("button", {
                          type: "button",
                          className: A.id === e.id ? "current" : void 0,
                          style: {
                            flexGrow: e.end - e.start
                          },
                          onClick: () => P(e),
                          children: ["@", e.id]
                        }, e.id))
                      }), (0, r.jsxs)("div", {
                        className: "timeline-track demo-progress-track",
                        children: [M.map(e => (0, r.jsx)("span", {
                          className: "segment",
                          style: {
                            flexGrow: e.end - e.start
                          }
                        }, e.id)), (0, r.jsx)("i", {
                          ref: S,
                          className: "playhead"
                        })]
                      })]
                    })
                  })]
                })]
              })]
            })
          }
        },
        28027: (e, t, n) => {
          "use strict";
          n.d(t, {
            Ul: () => a,
            vo: () => s
          });
          let r = new Map;

          function a(e) {
            return `/demo/${e.replace(/^\/+/,"")}?v=20260831-reference-lowbitrate`
          }

          function s(e) {
            for (let t of e) {
              if (r.has(t)) continue;
              let e = (function(e) {
                return new Promise((t, n) => {
                  let r = document.createElement("video"),
                    a = e => {
                      r.onloadeddata = null, r.onerror = null, r.removeAttribute("src"), r.load(), e ? n(e) : t()
                    };
                  r.preload = "auto", r.muted = !0, r.playsInline = !0, r.onloadeddata = () => a(), r.onerror = () => a(Error(`Unable to decode video: ${e}`)), r.src = e, r.load()
                })
              })(t).catch(() => {});
              r.set(t, e)
            }
          }
          a("regen-ranking/avatar-1.mp4"), a("regen-ranking/avatar-2.mp4"), a("regen-ranking/avatar-3.mp4"), a("regen-ranking/ranking-icon-1.webp"), a("regen-ranking/ranking-icon-2.webp"), a("regen-ranking/ranking-icon-3.webp"), a("regen-ranking/ranking-icon-4.webp"), a("regen-ranking/ranking-icon-5.webp"), a("regen-ranking/broll-1.webp"), a("regen-ranking/broll-2.webp"), a("regen-ranking/broll-3.webp"), a("regen-ranking/broll-4.webp"), a("regen-ranking/broll-5.webp"), a("street-interview/scene-1.mp4"), a("street-interview/scene-2.mp4"), a("street-interview/scene-3.mp4"), a("street-interview/scene-4.mp4"), a("street-interview/broll-2.mp4"), a("street-interview/broll-3.mp4"), a("street-interview/broll-4.mp4"), a("good-better-best/speaker-hook.mp4"), a("good-better-best/speaker-1.mp4"), a("good-better-best/speaker-good.mp4"), a("good-better-best/speaker-2.mp4"), a("good-better-best/speaker-better.mp4"), a("good-better-best/speaker-3.mp4"), a("good-better-best/speaker-best.mp4"), a("good-better-best/deck-votes.webp"), a("good-better-best/deck-attract.webp"), a("good-better-best/deck-features.webp"), a("good-better-best/logo-chatgpt.webp"), a("good-better-best/logo-looksmax.webp"), a("good-better-best/logo-areum.webp")
        },
        39450: (e, t, n) => {
          "use strict";
          n.d(t, {
            Cj: () => l,
            Cn: () => i,
            OH: () => s.OH
          });
          var r = n(69018),
            a = n(99506),
            s = n(71912);

          function l(e, t = 1600) {
            let [n, r] = (0, a.useState)(!1), s = (0, a.useRef)(void 0);
            return (0, a.useEffect)(() => () => clearTimeout(s.current), []), {
              copied: n,
              copy: (0, a.useCallback)(async () => {
                try {
                  await navigator.clipboard.writeText(e)
                } catch {
                  let t = document.createElement("textarea");
                  t.value = e, t.setAttribute("readonly", ""), t.style.cssText = "position:fixed;opacity:0;pointer-events:none", document.body.appendChild(t), t.select(), document.execCommand("copy"), t.remove()
                }
                r(!0), clearTimeout(s.current), s.current = setTimeout(() => r(!1), t)
              }, [e, t])
            }
          }

          function i({
            label: e
          }) {
            return (0, r.jsx)("span", {
              role: "status",
              "aria-live": "polite",
              className: "absolute size-px overflow-hidden whitespace-nowrap [clip:rect(0,0,0,0)]",
              children: e
            })
          }
        },
        47439: (e, t, n) => {
          "use strict";
          n.d(t, {
            HeroCommandButton: () => l
          });
          var r = n(69018),
            a = n(39450);
          let s = "npx skills add hypit-ai/hypit -g";

          function l({
            copiedLabel: e
          }) {
            let {
              copied: t,
              copy: n
            } = (0, a.Cj)(s);
            return (0, r.jsxs)("button", {
              type: "button",
              onClick: n,
              "aria-label": `Copy ${s} to clipboard`,
              className: ["relative inline-flex cursor-pointer items-center justify-center gap-[14px] whitespace-nowrap rounded-md px-[18px] pt-3 pb-3.5 text-[16px] leading-[20.8px] max-mobile:w-full max-mobile:whitespace-normal max-mobile:px-3.5 transition-[background-color,box-shadow,color] duration-[var(--dur-slow)] hover:bg-brand hover:text-white", t ? "bg-brand text-white" : "bg-solid text-solid-ink"].join(" "),
              children: [(0, r.jsx)("span", {
                className: "font-mono max-mobile:whitespace-normal max-mobile:text-[15px] max-mobile:leading-[1.45]",
                children: s
              }), (0, r.jsx)(a.OH, {
                copied: t,
                className: "size-[18px] shrink-0 opacity-85"
              }), (0, r.jsx)(a.Cn, {
                label: t ? e : ""
              })]
            })
          }
        },
        75302: () => {},
        79321: (e, t, n) => {
            "use strict";
            n.d(t, {
              n: () => T
            });
            var r = n(28027);

            function a(e) {
              let t = e.map(e => ({
                ...e,
                sourceStart: 0
              }));
              return {
                duration: t.at(-1)?.end ?? 0,
                mapRange: function(e) {
                  return {
                    ...e
                  }
                },
                scenes: t
              }
            }
            let s = (e, t = !1) => `<span class="syn-marker semantic-token" data-selection="${e}">@${t?"/":""}${e}</span>`,
              l = [
                [
                  [.071, .492],
                  [.592, .672],
                  [.753, 1.013],
                  [1.033, 1.294]
                ],
                [
                  [1.614, 1.815],
                  [1.835, 1.975],
                  [2.015, 2.156]
                ],
                [
                  [2.196, 2.356],
                  [2.396, 2.557],
                  [2.577, 2.697],
                  [2.717, 3.078]
                ],
                [
                  [3.118, 3.178],
                  [3.198, 3.358],
                  [3.438, 3.699]
                ],
                [
                  [4.04, 4.22],
                  [4.24, 4.34]
                ],
                [
                  [4.381, 4.401],
                  [4.441, 4.641],
                  [4.681, 5.042]
                ],
                [
                  [5.283, 5.483],
                  [5.503, 5.623]
                ],
                [
                  [5.643, 5.663],
                  [5.703, 5.884],
                  [5.904, 6.385]
                ],
                [
                  [7.107, 7.207],
                  [7.247, 7.427]
                ],
                [
                  [7.708, 7.768],
                  [7.808, 7.988],
                  [8.029, 8.169],
                  [8.189, 8.329]
                ],
                [
                  [8.349, 8.409],
                  [8.47, 8.63],
                  [8.69, 9.131]
                ],
                [
                  [9.211, 9.271],
                  [9.331, 9.933]
                ],
                [
                  [10.193, 10.574]
                ],
                [
                  [11.075, 11.296],
                  [11.316, 11.476]
                ],
                [
                  [11.496, 11.536],
                  [11.556, 11.757],
                  [11.797, 11.937]
                ],
                [
                  [11.957, 12.158],
                  [12.178, 12.278]
                ],
                [
                  [12.318, 12.659],
                  [12.739, 13.1],
                  [13.14, 13.541]
                ],
                [
                  [13.841, 14.062],
                  [14.102, 14.262]
                ],
                [
                  [14.282, 14.543],
                  [14.583, 14.743],
                  [14.783, 15.084]
                ],
                [
                  [15.345, 15.585],
                  [15.605, 15.685],
                  [15.705, 15.846]
                ],
                [
                  [15.886, 16.066],
                  [16.086, 16.427]
                ],
                [
                  [16.527, 16.627],
                  [16.688, 17.048]
                ],
                [
                  [17.088, 17.229],
                  [17.249, 17.389],
                  [17.449, 17.73]
                ],
                [
                  [17.87, 17.91],
                  [17.99, 18.231],
                  [18.271, 18.532]
                ],
                [
                  [19.093, 19.474],
                  [19.674, 19.754],
                  [19.814, 19.995]
                ]
              ],
              i = [
                [
                  [.151, .311],
                  [.411, .552]
                ],
                [
                  [.912, .992],
                  [1.012, 1.132]
                ],
                [
                  [1.172, 1.633]
                ],
                [
                  [1.653, 1.953]
                ],
                [
                  [2.294, 2.454],
                  [2.454, 2.614]
                ],
                [
                  [2.914, 3.055],
                  [3.075, 3.155]
                ],
                [
                  [3.195, 3.395],
                  [3.455, 3.715]
                ],
                [
                  [3.755, 3.815],
                  [3.856, 3.976],
                  [4.016, 4.136]
                ],
                [
                  [4.176, 4.396],
                  [4.456, 4.797]
                ],
                [
                  [4.977, 5.237]
                ],
                [
                  [5.277, 5.357]
                ],
                [
                  [5.397, 5.638],
                  [5.738, 5.838]
                ],
                [
                  [5.898, 5.978]
                ],
                [
                  [6.058, 6.639]
                ],
                [
                  [6.819, 6.979],
                  [7.039, 7.54]
                ],
                [
                  [7.6, 7.62],
                  [7.66, 8.201]
                ],
                [
                  [8.421, 8.481]
                ],
                [
                  [8.521, 8.681],
                  [8.701, 8.761]
                ],
                [
                  [8.801, 8.881]
                ],
                [
                  [8.921, 9.282]
                ],
                [
                  [9.402, 9.582]
                ],
                [
                  [9.622, 9.943]
                ],
                [
                  [10.123, 10.223],
                  [10.263, 10.303],
                  [10.343, 10.563]
                ],
                [
                  [10.603, 10.864]
                ],
                [
                  [11.084, 11.304]
                ],
                [
                  [11.745, 11.865]
                ],
                [
                  [11.905, 12.085],
                  [12.125, 12.305]
                ],
                [
                  [12.346, 12.546]
                ],
                [
                  [12.766, 12.986],
                  [13.026, 13.086]
                ],
                [
                  [13.407, 13.607],
                  [13.667, 14.028]
                ],
                [
                  [14.248, 14.408]
                ],
                [
                  [14.448, 14.508]
                ],
                [
                  [14.548, 14.848]
                ],
                [
                  [15.009, 15.089]
                ],
                [
                  [15.129, 15.349]
                ],
                [
                  [15.389, 15.649]
                ],
                [
                  [15.689, 15.91]
                ],
                [
                  [15.97, 16.07],
                  [16.11, 16.21],
                  [16.23, 16.33],
                  [16.35, 16.43]
                ],
                [
                  [16.47, 16.651],
                  [16.691, 16.751],
                  [16.791, 17.131]
                ],
                [
                  [17.351, 17.552]
                ],
                [
                  [17.612, 17.772],
                  [17.792, 18.052]
                ],
                [
                  [18.333, 18.513],
                  [18.553, 18.773]
                ],
                [
                  [18.993, 19.494]
                ],
                [
                  [19.894, 19.975]
                ],
                [
                  [20.015, 20.235]
                ],
                [
                  [20.275, 20.335]
                ],
                [
                  [20.375, 20.595]
                ],
                [
                  [20.655, 20.936]
                ],
                [
                  [21.076, 21.236],
                  [21.276, 21.616]
                ],
                [
                  [21.677, 21.757]
                ],
                [
                  [21.777, 21.937]
                ],
                [
                  [21.977, 22.197],
                  [22.257, 22.638]
                ],
                [
                  [22.818, 22.918],
                  [22.938, 23.058]
                ],
                [
                  [23.098, 23.559]
                ],
                [
                  [23.579, 23.779],
                  [23.819, 24.26]
                ],
                [
                  [24.58, 24.8]
                ],
                [
                  [24.9, 25.621]
                ],
                [
                  [25.641, 25.962]
                ]
              ],
              o = [
                [
                  [.131, .332],
                  [.352, .612]
                ],
                [
                  [.652, .772],
                  [.812, .953],
                  [1.013, 1.093]
                ],
                [
                  [1.153, 1.233],
                  [1.474, 1.654],
                  [1.774, 2.075],
                  [2.115, 2.335]
                ],
                [
                  [2.375, 2.515],
                  [2.575, 2.736],
                  [2.836, 3.177]
                ],
                [
                  [3.217, 3.437],
                  [3.497, 3.637],
                  [3.677, 3.998]
                ],
                [
                  [4.178, 4.659],
                  [5, 5.22],
                  [5.26, 5.541]
                ],
                [
                  [5.581, 5.621],
                  [5.641, 5.861],
                  [6.062, 6.262],
                  [6.282, 6.502]
                ],
                [
                  [6.763, 6.823],
                  [6.863, 6.963],
                  [6.963, 7.003]
                ],
                [
                  [7.003, 7.043],
                  [7.083, 7.163],
                  [7.224, 7.624]
                ],
                [
                  [7.865, 7.985],
                  [8.065, 8.486]
                ],
                [
                  [8.646, 8.746],
                  [8.786, 8.967],
                  [8.987, 9.087]
                ],
                [
                  [9.147, 9.488],
                  [9.528, 9.808]
                ],
                [
                  [9.968, 10.209],
                  [10.229, 10.289],
                  [10.329, 10.489]
                ],
                [
                  [10.509, 10.75],
                  [10.99, 11.271],
                  [11.311, 11.451]
                ],
                [
                  [11.511, 11.611],
                  [11.711, 12.132]
                ],
                [
                  [12.373, 12.493],
                  [12.593, 12.954],
                  [12.994, 13.114]
                ],
                [
                  [13.154, 13.314],
                  [13.334, 13.495],
                  [13.595, 13.775]
                ],
                [
                  [13.815, 13.955],
                  [13.995, 14.116],
                  [14.176, 14.236],
                  [14.296, 14.476]
                ],
                [
                  [14.657, 14.837],
                  [14.857, 15.077]
                ],
                [
                  [15.298, 15.338],
                  [15.378, 15.538],
                  [15.578, 15.738]
                ],
                [
                  [15.779, 15.859],
                  [15.899, 16.079]
                ],
                [
                  [16.219, 16.279],
                  [16.36, 16.6],
                  [16.64, 16.76],
                  [16.78, 17.021]
                ],
                [
                  [17.421, 17.562],
                  [17.602, 17.642],
                  [17.662, 17.782],
                  [17.902, 18.143]
                ]
              ];

            function c(e) {
              return [...e.matchAll(/<[^<>|]*\|[^<>|]+>|~?@\/?[a-z][\w-]*!~?|~?@\/?[a-z][\w-]*~?(?![!A-Za-z0-9_-])|[\w'$?-]+/gi)].flatMap(e => {
                let t = e[0];
                if (/^~?@/i.test(t)) return [];
                let n = t.match(/^<\s*([^<>|]*?)\s*\|\s*([^<>|]+?)\s*>$/);
                return [{
                  source: t,
                  text: n?.[1].trim() ?? t
                }]
              })
            }

            function d(e) {
              return e.replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }

            function u(e, t) {
              let n = 0,
                r = 0,
                a = "interview" === t ? i : "podcast" === t ? o : l,
                s = "ranking" === t ? l.flat() : void 0,
                u = 0;
              return e.flatMap(e => e.lines.flatMap(t => t.text.split(/\s*\|\|\s*/).flatMap(t => {
                let l = r++,
                  i = c(t),
                  o = a[u++],
                  p = Array.isArray(o) ? o : void 0,
                  m = p?.[0]?.[0] ?? e.start,
                  h = Math.max(.02, (p?.at(-1)?.[1] ?? e.end) - m);
                return i.map(({
                  source: e,
                  text: t
                }, r) => {
                  let a = n++,
                    o = s?.[a] ?? p?.[r];
                  return {
                    index: a,
                    cue: l,
                    text: t,
                    source: e.startsWith("<") ? d(e) : void 0,
                    start: o?.[0] ?? m + r / Math.max(1, i.length) * h,
                    end: o?.[1] ?? m + (r + 1) / Math.max(1, i.length) * h
                  }
                })
              })))
            }

            function p(e, t) {
              let n = u(e, t),
                r = new Map,
                a = 0,
                s = /<[^<>|]*\|[^<>|]+>|~?@\/?[a-z][\w-]*!~?|~?@\/?[a-z][\w-]*~?(?![!A-Za-z0-9_-])|[\w'$?-]+/gi;
              for (let t of e)
                for (let e of t.lines)
                  for (let t of e.text.split(/\s*\|\|\s*/))
                    for (let e of t.matchAll(s)) {
                      let t = e[0];
                      if (/^~?@/i.test(t)) {
                        if (/!/.test(t)) continue;
                        let e = t.startsWith("~") ? "~" : "",
                          s = t.slice(e.length),
                          l = s.endsWith("~") ? "~" : "",
                          i = s.slice(0, s.length - l.length),
                          o = i.startsWith("@/"),
                          c = i.replace(/^@\/?/i, ""),
                          d = r.get(c) ?? {};
                        if (o) {
                          let e = n[a - 1];
                          d.end = e?.end ?? d.end
                        } else d.start = n[a]?.start ?? d.start;
                        r.set(c, d);
                        continue
                      }
                      a += 1
                    }
              return r
            }

            function m(e) {
              return e.replace(/\s*\|\|\s*/g, " ").replace(/<[^<>|]*\|[^<>|]+>/g, e => d(e)).replace(/(~?@\/?[a-z][\w-]*~?)(?![!A-Za-z0-9_-])/gi, e => {
                let t = e.startsWith("~") ? "~" : "",
                  n = e.slice(t.length),
                  r = n.endsWith("~") ? "~" : "",
                  a = n.slice(0, n.length - r.length);
                a.startsWith("@/");
                let s = a.replace(/^@\/?/, "");
                return `<span class="syn-marker semantic-token" data-selection="${s}">${t}${a}${r}</span>`
              })
            }
            let h = /~?@\/?[a-z][\w-]*~?(?![!A-Za-z0-9_-])/gi;

            function f(e, t, n) {
              let r = [{
                  html: '<span class="syn-tag">&lt;script&gt;</span>'
                }],
                a = 0;
              for (let t of e) {
                let e = [t.id];
                r.push({
                    html: `  <span class="syn-tag">&lt;segment</span> <span class="syn-attr">id</span>=<span class="syn-string">"${t.id}"</span><span class="syn-tag">&gt;</span>`
                  }), t.lines.forEach((n, l) => {
                      let i = c(n.text);
                      r.push({
                          html: `    <span class="syn-tag">&lt;${n.speaker}&gt;</span> ${0===l?`${s(t.id)} `:""}${(function(e,t){let n="",r=0;for(let a of e.matchAll(h)){let s=a[0],l=a.index??r,i=m(e.slice(r,l));n+=t.slice().reverse().reduce((e,t)=>`<span class="selection-hit" data-selection="${t}">${e}</span>`,i),n+=m(s);let o=s.startsWith("~")?"~":"",c=s.slice(o.length).replace(/~$/u,""),d=c.replace(/^@\/?/u,"");if(c.startsWith("@/")){let e=t.lastIndexOf(d);e>=0&&t.splice(e,1)}else t.push(d);r=l+s.length}let a=m(e.slice(r));return n+t.slice().reverse().reduce((e,t)=>` < span class = "selection-hit"
                          data - selection = "${t}" > $ {
                            e
                          } < /span>`,a)})(n.text,e).replace(/ < \/span>(?=<span|[A-Za-z0-9])/g,
                          "</span> ")
                      }
                      $ {
                        l === t.lines.length - 1 ? ` ${s(t.id,!0)}` : ""
                      }
                      `,selection:t.id,range:t.id,tokens:[a,a+i.length]}),a+=i.length}),r.push({html:'  <span class="syn-tag">&lt;/segment&gt;</span>'}),r.push({html:""})}if(r.push({html:'<span class="syn-tag">&lt;/script&gt;</span>'},{html:""}),"ranking"===n||"podcast"===n||t.length){let a="ranking"===n?"ranking-column":"podcast"===n?"podcast":"street-interview";for(let t of(r.push({html:` < span class = "syn-tag" > & lt;
                      $ {
                        a
                      } & gt; < /span>`}),e))r.push({html:`  <span class="syn-tag">&lt;item</span > < span class = "syn-attr" > during < /span>=<span class="syn-expr semantic-token" data-selection="${t.id}">{script.selection.${t.id}}</span > < span class = "syn-tag" > /&gt;</span > `,selection:t.id});for(let e of(r.push({html:` < span class = "syn-tag" > & lt;
                      /${a}&gt;</span > `}),r.push({html:'<span class="syn-tag">&lt;broll-track&gt;</span>'}),t))r.push({html:` < span class = "syn-tag" > & lt;
                      item < /span> <span class="syn-attr">source</span >= < span class = "syn-expr" > $ {
                        e.asset ? e.asset.split("?")[0].split("/").at(-1) : e.id
                      } < /span> <span class="syn-attr">during</span >= < span class = "syn-expr semantic-token"
                      data - selection = "${e.id}" > {
                        script.selection.$ {
                          e.id
                        }
                      } < /span> <span class="syn-tag">/ & gt; < /span>`,selection:e.id});r.push({html:'<span class="syn-tag">&lt;/broll - track & gt; < /span>'})}if("interview"===n){for(let t of(r.push({html:'<span class="syn-tag">&lt;speech-track&gt;</span > '}),e))r.push({html:`  <span class="syn-tag">&lt;take</span> <span class="syn-expr semantic-token" data-selection="${t.id}">{${t.id}.semantic.take}</span> <span class="syn-tag">/&gt;</span>`,selection:t.id});for(let e of(r.push({html:' < span class = "syn-tag" > & lt;
                      /speech-track&gt;</span > '}),r.push({html:' < span class = "syn-tag" > & lt;
                      caption - track < /span> <span class="syn-attr">document</span >= < span class = "syn-expr" > {
                        story.caption
                      } < /span><span class="syn-tag">/ & gt; < /span>'}),r.push({html:'<span class="syn-tag">&lt;emoji-track</span > < span class = "syn-attr" > during < /span>=<span class="syn-expr">program</span > < span class = "syn-tag" > & gt; < /span>'}),["manifest","real-estate","bitcoin"]))r.push({html:`  <span class="syn-tag">&lt;item</span > < span class = "syn-attr" > id < /span>=<span class="syn-string">"${e}"</span > < span class = "syn-attr" > at < /span>=<span class="syn-expr semantic-token" data-selection="${e}-rule">{story.moment.${e}}</span > < span class = "syn-tag" > /&gt;</span > `,selection:`
                      $ {
                        e
                      } - rule`});r.push({html:'<span class="syn-tag">&lt;/emoji-track&gt;</span>'})}if("podcast"===n){for(let t of(r.push({html:'<span class="syn-tag">&lt;speech-track&gt;</span>'}),e))r.push({html:` < span class = "syn-tag" > & lt;
                      take < /span> <span class="syn-expr semantic-token" data-selection="${t.id}">{${t.id}.semantic.take}</span > < span class = "syn-tag" > /&gt;</span > `,selection:t.id});r.push({html:'<span class="syn-tag">&lt;/speech-track&gt;</span>'}),r.push({html:'<span class="syn-tag">&lt;caption-track</span> <span class="syn-attr">document</span>=<span class="syn-expr">{story.caption}</span><span class="syn-tag">/&gt;</span>'}),r.push({html:'<span class="syn-tag">&lt;media-track&gt;</span>'}),r.push({html:'  <span class="syn-tag">&lt;item</span> <span class="syn-attr">during</span>=<span class="syn-expr semantic-token" data-selection="lifestyle">{story.selection.lifestyle}</span> <span class="syn-tag">/&gt;</span>',selection:"lifestyle"}),r.push({html:'<span class="syn-tag">&lt;/media-track&gt;</span>'})}return r}let g=[{id:"manifest-rule",start:0,end:10.08,lines:[{speaker:"BOY",text:"Hey yo! || Is this || Lamborghini || yours?"},{speaker:"WIFE",text:"Mmm hmm."},{speaker:"BOY",text:"Give me || three rules || to make your || first million."},{speaker:"WIFE",text:"OK || the || first one || is || @manifest! Manifest."}]},{id:"real-estate-rule",start:10.08,end:18.16,lines:[{speaker:"BOY",text:"You manifested || a Lamborghini?"},{speaker:"WIFE",text:"I || said it || to || myself || every || morning."},{speaker:"BOY",text:"Did it really || work?"},{speaker:"WIFE",text:"No. || But || rule two || did."},{speaker:"BOY",text:"Say it."},{speaker:"WIFE",text:"@real-estate! Real estate. || Buy || the || building, || and || charge || everyone || rent."}]},{id:"bitcoin-rule",start:18.16,end:26.24,lines:[{speaker:"BOY",text:"But how did you || buy the building?"},{speaker:"WIFE",text:"That's || rule three."},{speaker:"BOY",text:"Wait what?"},{speaker:"WIFE",text:"@bitcoin! Bitcoin. || I || pressed || the || wrong || button || in <2012 | twenty twelve> || and || made || six figures."},{speaker:"BOY",text:"So you || accidentally || bought Bitcoin?!"},{speaker:"WIFE",text:"That's || manifesting, || baby."}]}],y=[{id:"opening-question",start:0,end:4.096,lines:[{speaker:"GUY",text:"OK Sarah || so what is || the one single thing || that you literally || can't live without?"}]},{id:"daily-creatine",start:4.096,end:12.16,lines:[{speaker:"GIRL",text:"Creatine. Five grams || a day, every day. ~@lifestyle || I put it || in my coffee, || my smoothie, || and even my || pasta water."},{speaker:"GUY",text:"God I think || you're treating this @/lifestyle || as flour."}]},{id:"arms-are-asking",start:12.16,end:23.28,lines:[{speaker:"GIRL",text:"But actually you || need this way || more than I do."},{speaker:"GUY",text:"Wait what? || I didn't ask || for that!"},{speaker:"GIRL",text:"Of course you did. || Look at your arms!"}]}];function x(e,t,n=!0){let r=0,a=e.map(e=>{let a=e.lines.flatMap(e=>e.text.split(/\s*\|\|\s*/).map(()=>t[r++])),s=a.find(e=>e?.[0]),l=[...a].reverse().find(e=>e?.at(-1));return{...e,start:s?.[0]?.[0]??e.start,end:n?Math.max(e.end,l?.at(-1)?.[1]??e.end):l?.at(-1)?.[1]??e.end}});return a.map((e,t)=>{let n=a[t-1],r=a[t+1];return{...e,start:0===t?0:(n.end+e.start)/2,end:r?(e.end+r.start)/2:e.end}})}let k=x(g,i,!1),b=x(y,o,!1),v=[{id:"ronaldo",start:0,end:10.08,lines:[{speaker:"HOST",text:"Ronaldo is <D | Dee> tier. || Bro has @hair-gel more || hair gel than @trophy trophies || at this point@/trophy@/hair-gel. || Built like || @greek-god a Greek god, || plays like || @greek-tragedy a Greek tragedy@/greek-tragedy@/greek-god. || But hey, || at least @penaldo-social he's got || the most followers || on Instagram@/penaldo-social."}]},{id:"messi",start:10.08,end:20.16,lines:[{speaker:"HOST",text:"Messi? Man won || a World Cup || @tired-dad looking like || somebody's tired dad@/tired-dad. || Walks around || @walks-around for 89 minutes, || touches the ball || three times, || and somehow || @hat-trick you just watched || a hat trick@/hat-trick@/walks-around. || Definitely <S | Ess> tier."}]}],w=x(v,l,!1),$=a([{src:(0,r.Ul)("reference-interview/scene-1.mp4"),start:k[0].start,end:k[0].end},{src:(0,r.Ul)("reference-interview/scene-2.mp4"),start:k[1].start,end:k[1].end},{src:(0,r.Ul)("reference-interview/scene-3.mp4"),start:k[2].start,end:k[2].end}]),M=a([{src:(0,r.Ul)("reference-podcast/scene-1.mp4"),start:b[0].start,end:b[0].end},{src:(0,r.Ul)("reference-podcast/scene-2.mp4"),start:b[1].start,end:b[1].end},{src:(0,r.Ul)("reference-podcast/scene-3.mp4"),start:b[2].start,end:b[2].end}]),C=a([{src:(0,r.Ul)("reference-ranking/scene-1.mp4"),start:0,end:10.08},{src:(0,r.Ul)("reference-ranking/scene-2.mp4"),start:10.08,end:20.16}]),E=[{id:"lifestyle",start:5.2,end:12,layer:"overlay",asset:(0,r.Ul)("reference-podcast/creatine.png")}],S=[{id:"hair-gel",start:2.1,end:3.9,layer:"overlay",asset:(0,r.Ul)("reference-ranking/broll-1.webp")},{id:"trophy",start:4.2,end:5.9,layer:"overlay",asset:(0,r.Ul)("reference-ranking/broll-2.webp")},{id:"greek-god",start:6.1,end:7.8,layer:"overlay",asset:(0,r.Ul)("reference-ranking/broll-3.webp")},{id:"greek-tragedy",start:8,end:9.7,layer:"overlay",asset:(0,r.Ul)("reference-ranking/broll-4.webp")},{id:"tired-dad",start:12.2,end:14.2,layer:"overlay",asset:(0,r.Ul)("reference-ranking/broll-5.webp")},{id:"walks-around",start:14.4,end:16.3,layer:"overlay",asset:(0,r.Ul)("reference-ranking/broll-6.webp")},{id:"hat-trick",start:17,end:19,layer:"overlay",asset:(0,r.Ul)("reference-ranking/broll-7.webp")}],j=k.map(({id:e,start:t,end:n})=>({id:e,start:t,end:n,layer:"scene"})),R=b.map(({id:e,start:t,end:n})=>({id:e,start:t,end:n,layer:"scene"})),A=w.map(({id:e,start:t,end:n})=>({id:e,start:t,end:n,layer:"scene"})),L=p(y,"podcast"),N=E.map(e=>{let t=L.get(e.id);return t?.start!==void 0&&void 0!==t.end?{...e,start:t.start,end:t.end}:e}),I=p(v,"ranking"),F=S.map(e=>{let t=I.get(e.id);return t?.start!==void 0&&void 0!==t.end?{...e,start:t.start,end:t.end}:e}),B=[{id:"penaldo-social",start:0,end:0,layer:"overlay"}].map(e=>{let t=I.get(e.id);return t?.start!==void 0&&void 0!==t.end?{...e,start:t.start,end:t.end}:e}),T={interview:{id:"interview",duration:$.duration,fullVideo:(0,r.Ul)("reference-interview/full.mp4"),fullPoster:(0,r.Ul)("reference-interview/poster/full.webp"),scenes:$.scenes,selections:j,words:u(g,"interview"),lines:f(g,[],"interview")},podcast:{id:"podcast",duration:M.duration,fullVideo:(0,r.Ul)("reference-podcast/full.mp4"),fullPoster:(0,r.Ul)("reference-podcast/poster/full.webp"),scenes:M.scenes,selections:[...R,...N],words:u(y,"podcast"),lines:f(y,E,"podcast")},ranking:{id:"ranking",duration:C.duration,fullVideo:(0,r.Ul)("reference-ranking/full.mp4"),fullPoster:(0,r.Ul)("reference-ranking/poster/full.webp"),scenes:C.scenes,selections:[...A,...F,...B],words:u(v,"ranking"),lines:f(v,F,"ranking")}}}}]);