import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import Script from "next/script";
import { PrismicPreview } from "@prismicio/next";
import { repositoryName } from "@/prismicio";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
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
      // Das Theme-Skript unten setzt data-theme vor dem Laden von React.
      // Diese Angabe verhindert die dadurch sonst entstehende Warnung.
      suppressHydrationWarning
      className={`${cormorant.variable} ${jost.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper font-sans text-ink">
        <Script id="theme-init" strategy="beforeInteractive">
          {`try{var t=localStorage.getItem("sib-theme");if(t==="salbei"||t==="wasser"||t==="waldsee"){document.documentElement.setAttribute("data-theme",t)}}catch(e){}`}
        </Script>
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        {/* TEMPORÄR: diese Zeile löschen, wenn die Farbwelt feststeht. */}
        <ThemeSwitcher />
      </body>
      <PrismicPreview repositoryName={repositoryName} />
    </html>
  );
}
