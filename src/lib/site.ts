import type { Metadata } from "next";

export const SITE_URL = "https://www.louisrotellini.fr";
export const EMAIL = "louis.rotellini@gmail.com";
export const LINKEDIN_URL = "https://www.linkedin.com/in/louis-rotellini/";
export const GITHUB_URL = "https://github.com/L-Rotellini";

// Identifiants schema.org communs : la page d'une offre renvoie à la même personne que layout.tsx.
export const PERSON_ID = `${SITE_URL}/#louis-rotellini`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

// JSON-LD à injecter dans un <script> : « < » échappé, pour qu'aucun texte ne ferme la balise.
export function jsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

// Métadonnées d'une page : titre du prototype, description reprise d'une phrase de la page,
// URL canonique. L'image de partage vient du fichier opengraph-image.tsx de la route.
export function pageMetadata({
  path,
  title,
  description,
  noindex = false,
}: {
  path: string;
  title: string;
  description: string;
  // Page servie pour les liens déjà envoyés, mais hors index (son offre est indexée ailleurs).
  noindex?: boolean;
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type: "website",
      locale: "fr_FR",
      url: path,
      siteName: "Louis Rotellini",
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
