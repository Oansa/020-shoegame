// Source: https://framer.com/m/ShapeTransitionCard-C1LWmL.js@0KlrE2SWNd0SRs5s0Z54
import React, {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  startTransition,
} from "react";
import { animate, AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { addPropertyControls, ControlType, useIsStaticRenderer } from "./_framerShim";

const G = (c, r, w, h) => [c / 12, r / 8, w / 12, h / 8];
const Z = [0.5, 0.5, 0, 0];

// Desktop/tablet staircase presets (plus compact mobile-friendly diagonal steps)
const PRESETS = {
  staggered: [
    [G(8, 0, 4, 3), G(5, 5, 3, 3), G(0, 5, 5, 3), Z, Z],
    [G(8, 0, 2, 3), G(6, 5, 2, 3), G(2, 5, 4, 3), G(0, 0, 2, 3), G(10, 5, 2, 3)],
    [G(8, 5, 2, 3), G(6, 0, 2, 3), G(2, 5, 4, 3), G(0, 0, 2, 3), G(10, 0, 2, 3)],
  ],
  corners: [
    [G(0, 0, 3, 3), G(9, 5, 3, 3), G(0, 5, 5, 3), G(10, 0, 2, 2), Z],
    [G(9, 0, 3, 3), G(0, 5, 3, 3), G(7, 5, 5, 3), G(0, 0, 2, 2), Z],
    [G(0, 5, 3, 3), G(9, 0, 3, 3), G(0, 0, 5, 3), G(10, 6, 2, 2), Z],
  ],
  steps: [
    [G(8.5, 0.85, 3.5, 2.5), G(5.2, 3.35, 3.8, 2.2), G(0, 5.55, 6.2, 2.45), Z, Z],
    [G(0, 0.85, 3.5, 2.5), G(3.2, 3.35, 3.8, 2.2), G(5.8, 5.55, 6.2, 2.45), Z, Z],
    [G(7.8, 5.55, 4.2, 2.45), G(4.5, 3.35, 3.8, 2.2), G(0, 0.85, 5.8, 2.5), Z, Z],
  ],
  stepsMobile: [
    [G(5.8, 1.0, 6.2, 1.9), G(2.4, 3.05, 7.2, 2.0), G(0, 5.3, 9.5, 2.7), Z, Z],
    [G(0, 1.0, 6.2, 1.9), G(2.4, 3.05, 7.2, 2.0), G(2.5, 5.3, 9.5, 2.7), Z, Z],
    [G(4.8, 5.7, 7.2, 2.3), G(2.4, 3.4, 7.2, 2.0), G(0, 1.0, 9.5, 2.3), Z, Z],
  ],
  strip: [
    [G(6, 5, 3, 3), G(9, 5, 3, 3), G(0, 5, 6, 3), Z, Z],
    [G(6, 0, 3, 3), G(9, 0, 3, 3), G(0, 0, 6, 3), Z, Z],
    [G(6, 0, 3, 3), G(9, 5, 3, 3), G(0, 5, 6, 3), Z, Z],
  ],
  windows: [
    [G(1, 1, 3, 3), G(8, 1, 3, 3), G(3, 5, 6, 2), Z, Z],
    [G(8, 1, 3, 3), G(1, 4, 3, 3), G(1, 1, 6, 2), Z, Z],
    [G(4, 1, 3, 3), G(8, 4, 3, 3), G(1, 5, 5, 2), Z, Z],
  ],
};

function edgesOf(r) {
  const [x, y, w, h] = r;
  if (w <= 0 || h <= 0) return [x, y, x, y];
  const e = 0.002;
  return [
    x <= e ? -1 : x,
    y <= e ? -1 : y,
    x + w >= 1 - e ? 2 : x + w,
    y + h >= 1 - e ? 2 : y + h,
  ];
}

const lerp = (a, b, t) => a + (b - a) * t;
const lerp4 = (a, b, t) => [
  lerp(a[0], b[0], t),
  lerp(a[1], b[1], t),
  lerp(a[2], b[2], t),
  lerp(a[3], b[3], t),
];
const mod = (a, n) => ((a % n) + n) % n;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

const SLOT_COUNT = 5;
const TILE_COUNT = 3;
const STATE_COUNT = 3;
const THRESHOLD_SLOPE = 20;
const SIGMA_PER_RADIUS = 0.5;
const DESIGN_W = 640;
const DESIGN_H = 260;
const EASE_OUT = [0.22, 1, 0.36, 1];

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

function normalizeSlides(props) {
  const list = props.slides && props.slides.length ? props.slides : [];
  return list.slice(0, 5).map((s) => ({
    src: s.image?.src || s.src || "",
    alt: s.image?.alt || s.alt || "",
    textColor: s.textColor,
    mutedColor: s.mutedColor,
    textShadow: s.textShadow,
    tiles: [s.tile1, s.tile2, s.tile3].map((t) => t || { kind: "empty" }),
  }));
}

export default function ShapeTransitionCard(props) {
  const { style, activeStep } = props;
  const slides = useMemo(() => normalizeSlides(props), [props.slides]);
  const slideCount = slides.length;

  const shape = {
    preset: "steps",
    radius: 16,
    tilePadding: 14,
    previewState: 1,
    ...(props.shapeSettings || {}),
  };

  const mo = {
    trigger: "external",
    interval: 6.9,
    intro: "rise",
    transition: { type: "spring", duration: 0.9, bounce: 0.12 },
    stagger: 0.08,
    imageEffect: "zoom",
    imageDuration: 0.9,
    ...(props.motionSettings || {}),
  };

  const col = {
    textColor: "#141414",
    mutedColor: "#3E3E42",
    ...(props.colorSettings || {}),
  };

  const ty = {
    valueFont: {},
    labelFont: {},
    headingFont: {},
    extrasFont: {},
    uppercase: true,
    ...(props.typeSettings || {}),
  };

  const isStatic = useIsStaticRenderer();
  const reduce = useReducedMotion();
  const wrapRef = useRef(null);
  const inView = useInView(wrapRef, { amount: 0.1 });
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const maskId = `stc-m-${uid}`;
  const filterId = `stc-f-${uid}`;

  const [size, setSize] = useState({ w: 0, h: 0 });
  const sizeRef = useRef(size);
  sizeRef.current = size;

  const isNarrow = size.w > 0 && size.w < 640;
  const preset =
    shape.preset === "steps" && isNarrow
      ? "stepsMobile"
      : PRESETS[shape.preset]
        ? shape.preset
        : "steps";

  const maskRects = useRef([]);
  const curtainRect = useRef(null);
  const imageEls = useRef([]);
  const tileEls = useRef([]);
  const innerEls = useRef([]);
  const fadeRoot = useRef(null);
  const measureEls = useRef([]);

  const slots = useRef([]);
  const targetStep = useRef(0);
  const anims = useRef([]);
  const curtain = useRef(0);
  const fadeP = useRef(1);
  const introRan = useRef(false);
  const curImg = useRef(0);
  const prevImg = useRef(-1);
  const imgQ = useRef(1);
  const imgAnim = useRef(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const [naturals, setNaturals] = useState([]);

  const cfg = useRef({ preset, mo, reduce: false, imageCount: slideCount, introKey: mo.intro });
  cfg.current = {
    preset,
    mo,
    reduce: !!reduce,
    imageCount: slideCount,
    introKey: reduce ? "none" : mo.intro,
  };
  const introKey = cfg.current.introKey;

  const { w, h } = size;
  const k = w > 0 && h > 0 ? clamp(Math.min(w / DESIGN_W, h / DESIGN_H), 0.55, 1.65) : 1;
  const kc = clamp(k, 0.55, 1.5);
  const radiusEff = shape.radius * kc;
  const padPx = shape.tilePadding * kc;
  const sigma = Math.max(0.3, radiusEff * SIGMA_PER_RADIUS);
  const pad = Math.ceil(sigma * 4);

  const render = useCallback(() => {
    const { w: cw, h: ch } = sizeRef.current;
    if (!cw || !ch) return;
    const intro = cfg.current.introKey;

    for (let i = 0; i < SLOT_COUNT; i++) {
      const s = slots.current[i];
      if (!s) continue;
      let box = lerp4(s.boxFrom, s.boxTo, s.t);
      let edge = lerp4(s.edgeFrom, s.edgeTo, s.t);
      const ap = s.appear;
      if (intro === "notch" && ap < 1) {
        const cx = box[0] + box[2] / 2;
        const cy = box[1] + box[3] / 2;
        box = lerp4([cx, cy, 0, 0], box, Math.max(0, ap));
        edge = lerp4([cx, cy, cx, cy], edge, Math.max(0, ap));
      }
      const m = maskRects.current[i];
      if (m) {
        m.setAttribute("x", String(edge[0] * cw));
        m.setAttribute("y", String(edge[1] * ch));
        m.setAttribute("width", String(Math.max(0, (edge[2] - edge[0]) * cw)));
        m.setAttribute("height", String(Math.max(0, (edge[3] - edge[1]) * ch)));
      }
      const el = tileEls.current[i];
      if (el) {
        el.style.transform = `translate3d(${box[0] * cw}px, ${box[1] * ch}px, 0)`;
        el.style.width = `${Math.max(0, box[2] * cw)}px`;
        el.style.height = `${Math.max(0, box[3] * ch)}px`;
        el.style.opacity = String(Math.min(1, Math.max(0, ap)));
        const inner = innerEls.current[i];
        if (inner) {
          inner.style.transform = `translate3d(0, ${(1 - Math.min(1, Math.max(0, ap))) * 10}px, 0)`;
        }
      }
    }

    const c = curtainRect.current;
    if (c) {
      c.setAttribute("x", String(-cw));
      c.setAttribute("y", String(-ch));
      c.setAttribute("width", String(cw * 3));
      c.setAttribute("height", String(Math.max(0, ch * (1 + curtain.current))));
    }

    const effect = cfg.current.mo.imageEffect;
    const q = imgQ.current;
    const cx = cw / 2;
    const cy = ch / 2;
    for (let idx = 0; idx < cfg.current.imageCount; idx++) {
      const el = imageEls.current[idx];
      if (!el) continue;
      let o = 0;
      let sc = 1;
      let tx = 0;
      if (idx === curImg.current) {
        o = 1;
        if (effect === "fade") o = q;
        if (effect === "zoom") {
          o = Math.min(1, q * 1.7);
          sc = 1.16 - 0.16 * q;
        }
        if (effect === "slide") tx = (1 - q) * cw * 0.9;
      } else if (idx === prevImg.current && q < 1 && effect !== "none") {
        o = 1;
        if (effect === "zoom") sc = 1 + 0.05 * q;
        if (effect === "slide") tx = -q * cw * 0.25;
      }
      el.setAttribute("opacity", String(o));
      el.setAttribute(
        "transform",
        `translate(${tx} 0) translate(${cx} ${cy}) scale(${sc}) translate(${-cx} ${-cy})`
      );
    }

    const f = fadeRoot.current;
    if (f) f.style.opacity = String(fadeP.current);
  }, []);

  const resetSlots = useCallback((stateIdx, shown) => {
    const st = PRESETS[cfg.current.preset][stateIdx];
    slots.current = st.map((r) => ({
      boxFrom: r,
      boxTo: r,
      edgeFrom: edgesOf(r),
      edgeTo: edgesOf(r),
      t: 1,
      appear: shown ? 1 : 0,
    }));
  }, []);

  const goTo = useCallback(
    (next, instant = false) => {
      if (next === targetStep.current && slots.current.length) return;
      targetStep.current = next;
      const idx = mod(next, STATE_COUNT);
      const st = PRESETS[cfg.current.preset][idx];
      const { transition, stagger, imageDuration } = cfg.current.mo;
      const snap = instant || cfg.current.reduce;

      slots.current.forEach((s, i) => {
        s.boxFrom = lerp4(s.boxFrom, s.boxTo, s.t);
        s.edgeFrom = lerp4(s.edgeFrom, s.edgeTo, s.t);
        s.boxTo = st[i];
        s.edgeTo = edgesOf(st[i]);
        s.t = 0;
        anims.current[i]?.stop();
        if (snap) {
          s.t = 1;
        } else {
          anims.current[i] = animate(0, 1, {
            ...(transition || {}),
            delay: i * (stagger || 0),
            onUpdate: (v) => {
              s.t = v;
              render();
            },
            onComplete: () => {
              s.t = 1;
              render();
            },
          });
        }
      });

      const count = cfg.current.imageCount;
      const nextImg = mod(next, count);
      if (nextImg !== curImg.current) {
        imgAnim.current?.stop();
        prevImg.current = curImg.current;
        curImg.current = nextImg;
        imgQ.current = snap ? 1 : 0;
        startTransition(() => setSlideIdx(nextImg));
        if (!snap) {
          imgAnim.current = animate(0, 1, {
            duration: imageDuration,
            ease: EASE_OUT,
            onUpdate: (v) => {
              imgQ.current = v;
              render();
            },
            onComplete: () => {
              imgQ.current = 1;
              prevImg.current = -1;
              render();
            },
          });
        } else {
          prevImg.current = -1;
        }
      }
      render();
    },
    [render]
  );

  // Measure card
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || typeof ResizeObserver === "undefined") return;
    const measure = () => {
      const cw = Math.round(wrap.clientWidth);
      const ch = Math.round(wrap.clientHeight);
      if (cw !== sizeRef.current.w || ch !== sizeRef.current.h) {
        sizeRef.current = { w: cw, h: ch };
        startTransition(() => setSize({ w: cw, h: ch }));
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);

  const contentKey = useMemo(
    () =>
      JSON.stringify([
        slides.map((s) => s.tiles),
        ty.valueFont,
        ty.labelFont,
        ty.headingFont,
        ty.extrasFont,
        ty.uppercase,
      ]),
    [slides, props.typeSettings]
  );

  useEffect(() => {
    const read = () => {
      const next = slides.map((_, si) =>
        Array.from({ length: TILE_COUNT }).map((__, ti) => {
          const el = measureEls.current[si * TILE_COUNT + ti];
          return el ? [el.offsetWidth, el.offsetHeight] : [0, 0];
        })
      );
      startTransition(() =>
        setNaturals((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next))
      );
    };
    read();
    let ro = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(read);
      measureEls.current.forEach((el) => el && ro.observe(el));
    }
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(read).catch(() => {});
    }
    return () => ro?.disconnect();
  }, [contentKey, slides]);

  const scales = useMemo(() => {
    return slides.map((_, si) =>
      Array.from({ length: TILE_COUNT }).map((__, ti) => {
        const nat = naturals[si]?.[ti];
        if (!nat || !nat[0] || !nat[1] || !w || !h) return k;
        let minW = Infinity;
        let minH = Infinity;
        PRESETS[preset].forEach((state) => {
          const r = state[ti];
          if (r[2] > 0 && r[3] > 0) {
            minW = Math.min(minW, r[2] * w);
            minH = Math.min(minH, r[3] * h);
          }
        });
        const availW = Math.max(8, minW - 2 * padPx);
        const availH = Math.max(8, minH - 2 * padPx);
        const f = Math.min(1, availW / (nat[0] * k), availH / (nat[1] * k));
        return k * f;
      })
    );
  }, [slides, naturals, preset, w, h, k, padPx]);

  useIsoLayoutEffect(() => {
    const step = isStatic
      ? clamp(Math.round(Number(shape.previewState) || 1), 1, 5) - 1
      : introRan.current
        ? targetStep.current
        : 0;
    const intro = cfg.current.introKey;
    const hidden = !isStatic && !introRan.current && intro !== "none";
    anims.current.forEach((a) => a?.stop());
    targetStep.current = step;
    resetSlots(mod(step, STATE_COUNT), !hidden || intro === "rise");
    if (hidden && intro === "rise") {
      slots.current.forEach((s) => (s.appear = 0));
      curtain.current = 1;
    } else {
      curtain.current = 0;
    }
    fadeP.current = hidden && intro === "fade" ? 0 : 1;
    if (hidden && intro === "notch") slots.current.forEach((s) => (s.appear = 0));
    if (!hidden) slots.current.forEach((s) => (s.appear = 1));
    curImg.current = mod(step, slideCount);
    prevImg.current = -1;
    imgQ.current = 1;
    startTransition(() => setSlideIdx(curImg.current));
    render();
  }, [preset, isStatic, shape.previewState, introKey, slideCount, size.w, size.h]);

  useEffect(() => {
    if (isStatic || !inView || introRan.current) return;
    introRan.current = true;
    const intro = cfg.current.introKey;
    const { transition, stagger } = cfg.current.mo;
    if (intro === "none") return;
    if (intro === "rise") {
      animate(1, 0, {
        duration: 1.0,
        ease: EASE_OUT,
        onUpdate: (v) => {
          curtain.current = v;
          render();
        },
        onComplete: () => {
          curtain.current = 0;
          render();
        },
      });
    }
    if (intro === "fade") {
      animate(0, 1, {
        duration: 0.9,
        ease: "easeOut",
        onUpdate: (v) => {
          fadeP.current = v;
          render();
        },
      });
    }
    slots.current.forEach((s, i) => {
      animate(0, 1, {
        ...(intro === "notch" ? transition || {} : { duration: 0.65, ease: EASE_OUT }),
        delay: (intro === "notch" ? 0.05 : 0.35) + i * (stagger || 0),
        onUpdate: (v) => {
          s.appear = v;
          render();
        },
        onComplete: () => {
          s.appear = 1;
          render();
        },
      });
    });
  }, [inView, isStatic, render]);

  // Sync with external shared slide step: animate tiles when visible, snap cleanly when off-screen
  useEffect(() => {
    if (typeof activeStep !== "number") return;
    if (activeStep === targetStep.current) return;
    goTo(activeStep, !inView);
  }, [activeStep, inView, goTo]);

  const order = useMemo(() => {
    const idx = slides.map((_, i) => i);
    return idx.sort((a, b) => Number(a === slideIdx) - Number(b === slideIdx));
  }, [slides, slideIdx]);

  const upper = ty.uppercase ? "uppercase" : "none";
  const current = slides[Math.min(slideIdx, slideCount - 1)];
  const activeTextColor = current?.textColor || col.textColor;
  const activeMutedColor = current?.mutedColor || col.mutedColor;
  const activeTextShadow = current?.textShadow || "none";

  const renderTile = (t, measure, slideTextColor, slideMutedColor, slideShadow) => {
    if (!t || t.kind === "empty") return null;
    if (t.kind === "heroTitle") {
      return (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 4,
            minWidth: 0,
            textShadow: slideShadow,
          }}
        >
          <h1
            style={{
              ...ty.valueFont,
              color: slideTextColor,
              textTransform: upper,
              margin: 0,
              whiteSpace: "nowrap",
              transition: "color 0.75s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {t.title}
          </h1>
          {t.subtitle && (
            <p
              style={{
                ...ty.headingFont,
                color: slideMutedColor,
                textTransform: upper,
                margin: 0,
                whiteSpace: "nowrap",
                transition: "color 0.75s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {t.subtitle}
            </p>
          )}
        </div>
      );
    }

    if (t.kind === "heroCopy") {
      return (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 4,
            minWidth: 0,
            maxWidth: measure ? "24ch" : "100%",
            textShadow: slideShadow,
          }}
        >
          {t.lines?.map((line, idx) => (
            <p
              key={idx}
              style={{
                ...ty.labelFont,
                color: idx === 0 ? slideTextColor : slideMutedColor,
                textTransform: upper,
                margin: 0,
                whiteSpace: "normal",
                transition: "color 0.75s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {line}
            </p>
          ))}
        </div>
      );
    }

    return null;
  };

  const stagger = mo.stagger || 0;

  return (
    <div
      ref={wrapRef}
      role="group"
      style={{
        ...style,
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        WebkitTapHighlightColor: "transparent",
      }}
    >
      {w > 0 && h > 0 && (
        <svg
          ref={fadeRoot}
          width={w}
          height={h}
          viewBox={`0 0 ${w} ${h}`}
          aria-hidden="true"
          style={{ position: "absolute", inset: 0, display: "block", overflow: "hidden" }}
        >
          <defs>
            <filter
              id={filterId}
              filterUnits="userSpaceOnUse"
              x={-pad}
              y={-pad}
              width={w + pad * 2}
              height={h + pad * 2}
              colorInterpolationFilters="sRGB"
            >
              <feGaussianBlur stdDeviation={sigma} />
              <feComponentTransfer>
                <feFuncR type="linear" slope={THRESHOLD_SLOPE} intercept={(1 - THRESHOLD_SLOPE) / 2} />
                <feFuncG type="linear" slope={THRESHOLD_SLOPE} intercept={(1 - THRESHOLD_SLOPE) / 2} />
                <feFuncB type="linear" slope={THRESHOLD_SLOPE} intercept={(1 - THRESHOLD_SLOPE) / 2} />
                <feFuncA type="linear" slope={THRESHOLD_SLOPE} intercept={(1 - THRESHOLD_SLOPE) / 2} />
              </feComponentTransfer>
            </filter>
            <mask id={maskId} maskUnits="userSpaceOnUse" x={0} y={0} width={w} height={h}>
              <g filter={`url(#${filterId})`}>
                <rect x={0} y={0} width={w} height={h} fill="#fff" />
                {Array.from({ length: SLOT_COUNT }).map((_, i) => (
                  <rect
                    key={i}
                    ref={(el) => {
                      maskRects.current[i] = el;
                    }}
                    fill="#fff"
                  />
                ))}
                <rect ref={curtainRect} fill="#000" />
              </g>
            </mask>
          </defs>
          <g mask={`url(#${maskId})`}>
            {order.map((idx) => (
              <image
                key={idx}
                ref={(el) => {
                  imageEls.current[idx] = el;
                }}
                href={slides[idx].src}
                x={0}
                y={0}
                width={w}
                height={h}
                preserveAspectRatio="xMidYMid slice"
              />
            ))}
          </g>
        </svg>
      )}

      {w > 0 &&
        Array.from({ length: TILE_COUNT }).map((_, i) => {
          const sc = scales[slideIdx]?.[i] || k;
          return (
            <div
              key={i}
              ref={(el) => {
                tileEls.current[i] = el;
              }}
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                boxSizing: "border-box",
                padding: padPx,
                display: "flex",
                alignItems: "center",
                overflow: "hidden",
                background: "transparent",
                borderRadius: radiusEff,
                opacity: 0,
                willChange: "transform, width, height",
                pointerEvents: "none",
              }}
            >
              <div
                ref={(el) => {
                  innerEls.current[i] = el;
                }}
                style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", width: "100%", minWidth: 0 }}
              >
                <AnimatePresence initial={false}>
                  <motion.div
                    key={slideIdx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: reduce ? 0 : 0.55,
                        delay: reduce ? 0 : i * stagger + 0.1,
                        ease: EASE_OUT,
                      },
                    }}
                    exit={{
                      opacity: 0,
                      y: -10,
                      transition: {
                        duration: reduce ? 0 : 0.28,
                        delay: reduce ? 0 : i * stagger * 0.5,
                        ease: "easeIn",
                      },
                    }}
                    style={{
                      gridArea: "1 / 1",
                      width: `${100 / sc}%`,
                      originX: 0,
                      originY: 0.5,
                      scale: sc,
                    }}
                  >
                    {renderTile(
                      current?.tiles[i],
                      false,
                      activeTextColor,
                      activeMutedColor,
                      activeTextShadow
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          );
        })}

      {/* Hidden natural-size measurement layer */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 0,
          height: 0,
          overflow: "hidden",
          visibility: "hidden",
          pointerEvents: "none",
        }}
      >
        {slides.map((sl, si) =>
          sl.tiles.map((t, ti) => (
            <div
              key={`${si}-${ti}`}
              ref={(el) => {
                measureEls.current[si * TILE_COUNT + ti] = el;
              }}
              style={{ position: "absolute", left: 0, top: 0, width: "max-content" }}
            >
              {renderTile(t, true, activeTextColor, activeMutedColor, activeTextShadow)}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

ShapeTransitionCard.displayName = "Shape Transition Card";
addPropertyControls(ShapeTransitionCard, {
  slides: { type: ControlType.Array },
});
