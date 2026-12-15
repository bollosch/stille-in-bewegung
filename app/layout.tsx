import type { Metadata } from "next";
import { Fraunces, Gilda_Display, Jost, Julius_Sans_One } from "next/font/google";
import Script from "next/script";
import { PrismicPreview } from "@prismicio/next";
import { repositoryName } from "@/prismicio";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import "./globals.css";

/*
  TEMPORÄR: drei Schriften zum Vergleichen der Überschriften.
  Umgeschaltet wird über data-font am <html>-Element (ThemeSwitcher).
  Sobald die Wahl feststeht, die beiden nicht gewählten Schriften hier
  entfernen. Nur die Standardschrift wird vorgeladen.
*/
const julius = Julius_Sans_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-julius",
  display: "swap",
});

// Variable Schrift: SOFT (Weichheit), WONK (verspielte Formen) und opsz
// (optische Größe) werden in globals.css eingestellt.
const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  variable: "--font-fraunces",
  display: "swap",
  preload: false,
});

const gilda = Gilda_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-gilda",
  display: "swap",
  preload: false,
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Stille in Bewegung",
    template: "%s · Stille in Bewegung",
  },
  description:
    "mit Lea · Raum für Yoga und Thai Yoga Massage. Thai Yoga Massage, Hatha- und Yin-Yoga sowie Workshops und Retreats in Südtirol.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="de"
      data-theme="salbei"
      data-font="julius"
      // Das Theme-Skript unten setzt data-theme und data-font vor dem Laden
      // von React. Diese Angabe verhindert die dadurch sonst entstehende Warnung.
      suppressHydrationWarning
      className={`${julius.variable} ${fraunces.variable} ${gilda.variable} ${jost.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper font-sans text-ink">
        <Script id="theme-init" strategy="beforeInteractive">
          {`try{var t=localStorage.getItem("sib-theme");if(t==="salbei"||t==="wasser"||t==="waldsee"){document.documentElement.setAttribute("data-theme",t)}var f=localStorage.getItem("sib-font");if(f==="julius"||f==="fraunces"||f==="gilda"){document.documentElement.setAttribute("data-font",f)}}catch(e){}`}
        </Script>
        {/* Ohne JavaScript läuft das Einblenden nicht: dann alles sofort zeigen. */}
        <noscript>
          <style>{`.reveal-start{opacity:1;transform:none}`}</style>
        </noscript>
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        {/* TEMPORÄR: diese Zeile löschen, wenn die Farbwelt feststeht. */}
        <ThemeSwitcher />
        <PrismicPreview repositoryName={repositoryName} />
      </body>
    </html>
  );
}
