"use client";

import { siteContent } from "@/content/site-content";
import { SITE_URL } from "@/content/site-url";

interface JsonLdProps {
  linkedinUrl?: string;
}

export default function JsonLd({ linkedinUrl }: JsonLdProps) {
  const sameAs = [siteContent.socials.instagram.url];
  if (linkedinUrl) sameAs.push(linkedinUrl);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#gabriel`,
        name: "Gabriel Garcia",
        jobTitle: "Editor de Vídeo, Designer Gráfico e Estrategista Digital",
        worksFor: { "@id": `${SITE_URL}/#org` },
        sameAs,
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#org`,
        name: "Grid Marketing",
        url: `${SITE_URL}`,
        description:
          "Edição de vídeos, criação de sites, criação de imagens e growth marketing.",
        founder: { "@id": `${SITE_URL}/#gabriel` },
        sameAs,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
