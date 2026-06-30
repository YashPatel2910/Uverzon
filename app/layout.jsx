import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { getCompany, getServices } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
});

export const metadata = buildMetadata({
  title: null,
  description:
    "Uverzon — Job placement, staffing & recruitment experts connecting talent with opportunity across the USA.",
  path: "/",
});

export default async function RootLayout({ children }) {
  const [company, services] = await Promise.all([getCompany(), getServices()]);

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    description: company.description,
    email: company.email,
    telephone: company.phone,
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  };

  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body>
        <JsonLd data={organizationJsonLd} />
        <Navbar companyName={company.name} services={services} />
        <main className="min-h-screen">{children}</main>
        <Footer company={company} />
      </body>
    </html>
  );
}
