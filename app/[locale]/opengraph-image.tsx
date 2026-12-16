import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getContent, profile } from "@/content";
import { work } from "@/content/work";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { getLocale, type LocaleParams } from "@/i18n/params";

const size = { width: 1200, height: 630 };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export function generateImageMetadata({ params }: { params: { locale: string } }) {
  const locale: Locale = isLocale(params.locale) ? params.locale : "en";
  const { site } = getContent(locale);
  return [
    {
      id: "card",
      alt: `${profile.name} — ${site.headline}`,
      size,
      contentType: "image/png",
    },
  ];
}

/** The social preview uses the same profile, headline and portrait as the page. */
export default async function OpenGraphImage({ params }: { params: LocaleParams }) {
  const locale = await getLocale(params);
  const { site } = getContent(locale);
  const text = work[locale];
  const [geist, semibold, newsreader, portrait] = await Promise.all([
    readFile(join(process.cwd(), "assets/og-fonts/Geist-Regular.ttf")),
    readFile(join(process.cwd(), "assets/og-fonts/Geist-SemiBold.ttf")),
    readFile(join(process.cwd(), "assets/og-fonts/Newsreader-Medium.woff")),
    readFile(join(process.cwd(), "public", profile.portrait.src)),
  ]);

  return new ImageResponse(
    (
      <div style={{ ...size, display: "flex", padding: 68, background: "#fbfbf9", color: "#172321", fontFamily: "Geist", flexDirection: "column" }}>
        <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", width: 640, flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 22, color: "#43504e" }}>
              {profile.openToWork && (
                <div style={{ display: "flex", alignItems: "center", gap: 12, color: "#1c6847", paddingRight: 18, borderRight: "1px solid #c1cbc7" }}>
                  <div style={{ width: 12, height: 12, borderRadius: 6, background: "#23865a" }} />
                  {site.availability.headline}
                </div>
              )}
              {site.location}
            </div>
            <div style={{ marginTop: 40, fontFamily: "Newsreader", fontSize: 94, letterSpacing: "-0.035em", lineHeight: 1.1 }}>
              {profile.name}
            </div>
            <div style={{ display: "flex", gap: 16, alignItems: "center", fontSize: 32, letterSpacing: "-0.025em" }}>
              <span style={{ fontWeight: 600 }}>{site.role}</span>
              <div style={{ width: 6, height: 6, borderRadius: 3, background: "#c1cbc7" }} />
              <span style={{ color: "#176358" }}>{text.focus}</span>
            </div>
            <div style={{ fontSize: 24, marginTop: 30, lineHeight: 1.5, color: "#43504e" }}>{text.lead}</div>
          </div>
          <div style={{ display: "flex", width: 358, height: 378, background: "#fff", borderRadius: 22, overflow: "hidden" }}>
            <img
              src={`data:image/png;base64,${portrait.toString("base64")}`}
              width={416}
              height={416}
              alt=""
              style={{
                position: "absolute",
                left: -48,
                top: 0,
                filter: "grayscale(100%)",
              }}
            />
            {/* Mask the slight tilt of the source image's top edge. */}
            <svg width="358" height="18" viewBox="0 0 358 18" style={{ position: "absolute", top: 0, left: 0 }}>
              <path d="M0 0H358V18L142 2H0Z" fill="#fff" />
            </svg>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 32, paddingTop: 24, borderTop: "1px solid #c1cbc7", color: "#176358", fontSize: 22 }}>
          <span style={{ fontWeight: 600 }}>{new URL(profile.url).host}</span>
          <span>{profile.email}</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: geist, weight: 400 },
        { name: "Geist", data: semibold, weight: 600 },
        { name: "Newsreader", data: newsreader, weight: 500 },
      ],
    },
  );
}
