"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";

// Paths that lack publisher content (auth forms, user/admin dashboards, utility pages)
// AdSense strictly prohibits ads on screens without content or used for navigation/behavioral actions.
const EXCLUDED_ROUTES = [
  "/login",
  "/signup",
  "/admin",
  "/user",
];

export default function GoogleAdSense({ publisherId = "ca-pub-3501798259267678" }) {
  const pathname = usePathname();

  // Exclude screens without publisher content
  const isExcluded = EXCLUDED_ROUTES.some((route) => pathname?.startsWith(route));

  if (isExcluded) {
    return null;
  }

  return (
    <Script
      id="google-adsense-script"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisherId}`}
      strategy="afterInteractive"
      crossOrigin="anonymous"
    />
  );
}
