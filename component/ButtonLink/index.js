const BASE_CLASS =
  "inline-flex items-center rounded-full font-semibold transition-colors";

const VARIANT_CLASS = {
  primary: "bg-apricot text-navy hover:brightness-95",
  secondary: "border-2 border-navy text-navy hover:bg-navy hover:text-cream",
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
