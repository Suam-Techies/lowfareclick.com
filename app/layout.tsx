import { Inter, Noto_Serif, Public_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import Script from "next/script";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700", "800"],
});

const notoSerif = Noto_Serif({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-label",
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "lowfareclick.com | Travel information and Booking Platform",
    template: "%s | lowfareclick.com",
  },
  description:
    "Search flights, compare fares, and plan your next journey with premium travel guidance and flexible booking tools.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "lowfareclick.com",
    description: "Travel information and Booking Platform experiences.",
    type: "website",
    siteName: "lowfareclick.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "lowfareclick.com",
    description: "Travel information and Booking Platform experiences.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${notoSerif.variable} ${publicSans.variable}`}>
      <head>
       <Script
        src="https://www.googletagmanager.com/gtm.js?id=AW-17805468311"
        strategy="afterInteractive"
      />
      <Script id="bookings-google-tag" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
        `}
      </Script>
      <Script id="click-to-call-conversion" strategy="afterInteractive">
        {`
          window.gtag_report_conversion = function(url) {
            var callback = function () {
              if (typeof(url) != 'undefined') {
                window.location = url;
              }
            };

            gtag('event', 'conversion', {
              'send_to': 'AW-17805468311/MW-TCKrtvMkdEJfFp6pC',
              'value': 1.0,
              'currency': 'USD',
            });

            gtag('event', 'conversion', {
              'send_to': 'AW-17805468311/crT2CLylw8kdEJfFp6pC',
              'event_callback': callback
            });

            return false;
          };

          document.addEventListener('click', function(event) {
            var target = event.target;
            var link = target && target.closest
              ? target.closest('a[href^="tel:"]')
              : null;

            if (link) {
              event.preventDefault();
              window.gtag_report_conversion(link.href);
            }
          });
        `}
      </Script>
      <Script id="phone-conversion-config" strategy="afterInteractive">
        {`
          gtag('config', 'AW-17805468311/sKHCCMW3vskdEJfFp6pC', {
            'phone_conversion_number': '+1 855 687 7163'
          });
        `}
      </Script>
      </head>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
