import type { Metadata } from "next";
import "./globals.css";
import Analytics from "@/components/Analytics";

export const metadata: Metadata = {
  title: "Rakin Maredia - Data Engineering & ML",
  description:
    "Applied Mathematics student focused on Data Engineering and ML. View resume, projects, and experience.",
  authors: [{ name: "Rakin Maredia" }],
  keywords: [
    "Rakin Maredia",
    "Data Engineering",
    "Machine Learning",
    "Applied Mathematics",
    "Texas A&M University",
  ],
  openGraph: {
    title: "Rakin Maredia - Data Engineering & ML",
    description:
      "Applied Mathematics student focused on Data Engineering and ML. View resume, projects, and experience.",
    url: "https://rakinmaredia.com",
    siteName: "Rakin Maredia",
    images: [
      {
        url: "https://rakinmaredia.com/assets/og-image.png",
        width: 1200,
        height: 630,
        alt: "Rakin Maredia - Data Engineering & ML",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rakin Maredia - Data Engineering & ML",
    description:
      "Applied Mathematics student focused on Data Engineering and ML.",
    images: ["https://rakinmaredia.com/assets/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://rakinmaredia.com",
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Rakin Maredia",
              jobTitle: "BS in Applied Mathematics, Minor in Statistics",
              affiliation: {
                "@type": "EducationalOrganization",
                name: "Texas A&M University",
              },
              email: "rakinmaredia@gmail.com",
              sameAs: [
                "https://www.linkedin.com/in/rakin-maredia-71a520289",
                "https://github.com/rakinmaredia",
              ],
              url: "https://rakinmaredia.com",
            }),
          }}
        />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}

