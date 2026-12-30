"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { MOTION_CLASS } from "../ButtonLink";

const ESCAPE_KEY = "Escape";

const GlobeIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const CheckIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

// Built on <details>, so the menu still opens in the static export with JavaScript off.
export const LanguagePopup = ({ label, locale, options }) => {
  const detailsRef = useRef(null);
  const summaryRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const currentName = options.find((option) => option.isCurrent)?.name;

  const syncOpenState = useCallback(() => {
    setIsOpen(detailsRef.current?.open ?? false);
  }, []);

  const closeOnEscape = useCallback((event) => {
    if (event.key !== ESCAPE_KEY || !detailsRef.current?.open) return;
    detailsRef.current.open = false;
    summaryRef.current?.focus();
  }, []);

  // Tabbing past the last language closes the menu, like a press outside it.
  const closeOnFocusLeave = useCallback((event) => {
    // A null target is a press on the popup itself; outside presses have their own handler.
    if (
      event.relatedTarget &&
      !detailsRef.current?.contains(event.relatedTarget)
    ) {
      detailsRef.current.open = false;
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const closeOnOutsidePress = (event) => {
      if (!detailsRef.current?.contains(event.target)) {
        detailsRef.current.open = false;
      }
    };
    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () =>
      document.removeEventListener("pointerdown", closeOnOutsidePress);
  }, [isOpen]);

  return (
    <details
      ref={detailsRef}
      onToggle={syncOpenState}
      onKeyDown={closeOnEscape}
      onBlur={closeOnFocusLeave}
      className="group relative print:hidden"
    >
      <summary
        ref={summaryRef}
        className={`flex cursor-pointer list-none items-center gap-1.5 rounded-full bg-wine/10 px-3 py-2 text-sm font-semibold hover:bg-wine/20 group-open:bg-wine group-open:text-paper [&::-webkit-details-marker]:hidden ${MOTION_CLASS}`}
      >
        <GlobeIcon />
        <span className="sr-only">{label}: </span>
        {locale.toUpperCase()}
        <span className="sr-only"> ({currentName})</span>
      </summary>
      <ul
        aria-label={label}
        className="absolute right-0 z-30 mt-2 w-56 rounded-2xl border-2 border-wine bg-paper p-2 shadow-card"
      >
        {options.map((option) => (
          <li key={option.locale}>
            <a
              href={option.href}
              hrefLang={option.locale}
              lang={option.locale}
              aria-current={option.isCurrent ? "page" : undefined}
              className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm font-medium hover:bg-wine/10 aria-[current=page]:font-bold"
            >
              <span>
                <span className="mr-2 inline-block w-6 text-xs font-bold text-wine/80">
                  {option.locale.toUpperCase()}
                </span>
                {option.name}
              </span>
              {option.isCurrent && <CheckIcon />}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
};
