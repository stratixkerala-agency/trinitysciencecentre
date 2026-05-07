import type { Metadata } from "next";
import { Nunito, DM_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

const nunito = Nunito({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-nunito",
  weight: ["700", "800", "900"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Trinity Science Centre | Shaping Academic Excellence Since 1997",
  description: "Established in 1997, Trinity Science Centre is the most trusted tuition and entrance coaching institute in Manjeri for +1, +2 Science & Commerce, NEET, and JEE.",
  keywords: ["Tuition Centre in Manjeri", "Best NEET Coaching in Manjeri", "Science Tuition Manjeri", "Commerce Tuition Malappuram", "Entrance Coaching Manjeri"],
  openGraph: {
    title: "Trinity Science Centre | Manjeri",
    description: "Quality coaching for SSLC, +1, +2, NEET, and Engineering Entrance exams in Manjeri.",
    url: "https://trinitysciencecentre.com",
    siteName: "Trinity Science Centre",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              "name": "Trinity Science Centre",
              "url": "https://trinitysciencecentre.com",
              "logo": "https://trinitysciencecentre.com/logo.png",
              "description": "Established in 1997-98, Trinity Science Centre is one of the most trusted tuition and entrance coaching institutes in Manjeri.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Near Govt Girls Higher Secondary School, Industrial Estate Road",
                "addressLocality": "Manjeri",
                "addressRegion": "Kerala",
                "postalCode": "676121",
                "addressCountry": "IN"
              },
              "telephone": "+919447926375",
              "foundingDate": "1997"
            })
          }}
        />
      </head>
      <body className={`${nunito.variable} ${dmSans.variable} antialiased`}>
        {children}
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}
