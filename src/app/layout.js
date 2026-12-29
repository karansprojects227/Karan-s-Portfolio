import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import Contact from "@/components/contact/ContactLayout";
import Navbar from "@/components/home/Navbar";

const siteUrl = "https://chhotirani.vercel.app";
const siteTitle = "Karan Kumar | Software Engineer & Full-Stack Developer";
const siteDescription =
  "Explore Karan Kumar's software engineering, full-stack development, automation, AI-assisted engineering, and real project case studies.";

// The App Router generates <head> tags from this metadata object.
export const metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  authors: [{ name: "Karan Kumar" }],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Karan Kumar Portfolio",
    title: siteTitle,
    description: siteDescription,
    images: [{ url: "/project-karan-portfolio.webp", alt: "Karan Kumar engineering portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/project-karan-portfolio.webp"],
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Karan Kumar",
  url: siteUrl,
  sameAs: [
    "https://www.linkedin.com/in/karan-kumar-9b84a8345/",
    "https://github.com/karansprojects227",
  ],
  description: siteDescription,
  jobTitle: "Software Engineer & Full-Stack Developer",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
          }}
        />
        <CustomCursor />
        <Navbar />
        {children}
        <Contact />
      </body>
    </html>
  );
}
