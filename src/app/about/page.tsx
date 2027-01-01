/* eslint-disable react/no-unescaped-entities */

import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "https://short.videodownloaderai.com/about" },
  title: "About VideoDownloaderAI - Creator Content Backup Tool",
  description: "Learn how VideoDownloaderAI helps creators check available copies of their own TikTok videos and what happens when you submit a link.",
  openGraph: {
    title: "About VideoDownloaderAI - Creator Content Backup Tool",
    description: "Learn how VideoDownloaderAI helps creators check available copies of their own TikTok videos and what happens when you submit a link.",
    url: "https://short.videodownloaderai.com/about",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: { card: "summary_large_image", title: "About VideoDownloaderAI - Creator Content Backup Tool", description: "Learn how VideoDownloaderAI helps creators check available copies of their own TikTok videos and what happens when you submit a link.", images: ["/og-image.png"] },
  robots: {
    index: true,
    follow: true,
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black text-white py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <nav className="text-sm text-gray-500 mb-8">
          <a href="/" className="hover:text-white">Home</a>
          <span className="mx-2">/</span>
          <span className="text-white">About</span>
        </nav>

        <h1 className="break-all text-3xl md:text-5xl font-bold mb-8">About VideoDownloaderAI</h1>

        <div className="space-y-6 text-gray-300 leading-relaxed">
          <p>
            VideoDownloaderAI helps creators check the copies available from an authorized public TikTok link. Our goal is to help you answer a practical question: if a post disappears, can you still play a copy on your own device?
          </p>

          <p>
            A copy saved from a post may contain branding or have less detail than your editing project. Keep a master export for cross-posting and a second copy somewhere you control.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">What We Believe</h2>
          <ul className="space-y-2 list-disc list-inside">
            <li>Creators should own their content, not platforms.</li>
            <li>Backing up your own videos shouldn't require installing sketchy apps or creating accounts.</li>
            <li>Show the available choices and let creators check the result.</li>
          </ul>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">How We Handle Data</h2>
          <p>
            The browser sends your link to our service for analysis. A download may pass through the server or open a direct link. Recent backup details can remain in this browser. Avoid sensitive links.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Who This Is For</h2>
          <p>
            This tool is designed for:
          </p>
          <ul className="space-y-2 list-disc list-inside">
            <li>Content creators who want to archive their own TikTok videos</li>
            <li>Social media managers checking authorized copies before sharing</li>
            <li>Editors comparing a posted copy with their source footage</li>
          </ul>

          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 mt-8">
            <h3 className="font-bold text-white mb-2">Compliance Note</h3>
            <p className="text-gray-400 text-sm">
              We strongly encourage users to only download content they own or have explicit permission to use. We are not affiliated with TikTok or ByteDance. This tool is for personal content backup only.
            </p>
          </div>

          <div className="mt-12 text-center">
            <a href="/" className="inline-block bg-red-600 hover:bg-red-500 text-white font-semibold px-8 py-4 rounded-lg transition-colors">
              Try the Tool →
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
