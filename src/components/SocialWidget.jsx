// Source: https://framer.com/m/Social-Widget-76nuq6.js@AcJJndrAwMnplzX7BE0L
import * as React from "react";
import { motion, MotionConfigContext, useReducedMotion } from "framer-motion";
import { addPropertyControls, ControlType } from "./_framerShim";

const SPRING_TRANSITION = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" };

// Exact Link SVG from Framer SocialButton submodule
function LinkGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
      <path
        d="M3.506 2.312L4.537 1.281C5.357 0.461 6.469 0 7.628 0C8.788 0 9.9 0.461 10.719 1.281C11.539 2.1 12 3.212 12 4.372C12 5.531 11.539 6.643 10.719 7.462L8.434 9.748L7.464 10.717C6.644 11.538 5.53 11.999 4.37 11.998C3.209 11.997 2.096 11.535 1.277 10.713C0.428 9.864 -0.033 8.703 0.002 7.504"
        transform="translate(9.748 3.752)"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.494 9.686L7.463 10.717C6.642 11.538 5.528 11.999 4.368 11.998C3.207 11.997 2.094 11.535 1.275 10.713C-0.427 9.005 -0.425 6.241 1.281 4.536L4.536 1.281C5.355 0.461 6.467 0 7.627 0C8.786 0 9.898 0.461 10.718 1.281C11.57 2.129 12.033 3.292 11.998 4.494"
        transform="translate(2.252 8.25)"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Exact WhatsApp SVG from Framer SocialButton submodule
function WhatsAppGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
      <path
        d="M0 3C0 1.343 1.343 0 3 0L4.5 3L3.345 4.732C3.803 5.826 4.674 6.697 5.768 7.155L7.5 6L10.5 7.5C10.5 9.157 9.157 10.5 7.5 10.5C3.358 10.5 0 7.142 0 3Z"
        transform="translate(6.75 6.75)"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.493 16.79C8.403 19.053 13.386 18.066 16.138 14.483C18.891 10.9 18.56 5.831 15.365 2.636C12.17 -0.559 7.101 -0.89 3.518 1.863C-0.065 4.615 -1.052 9.598 1.211 13.508L0.039 17.01C-0.051 17.279 0.019 17.577 0.22 17.777C0.421 17.978 0.718 18.049 0.987 17.959Z"
        transform="translate(3.001 3.002)"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TikTokGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
      <path
        d="M15.5 3.5C15.9 5.5 17.4 7 19.5 7.3V10.4C17.9 10.4 16.4 9.9 15.2 9V15.2C15.2 18.4 12.6 21 9.4 21C6.2 21 3.6 18.4 3.6 15.2C3.6 12 6.2 9.4 9.4 9.4C9.8 9.4 10.2 9.5 10.6 9.6V12.8C10.2 12.6 9.8 12.5 9.4 12.5C7.9 12.5 6.7 13.7 6.7 15.2C6.7 16.7 7.9 17.9 9.4 17.9C10.9 17.9 12.1 16.7 12.1 15.2V3.5H15.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FacebookGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
      <path
        d="M15 3H12.5C10.57 3 9 4.57 9 6.5V9.5H6.5V13H9V21H12.5V13H15.2L15.8 9.5H12.5V6.8C12.5 6.36 12.86 6 13.3 6H15V3Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const ICONS = {
  tiktok: TikTokGlyph,
  facebook: FacebookGlyph,
  whatsapp: WhatsAppGlyph,
};

const widgetStyles = `
.sw-shell {
  align-items: center;
  display: inline-flex;
  flex-direction: row;
  flex-wrap: nowrap;
  gap: 10px;
  justify-content: center;
  padding: 6px;
  position: relative;
  border-radius: 18px;
  background-color: rgb(224, 224, 224);
  box-shadow: 6px 6px 12px 0px rgb(191, 191, 191), -6px -6px 12px 0px rgb(255, 255, 255);
  min-height: 72px;
  min-width: 72px;
}

.sw-btn {
  align-items: center;
  justify-content: center;
  display: flex;
  width: 60px;
  height: 60px;
  min-width: 60px;
  min-height: 60px;
  border-radius: 15px;
  background-color: rgb(224, 224, 224);
  box-shadow: 6px 6px 12px 0px rgb(191, 191, 191), -6px -6px 12px 0px rgb(255, 255, 255);
  color: #111111;
  border: 0;
  padding: 0;
  cursor: pointer;
  text-decoration: none;
  flex-shrink: 0;
  touch-action: manipulation;
  transition: box-shadow 0.25s ease, transform 0.2s ease, color 0.2s ease;
}

.sw-btn:hover,
.sw-btn:focus-visible {
  box-shadow: inset 6px 6px 12px 0px rgb(191, 191, 191), inset -6px -6px 12px 0px rgb(255, 255, 255);
  outline: none;
}

.sw-btn:focus-visible {
  outline: 2px solid #111111;
  outline-offset: 2px;
}

.sw-labels {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 14px;
}

.sw-text-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 64px;
  min-height: 44px;
  padding: 0 16px;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 600;
  color: #2c2c2e;
  background: #f3f3f4;
  text-decoration: none;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.sw-text-link:hover {
  background: #111111;
  color: #ffffff;
}
`;

export default function SocialWidget({ links = [] }) {
  const [expanded, setExpanded] = React.useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <MotionConfigContext.Provider value={{ transition: SPRING_TRANSITION }}>
      <div className="flex flex-col items-center">
        <style>{widgetStyles}</style>
        <motion.div
          layout={!reduceMotion}
          className="sw-shell"
          onMouseEnter={() => setExpanded(true)}
          onMouseLeave={() => setExpanded(false)}
          onFocus={() => setExpanded(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setExpanded(false);
            }
          }}
          transition={SPRING_TRANSITION}
        >
          {!expanded ? (
            <motion.button
              key="main"
              type="button"
              className="sw-btn"
              aria-label="Open social and WhatsApp links"
              aria-expanded={expanded}
              onClick={() => setExpanded(true)}
              initial={reduceMotion ? false : { scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={SPRING_TRANSITION}
            >
              <LinkGlyph />
            </motion.button>
          ) : (
            links.map((item, idx) => {
              const Icon = ICONS[item.id] || LinkGlyph;
              return (
                <motion.a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sw-btn"
                  aria-label={item.ariaLabel}
                  title={item.label}
                  initial={reduceMotion ? false : { scale: 0.72, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    ...SPRING_TRANSITION,
                    delay: reduceMotion ? 0 : idx * 0.04,
                  }}
                >
                  <Icon />
                </motion.a>
              );
            })
          )}
        </motion.div>

        {/* Direct accessible pill links below for effortless 1-tap mobile & keyboard access */}
        <div className="sw-labels">
          {links.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="sw-text-link"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </MotionConfigContext.Provider>
  );
}

SocialWidget.displayName = "Social Widget";
addPropertyControls(SocialWidget, {
  links: { type: ControlType.Array },
});
