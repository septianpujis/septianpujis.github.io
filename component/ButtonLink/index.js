const BASE_CLASS =
  "inline-flex items-center rounded-full font-semibold transition-colors";

// Crimson is for actions on paper only; "light" is the action on the wine footer.
const VARIANT_CLASS = {
  primary: "bg-crimson text-paper hover:bg-wine",
  secondary: "border-2 border-wine text-wine hover:bg-wine hover:text-paper",
  light: "bg-lime text-wine hover:bg-paper",
};

const SIZE_CLASS = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
};

export const ButtonLink = ({
  href,
  variant = "primary",
  size = "md",
  children,
}) => {
  return (
    <a
      href={href}
      className={`${BASE_CLASS} ${VARIANT_CLASS[variant]} ${SIZE_CLASS[size]}`}
    >
      {children}
    </a>
  );
};
