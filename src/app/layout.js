import "./globals.css";

const siteUrl = "https://obodobright-one.vercel.app";
const description = "Bright Obodo is a Senior Full-Stack Engineer building useful digital products, thoughtful application architecture and dependable software.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Bright Obodo — Senior Full-Stack Engineer", template: "%s | Bright Obodo" },
  description,
  keywords: ["Bright Obodo", "Senior Full-Stack Engineer", "Product Engineering", "System Architecture", "Lagos Nigeria"],
  authors: [{ name: "Bright Obodo" }],
  creator: "Bright Obodo",
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_NG", url: siteUrl, siteName: "Bright Obodo", title: "Bright Obodo — Senior Full-Stack Engineer", description, images: [{ url: "/bright-obodo-portrait.png", width: 1254, height: 1254, alt: "Bright Obodo" }] },
  twitter: { card: "summary_large_image", title: "Bright Obodo — Senior Full-Stack Engineer", description, images: ["/bright-obodo-portrait.png"] },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
