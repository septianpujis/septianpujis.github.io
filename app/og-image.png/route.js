// Folder name og-image.png gives the export a .png extension, so GitHub Pages serves image/png.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";

import { PROFILE, SITE_URL, SOCIAL_IMAGE } from "@/app/content";
import { routing } from "@/i18n/routing";
import THEME_COLORS from "@/theme-colors";

// output: "export" refuses the route without force-static.
export const dynamic = "force-static";

const { wine: WINE, paper: PAPER, lime: LIME } = THEME_COLORS;

const PHOTO_WIDTH = 300;
const PHOTO_HEIGHT = 470;
const SITE_HOST = new URL(SITE_URL).host;
// One preview image for both languages, in the default language.
const LOCALE = routing.defaultLocale;

const readPhotoAsDataUrl = async () => {
  const photo = await readFile(
    join(process.cwd(), "public", PROFILE.photos.social.src),
  );
  return `data:${PROFILE.photos.social.mimeType};base64,${photo.toString("base64")}`;
};

export async function GET() {
  const photoDataUrl = await readPhotoAsDataUrl();
  const t = await getTranslations({ locale: LOCALE, namespace: "common" });

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 80px",
        background: WINE,
        color: PAPER,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 640 }}>
        <div style={{ fontSize: 32, fontWeight: 600, color: LIME }}>
          {t("profile.role")}
        </div>
        <div
          style={{
            marginTop: 16,
            fontSize: 112,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.03em",
          }}
        >
          {PROFILE.name}
        </div>
        <div style={{ marginTop: 32, fontSize: 36, lineHeight: 1.3 }}>
          {t("metadata.socialTagline")}
        </div>
        <div style={{ marginTop: 48, fontSize: 28, color: LIME }}>
          {SITE_HOST}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          padding: 8,
          borderRadius: 28,
          background: PAPER,
        }}
      >
        {/* ImageResponse renders plain <img> only; next/image does not work here. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoDataUrl}
          alt=""
          width={PHOTO_WIDTH}
          height={PHOTO_HEIGHT}
          style={{ borderRadius: 20, objectFit: "cover" }}
        />
      </div>
    </div>,
    { width: SOCIAL_IMAGE.width, height: SOCIAL_IMAGE.height },
  );
}
