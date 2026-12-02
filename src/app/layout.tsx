import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchModal from "@/components/SearchModal";
import ContextMenu from "@/components/ContextMenu";
import NoticeBoard from "@/components/NoticeBoard";
import AdminNoticeBoard from "@/components/AdminNoticeBoard";
import { Geist, Mukta, Bricolage_Grotesque, Plus_Jakarta_Sans, Courgette } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "@/context/ThemeContext";
import MotionProvider from "@/components/MotionProvider";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

// Runs before paint. Light is the default; only apply dark when the user has explicitly chosen it.
const themeScript = `(function(){try{if(localStorage.getItem('whatnow-theme')==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const mukta = Mukta({
  variable: "--font-mukta",
  subsets: ["devanagari"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

// Display face for English headings, a characterful editorial grotesk, a
// deliberate pairing against Geist body (not a default). Devanagari headings
// stay on Mukta via the lang-hi override in globals.css.
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const courgette = Courgette({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const SITE_URL = "https://whatnowindia.vercel.app";
const SITE_DESCRIPTION =
  "Honest guides to every course, career, and entrance exam, from people who don't earn a cut when you choose.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: "%s | WhatNow",
    default: "WhatNow, Honest career & exam guidance for India",
  },
  description: SITE_DESCRIPTION,
  applicationName: "WhatNow",
  keywords: [
    "career guidance India",
    "after 12th",
    "entrance exams",
    "CLAT", "UCEED", "NIFT", "IMU-CET",
    "career options India",
    "exam preparation",
  ],
  openGraph: {
    type: "website",
    siteName: "WhatNow",
    title: "WhatNow, Honest career & exam guidance for India",
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "WhatNow, Honest career & exam guidance for India",
    description: SITE_DESCRIPTION,
  },
};

// Site-wide structured data: who runs the site + a searchable WebSite entry.
const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "WhatNow",
  alternateName: ["WhatNow India", "WhatNowIndia"],
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  email: "indiawhatnow@gmail.com",
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/logo.png`,
    width: 512,
    height: 512,
  },
  image: `${SITE_URL}/logo.png`,
  foundingDate: "2024",
  areaServed: { "@type": "Country", name: "India" },
  knowsLanguage: ["en-IN", "hi-IN"],
  slogan: "Honest career & exam guidance for India",
  founder: {
    "@type": "Person",
    name: "Vasu",
    jobTitle: "Founder & owner",
    sameAs: "https://github.com/VasuCoded",
  },
  member: [
    { "@type": "Person", name: "Vasu", jobTitle: "Founder & owner", sameAs: "https://github.com/VasuCoded" },
    { "@type": "Person", name: "Yashvardhan", jobTitle: "Lead developer, tech & product", sameAs: "https://github.com/Yashvardhan4646" },
    { "@type": "Person", name: "Arsh", jobTitle: "Developer & lead maintainer", sameAs: "https://github.com/arshnah" },
    { "@type": "Person", name: "Antinity", jobTitle: "Advisory developer", sameAs: "https://github.com/antinity" },
    { "@type": "Person", name: "Infernum", jobTitle: "Design & short-form content" },
    { "@type": "Person", name: "Saammm", jobTitle: "Outreach & partnerships" },
    { "@type": "Person", name: "Doraemon", jobTitle: "Outreach & partnerships" },
    { "@type": "Person", name: "Yukt", jobTitle: "Interview host" },
  ],
  sameAs: [
    "https://instagram.com/whatnow.in",
    "https://www.youtube.com/@indiawhatnow",
  ],
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "WhatNow",
  alternateName: ["WhatNowIndia", "WhatNow India", "What Now India"],
  url: SITE_URL,
  inLanguage: ["en-IN", "hi-IN"],
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${mukta.variable} ${bricolage.variable} ${plusJakarta.variable} ${courgette.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-white text-[#18181B] dark:bg-[#0E0C1D] dark:text-[#F4F3FF] font-medium pt-20">
        <MotionProvider>
          <ThemeProvider>
            <LanguageProvider>
              <Navbar />

              {children}

              <Footer />
              <SearchModal />
              <ContextMenu />
              <NoticeBoard />
              <AdminNoticeBoard />
            </LanguageProvider>
          </ThemeProvider>
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
