"use client";

import { useCallback, useId, useRef } from "react";

import { PRESS_FEEDBACK_CLASS } from "../ButtonLink";
import { StackIcons } from "../TechStack";

// The title button stretches over its tile (::after), so the whole tile opens the dialog.
const TRIGGER_CLASS =
  "text-left after:absolute after:inset-0 after:rounded-2xl hover:underline hover:decoration-2 hover:underline-offset-4 focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-wine";

export const ProjectDialog = ({
  project,
  closeLabel,
  linksLabel,
  stackLabel,
  titleClassName,
}) => {
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const isPressOnBackdropRef = useRef(false);
  const isReleaseOnBackdropRef = useRef(false);
  const titleId = useId();

  const openDialog = useCallback(() => {
    dialogRef.current?.showModal();
  }, []);

  const closeDialog = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  // Not every browser returns focus to the opener, so do it explicitly.
  const restoreFocus = useCallback(() => {
    triggerRef.current?.focus();
  }, []);

  // Close only if press and release both hit the backdrop, so text drags never close it.
  const rememberPressTarget = useCallback((event) => {
    isPressOnBackdropRef.current = event.target === dialogRef.current;
  }, []);

  const rememberReleaseTarget = useCallback((event) => {
    isReleaseOnBackdropRef.current = event.target === dialogRef.current;
  }, []);

  const closeOnBackdrop = useCallback((event) => {
    const isOnBackdrop = event.target === dialogRef.current;
    if (
      isOnBackdrop &&
      isPressOnBackdropRef.current &&
      isReleaseOnBackdropRef.current
    ) {
      dialogRef.current.close();
    }
  }, []);

  return (
    <>
      <h3 className={titleClassName}>
        <button
          ref={triggerRef}
          type="button"
          onClick={openDialog}
          className={TRIGGER_CLASS}
        >
          {project.title}
        </button>
      </h3>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onPointerDown={rememberPressTarget}
        onPointerUp={rememberReleaseTarget}
        onClick={closeOnBackdrop}
        onClose={restoreFocus}
        className="m-auto max-h-[90vh] w-[min(42rem,calc(100%-2rem))] rounded-3xl bg-paper p-0 text-wine backdrop:bg-wine/70"
      >
        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-6">
            <h2 id={titleId} className="text-2xl font-bold">
              {project.title}
            </h2>
            <button
              type="button"
              onClick={closeDialog}
              className={`shrink-0 rounded-full border-2 border-wine px-4 py-1.5 text-sm font-semibold hover:bg-wine hover:text-paper ${PRESS_FEEDBACK_CLASS}`}
            >
              {closeLabel}
            </button>
          </div>
          <div className="mt-6 grid aspect-video place-items-center rounded-2xl bg-teal">
            <StackIcons
              names={project.stack}
              label={stackLabel}
              className="gap-8 text-wine"
              iconClassName="h-16 w-16 md:h-20 md:w-20"
            />
          </div>
          <p className="mt-6 text-lg font-medium leading-snug">
            {project.text}
          </p>
          <div className="mt-4 space-y-4 leading-relaxed text-wine/80">
            {project.details.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {project.links.length > 0 && (
            <ul
              aria-label={linksLabel}
              className="mt-6 flex flex-wrap gap-x-6 gap-y-2"
            >
              {project.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline decoration-crimson decoration-2 underline-offset-4"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </dialog>
    </>
  );
};
