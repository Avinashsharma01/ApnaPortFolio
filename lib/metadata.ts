import type { Metadata } from "next";
import { site } from "@/data/site";

export function pageMeta(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: site.name,
      title,
      description,
      url: path,
      images: ["/social-preview.jpg"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/social-preview.jpg"],
    },
  };
}
