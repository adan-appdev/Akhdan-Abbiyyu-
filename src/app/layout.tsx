import type { Metadata, Viewport } from "next";
import "@fontsource-variable/syne";
import "@fontsource-variable/inter";
import "@fontsource/space-mono/400.css";
import "@fontsource/space-mono/700.css";
import "./globals.css";
import { Providers } from "@/components/layout/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { profile } from "@/data/profile";

const title = `${profile.name} | ${profile.roles.join(" & ")}`;
const description = `Portfolio ${profile.name}: ${profile.roles.join(" & ")} dari ${profile.school}. ${profile.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  openGraph: { title, description, type: "website", locale: "id_ID" },
};
export const viewport: Viewport = { themeColor: "#080808" };

export default function RootLayout({ children, modal }: { children: React.ReactNode; modal: React.ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth">
      <body>
        <noscript><style>{`#intro{display:none}[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style></noscript>
        <div className="backdrop" aria-hidden />
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
          {modal}
        </Providers>
      </body>
    </html>
  );
}
