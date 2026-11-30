import type { Metadata } from "next";
import { site } from "@/lib/site";

export const ogImage = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "baysics, the restaurant LMS: Train your whole team to do it your way.",
  type: "image/jpeg",
};

type PageMeta = {
  /** Used in <title> through the layout template ("… · baysics"). */
  title?: string;
  /** Full title for social cards. Defaults to the page title. */
  socialTitle?: string;
  description: string;
  path: `/${string}`;
  index?: boolean;
};

/**
 * One place to build page metadata, so every page gets the same complete
 * set: canonical URL, Open Graph and Twitter/X cards with the image.
 * (In Next.js a page's `openGraph` object replaces the layout's, so each
 * page must carry the full set.)
 */
export function pageMetadata({ title, socialTitle, description, path, index = true }: PageMeta): Metadata {
  const social = socialTitle ?? (title ? `${title} · baysics` : site.title);
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: site.locale,
      url: path,
      title: social,
      description,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: social, description, images: [ogImage] },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}
