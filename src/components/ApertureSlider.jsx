// Source: https://framer.com/m/ApertureSlider-SCBqis.js@dkgis5nOcJTWwIXfUKZX
import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { addPropertyControls, ControlType, useIsStaticRenderer } from "./_framerShim";

function fontCSS(font, defaults) {
  return {
    fontFamily: font?.fontFamily ?? defaults.fontFamily,
    fontSize: font?.fontSize ?? defaults.fontSize,
    fontWeight: font?.fontWeight ?? defaults.fontWeight,
    letterSpacing: font?.letterSpacing ?? defaults.letterSpacing,
    lineHeight: font?.lineHeight ?? defaults.lineHeight,
    textTransform: font?.textTransform ?? defaults.textTransform,
    fontStyle: font?.fontStyle,
    textAlign: font?.textAlign,
  };
}

function Arrow({ direction = "right" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <g transform={direction === "left" ? "rotate(180 12 12)" : undefined}>
        <path d="M5 12h13M13 5l7 7-7 7" />
      </g>
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 5v14M16 5v14" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 5l10 7-10 7z" />
    </svg>
  );
}

const componentStyles = `
.aperture-relay {
  --ar-ink: #f7f2ee;
  --ar-muted: rgba(247, 242, 238, 0.72);
  background: var(--ar-spine, #572b2b);
  color: var(--ar-ink);
  display: block;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 100dvh;
  overflow: hidden;
  position: relative;
  font-family: var(--font-methane);
  pointer-events: auto;
  transition: background-color 0.75s cubic-bezier(0.22, 1, 0.36, 1), color 0.75s cubic-bezier(0.22, 1, 0.36, 1);
}

.aperture-relay * {
  box-sizing: border-box;
}

.ar-stage {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: max(310px, var(--ar-spine-width, 32%));
  overflow: hidden;
  z-index: 0;
  background: var(--ar-spine, #572b2b);
  transition: background-color 0.75s cubic-bezier(0.22, 1, 0.36, 1);
}

.ar-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform-origin: center center;
  z-index: 0;
  pointer-events: none;
}

.ar-image picture,
.ar-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.ar-wash {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.04) 55%, rgba(0, 0, 0, 0.42) 100%);
  pointer-events: none;
  z-index: 1;
}

.ar-spine {
  position: absolute;
  top: 0;
  left: 0;
  width: max(310px, var(--ar-spine-width, 32%));
  height: 100%;
  padding: var(--ar-content-padding, 48px);
  background: var(--ar-left-bg, #572b2b);
  color: var(--ar-ink);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  z-index: 4;
  transition: background-color 0.75s cubic-bezier(0.22, 1, 0.36, 1), color 0.75s cubic-bezier(0.22, 1, 0.36, 1);
}

.ar-copy {
  margin: auto 0 0;
  position: relative;
  z-index: 1;
}

.ar-copy > p,
.ar-dock-head {
  color: var(--ar-muted);
  margin: 0;
}

.ar-copy h2 {
  margin: 14px 0 0;
  text-wrap: balance;
}

.ar-copy h2 span {
  display: block;
}

.ar-copy svg,
.ar-spine-controls svg {
  fill: none;
  width: 20px;
  height: 20px;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.6;
}

.ar-spine-controls button:nth-child(2) svg {
  width: 18px;
  height: 18px;
}

.ar-note {
  margin: clamp(24px, 4.5vh, 52px) 0 0;
  max-width: 340px;
  padding: 0;
  position: relative;
  z-index: 1;
}

.ar-note p {
  margin: 0;
}

.ar-spine-controls {
  align-items: center;
  display: flex;
  gap: 8px;
  margin-top: 24px;
  position: relative;
  z-index: 10;
  pointer-events: auto;
}

.ar-spine-controls button {
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 1px solid color-mix(in srgb, currentColor 22%, transparent);
  border-radius: 999px;
  color: var(--ar-ink);
  cursor: pointer;
  display: inline-flex;
  width: 44px;
  height: 44px;
  min-width: 44px;
  min-height: 44px;
  opacity: 0.88;
  padding: 0;
  position: relative;
  z-index: 11;
  pointer-events: auto;
  touch-action: manipulation;
  transition: opacity 0.18s ease, transform 0.18s ease, background-color 0.2s ease;
}

.ar-spine-controls button:hover {
  opacity: 1;
  background-color: color-mix(in srgb, currentColor 10%, transparent);
  transform: translateX(2px);
}

.ar-spine-controls button:first-child:hover {
  transform: translateX(-2px);
}

.ar-dock {
  position: absolute;
  bottom: clamp(24px, 4vw, 44px);
  left: calc(max(310px, var(--ar-spine-width, 32%)) + clamp(20px, 3vw, 44px));
  right: clamp(20px, 3vw, 44px);
  padding: 14px 16px;
  border-radius: 16px;
  background: rgba(15, 15, 18, 0.42);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: #ffffff;
  z-index: 5;
}

.ar-dock-head {
  margin-bottom: 10px;
  color: rgba(255, 255, 255, 0.78);
}

.ar-cells {
  display: grid;
  gap: 10px;
  grid-template-columns: repeat(var(--ar-thumb-count), minmax(0, 1fr));
}

.ar-cells button {
  background: transparent;
  border: 0;
  color: #ffffff;
  cursor: pointer;
  min-width: 0;
  min-height: 44px;
  padding: 0;
  text-align: left;
  touch-action: manipulation;
}

.ar-cell-image {
  display: block;
  width: 100%;
  height: clamp(56px, 7.5vh, 84px);
  border-radius: 8px;
  overflow: hidden;
  filter: saturate(0.68) brightness(0.72);
  transition: filter 0.28s ease, transform 0.28s ease;
}

.ar-cell-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.ar-cells button b {
  display: block;
  margin-top: 6px;
  opacity: 0.68;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ar-cells button:hover .ar-cell-image,
.ar-cells button.is-active .ar-cell-image {
  filter: saturate(1) brightness(1);
  transform: translateY(-3px);
}

.ar-cells button:hover b,
.ar-cells button.is-active b {
  opacity: 1;
}

@media (max-width: 900px) {
  .aperture-relay {
    display: flex;
    flex-direction: column;
    min-height: 100dvh;
    height: auto;
  }

  .ar-stage {
    position: relative;
    inset: auto;
    left: auto;
    width: 100%;
    height: 46dvh;
    min-height: 290px;
  }

  .ar-spine {
    position: relative;
    top: auto;
    left: auto;
    width: 100%;
    height: auto;
    flex: 1 1 auto;
    padding: 24px 20px 28px;
    justify-content: flex-start;
    gap: 14px;
  }

  .ar-copy {
    margin: 0;
  }

  .ar-copy h2 {
    margin-top: 8px;
  }

  .ar-note {
    margin: 0;
    max-width: 100%;
  }

  .ar-spine-controls {
    margin-top: 8px;
  }

  .ar-dock {
    position: relative;
    bottom: auto;
    left: auto;
    right: auto;
    margin: 0 20px 24px;
    padding: 12px;
    background: color-mix(in srgb, var(--ar-ink) 8%, transparent);
    backdrop-filter: none;
    color: var(--ar-ink);
  }

  .ar-dock-head {
    color: var(--ar-muted);
  }

  .ar-cells button {
    color: var(--ar-ink);
  }

  .ar-cells {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 8px;
  }

  .ar-cell-image {
    height: 52px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .aperture-relay,
  .ar-stage,
  .ar-spine,
  .ar-cell-image {
    transition-duration: 0.01ms !important;
  }
}
`;

export default function ApertureSlider(props) {
  const {
    projects = [],
    selectedProjectsLabel = "Collection",
    autoPlay = true,
    interval = 7.04,
    panelWidth = 34,
    contentPadding = 48,
    categoryFont,
    titleFont,
    statementFont,
    thumbnailFont,
    showThumbnails = true,
    thumbnailLimit = 4,
    style,
  } = props;

  const isStaticRenderer = useIsStaticRenderer();
  const reduceMotion = useReducedMotion();
  const rootRef = React.useRef(null);
  const [isInViewport, setIsInViewport] = React.useState(false);

  React.useEffect(() => {
    if (isStaticRenderer) return;
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === "undefined") {
      setIsInViewport(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setIsInViewport(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, [isStaticRenderer]);

  const slides = projects;
  const [index, setIndex] = React.useState(0);
  const [direction, setDirection] = React.useState(1);
  const [paused, setPaused] = React.useState(false);
  const [hovered, setHovered] = React.useState(false);
  const pointerStart = React.useRef(null);

  const total = slides.length;
  const safeIndex = total > 0 ? Math.min(index, total - 1) : 0;
  const active = slides[safeIndex];

  const visibleThumbnailCount = Math.min(Math.max(1, Math.floor(thumbnailLimit)), total);
  const visibleProjects = Array.from({ length: visibleThumbnailCount }, (_, position) => ({
    project: slides[position],
    projectIndex: position,
  }));

  const goTo = React.useCallback(
    (target, requestedDirection) => {
      if (total < 2) return;
      const next = ((target % total) + total) % total;
      if (next === safeIndex) return;
      const motionDirection =
        requestedDirection ??
        (safeIndex === total - 1 && next === 0
          ? 1
          : safeIndex === 0 && next === total - 1
            ? -1
            : next > safeIndex
              ? 1
              : -1);
      setDirection(motionDirection);
      setIndex(next);
    },
    [safeIndex, total]
  );

  // Autoplay only advances while Catalogue is in view (pauses off-screen & under reduced motion)
  React.useEffect(() => {
    if (isStaticRenderer || reduceMotion) return;
    if (!autoPlay || paused || hovered || !isInViewport || total < 2) return;
    const id = window.setTimeout(() => goTo(safeIndex + 1, 1), Math.max(2, interval) * 1000);
    return () => window.clearTimeout(id);
  }, [isStaticRenderer, reduceMotion, autoPlay, paused, hovered, isInViewport, total, interval, safeIndex, goTo]);

  const onPointerDown = (event) => {
    if (isStaticRenderer) return;
    pointerStart.current = event.clientX;
  };

  const onPointerUp = (event) => {
    if (isStaticRenderer || pointerStart.current === null) return;
    const distance = event.clientX - pointerStart.current;
    pointerStart.current = null;
    if (Math.abs(distance) < 42) return;
    goTo(distance < 0 ? safeIndex + 1 : safeIndex - 1, distance < 0 ? 1 : -1);
  };

  const titleParts = (active?.title || "").split(" ");

  const apertureVariants = reduceMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        initial: (entryDirection) => ({
          clipPath: entryDirection > 0 ? "circle(18% at 82% 50%)" : "circle(18% at 18% 50%)",
          scale: 1.24,
          opacity: 0.96,
        }),
        animate: {
          clipPath: "circle(150% at 50% 50%)",
          scale: 1,
          opacity: 1,
        },
        exit: {
          clipPath: "circle(150% at 50% 50%)",
          opacity: 0,
          scale: 1.06,
        },
      };

  const activeBg = active?.bgColor || "#572b2b";
  const activeInk = active?.inkColor || "#f7f2ee";
  const activeMuted = active?.mutedColor || "rgba(247, 242, 238, 0.72)";

  const componentStyle = {
    ...style,
    "--ar-spine": activeBg,
    "--ar-left-bg": activeBg,
    "--ar-ink": activeInk,
    "--ar-muted": activeMuted,
    "--ar-spine-width": `${panelWidth}%`,
    "--ar-content-padding": `${contentPadding}px`,
    "--ar-thumb-count": visibleThumbnailCount,
  };

  if (!active) return null;

  return (
    <div
      ref={rootRef}
      className="aperture-relay"
      style={componentStyle}
      tabIndex={0}
      aria-label="020 Shoe Game Product Catalogue"
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") goTo(safeIndex + 1, 1);
        if (event.key === "ArrowLeft") goTo(safeIndex - 1, -1);
      }}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      <style>{componentStyles}</style>

      <div
        className="ar-stage"
        aria-label={`${active.title} showcase`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <AnimatePresence mode="sync" initial={false} custom={direction}>
          <motion.div
            key={`image-${safeIndex}`}
            className="ar-image"
            variants={apertureVariants}
            custom={direction}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: reduceMotion ? 0.15 : 1.04, ease: [0.77, 0, 0.175, 1] }}
          >
            <picture>
              <source
                type="image/avif"
                srcSet={active.media.avifSrcSet}
                sizes="(max-width: 900px) 100vw, 68vw"
              />
              <source
                type="image/webp"
                srcSet={active.media.webpSrcSet}
                sizes="(max-width: 900px) 100vw, 68vw"
              />
              <img
                src={active.media.defaultWebp}
                alt={active.alt}
                width={active.media.width}
                height={active.media.height}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </picture>
          </motion.div>
        </AnimatePresence>
        <div className="ar-wash" />
      </div>

      <aside className="ar-spine" aria-label="Active catalogue item">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`copy-${safeIndex}`}
            className="ar-copy"
            initial={reduceMotion ? { opacity: 0 } : { y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { y: -14, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0.12 : 0.45, ease: [0.23, 1, 0.32, 1] }}
          >
            <p
              style={fontCSS(categoryFont, {
                fontFamily: "var(--font-methane)",
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.14em",
                lineHeight: 1.2,
                textTransform: "uppercase",
              })}
            >
              {active.category}
            </p>
            <h2
              style={fontCSS(titleFont, {
                fontFamily: "var(--font-methane)",
                fontSize: "clamp(2.25rem, 4.5vw, 3.75rem)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                lineHeight: 0.96,
                textTransform: "none",
              })}
            >
              {titleParts[0]}
              {titleParts.length > 1 && <span>{titleParts.slice(1).join(" ")}</span>}
            </h2>
          </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`note-${safeIndex}`}
            className="ar-note"
            initial={reduceMotion ? { opacity: 0 } : { y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { y: -8, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0.12 : 0.34, ease: [0.23, 1, 0.32, 1] }}
          >
            <p
              style={fontCSS(statementFont, {
                fontFamily: "var(--font-methane)",
                fontSize: "clamp(0.95rem, 1.3vw, 1.08rem)",
                fontWeight: 400,
                letterSpacing: "0em",
                lineHeight: 1.6,
                textTransform: "none",
              })}
            >
              {active.statement}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="ar-spine-controls">
          <button
            type="button"
            onClick={() => goTo(safeIndex - 1, -1)}
            aria-label="Previous category"
          >
            <Arrow direction="left" />
          </button>
          <button
            type="button"
            onClick={() => setPaused((state) => !state)}
            aria-label={paused ? "Resume autoplay" : "Pause autoplay"}
            aria-pressed={paused}
          >
            {paused ? <PlayIcon /> : <PauseIcon />}
          </button>
          <button
            type="button"
            onClick={() => goTo(safeIndex + 1, 1)}
            aria-label="Next category"
          >
            <Arrow />
          </button>
        </div>
      </aside>

      {showThumbnails && (
        <div className="ar-dock" aria-label="Select a category">
          <div className="ar-dock-head">
            <span
              style={fontCSS(thumbnailFont, {
                fontFamily: "var(--font-methane)",
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.08em",
                lineHeight: 1.2,
                textTransform: "uppercase",
              })}
            >
              {selectedProjectsLabel}
            </span>
          </div>
          <div className="ar-cells">
            {visibleProjects.map(({ project, projectIndex }) => (
              <button
                key={`${project.title}-${projectIndex}`}
                className={projectIndex === safeIndex ? "is-active" : ""}
                type="button"
                onClick={() => goTo(projectIndex)}
                aria-label={`Show ${project.title}`}
              >
                <span className="ar-cell-image">
                  <picture>
                    <source type="image/avif" srcSet={project.media.mobileAvif} />
                    <source type="image/webp" srcSet={project.media.mobileWebp} />
                    <img
                      src={project.media.mobileWebp}
                      alt=""
                      width={240}
                      height={240}
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                </span>
                <b
                  style={fontCSS(thumbnailFont, {
                    fontFamily: "var(--font-methane)",
                    fontSize: "0.75rem",
                    fontWeight: 500,
                    letterSpacing: "0.01em",
                    lineHeight: 1.2,
                  })}
                >
                  {project.shortLabel || project.title}
                </b>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

addPropertyControls(ApertureSlider, {
  projects: { type: ControlType.Array },
});
