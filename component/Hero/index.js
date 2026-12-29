import Image from "next/image";

import { PROFILE } from "@/app/content";
import { CONTAINER_CLASS } from "../Section";

const HEADING_ID = "hero-heading";

export const Hero = () => {
  return (
    <section aria-labelledby={HEADING_ID} className="py-20">
      <div
        className={`${CONTAINER_CLASS} flex flex-col items-center gap-6 text-center`}
      >
        <Image
          src={PROFILE.photo.src}
          alt={PROFILE.photo.alt}
          width={PROFILE.photo.size}
          height={PROFILE.photo.size}
          preload
          className="h-48 w-48 rounded-full object-cover"
        />
        <div>
          <h1
            id={HEADING_ID}
            className="text-4xl font-bold text-secondary sm:text-5xl"
          >
            {PROFILE.name}
          </h1>
          <p className="mt-2 text-xl text-primary">{PROFILE.role}</p>
        </div>
      </div>
    </section>
  );
};
