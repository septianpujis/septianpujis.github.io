import { NOT_FOUND } from "@/app/content";
import { ButtonLink, CONTAINER_CLASS } from "@/component";

export const metadata = {
  title: NOT_FOUND.title,
};

// No navbar: its links are in-page anchors and would not work from here.
export default function NotFound() {
  return (
    <main
      className={`${CONTAINER_CLASS} flex min-h-screen flex-col items-start justify-center`}
    >
      <h1 className="text-5xl font-extrabold tracking-tight md:text-7xl">
        {NOT_FOUND.title}
      </h1>
      <p className="mt-6 max-w-md text-lg leading-relaxed text-wine/80">
        {NOT_FOUND.text}
      </p>
      <div className="mt-10">
        <ButtonLink href={NOT_FOUND.backLink.href}>
          {NOT_FOUND.backLink.label}
        </ButtonLink>
      </div>
    </main>
  );
}
