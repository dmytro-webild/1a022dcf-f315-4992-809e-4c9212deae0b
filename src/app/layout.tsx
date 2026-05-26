import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Lato } from "next/font/google";



export const metadata: Metadata = {
  title: 'BJ Saloon Lahore | Eid Special Makeup & Hair Styling',
  description: 'Celebrate Eid with luxurious bridal makeup, party looks, exquisite hair styling, and refreshing facials at BJ Saloon Lahore. Book your festive transformation today!',
  keywords: ["BJ Saloon, Lahore, Eid special, bridal makeup, party makeup, hair styling, facial, mehndi, luxury saloon, beauty services"],
  openGraph: {
    "title": "BJ Saloon Lahore | Eid Special Makeup & Hair Styling",
    "description": "Celebrate Eid with luxurious bridal makeup, party looks, exquisite hair styling, and refreshing facials at BJ Saloon Lahore. Book your festive transformation today!",
    "url": "https://www.bjsaloonlahore.com",
    "siteName": "BJ Saloon Lahore",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/portrait-young-woman-black-sweater-standing-posing_114579-58753.jpg",
        "alt": "Elegant woman with festive makeup"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "BJ Saloon Lahore | Eid Special Makeup & Hair Styling",
    "description": "Celebrate Eid with luxurious bridal makeup, party looks, exquisite hair styling, and refreshing facials at BJ Saloon Lahore. Book your festive transformation today!",
    "images": [
      "http://img.b2bpic.net/free-photo/portrait-young-woman-black-sweater-standing-posing_114579-58753.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const lato = Lato({
  variable: "--font-lato",  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${lato.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
