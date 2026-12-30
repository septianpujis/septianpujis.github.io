// Shared timing for every hover and press motion on the page.
export const MOTION_CLASS = "transition duration-150 ease-out";
// Grows on hover, sinks and darkens while pressed; the size change is skipped for reduced motion.
export const PRESS_FEEDBACK_CLASS = `${MOTION_CLASS} motion-safe:hover:scale-105 motion-safe:active:scale-95 active:brightness-90`;

const BASE_CLASS = `inline-flex items-center rounded-full font-semibold ${PRESS_FEEDBACK_CLASS}`;

// Crimson is for actions on paper only; "light" is the action on the wine footer.
const VARIANT_CLASS = {
  primary: "bg-crimson text-paper hover:bg-wine",
  secondary: "border-2 border-wine text-wine hover:bg-wine hover:text-paper",
  light: "bg-lime text-wine hover:bg-paper",
};

const SIZE_CLASS = {
  // Small buttons sit in the navbar beside the language menu; long labels elsewhere may wrap.
  sm: "whitespace-nowrap px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-9 py-5 text-xl",
};

// Shared by every action that looks like a button, link or <button>.
export const buttonClass = ({ variant = "primary", size = "md" } = {}) =>
  `${BASE_CLASS} ${VARIANT_CLASS[variant]} ${SIZE_CLASS[size]}`;

export const ButtonLink = ({
  href,
  variant = "primary",
  size = "md",
  children,
}) => {
  return (
    <a href={href} className={buttonClass({ variant, size })}>
      {children}
    </a>
  );
};
