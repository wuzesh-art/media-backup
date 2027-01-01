import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter/index.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "VideoDownloaderAI - TikTok Video Downloader for Your Own Posts",
  description:
    "Compare available TikTok video formats for posts you can save. Check the downloaded copy for sound, resolution and watermarks.",
  keywords: [
    "tiktok video downloader",
    "download tiktok without watermark",
    "tiktok downloader",
    "save tiktok videos",
    "tiktok watermark remover",
    "free tiktok downloader",
  ],
  metadataBase: new URL("https://short.videodownloaderai.com"),
  openGraph: {
    title: "VideoDownloaderAI - TikTok Video Downloader for Your Own Posts",
    description: "Compare the available video and audio options for a public TikTok post you have permission to save. Check quality, playback and watermarks on your copy.",
    siteName: "VideoDownloaderAI",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "VideoDownloaderAI - Check available TikTok formats",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VideoDownloaderAI - TikTok Video Downloader for Your Own Posts",
    description: "Compare the available video and audio options for a public TikTok post you have permission to save. Check quality, playback and watermarks on your copy.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon.png" />
      </head>
      <body style={{ fontFamily: "'Inter Variable', sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
