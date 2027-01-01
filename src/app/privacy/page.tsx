import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "https://short.videodownloaderai.com/privacy" },
  title: "Privacy Policy - VideoDownloaderAI",
  description: "How the browser form processes public TikTok links, requests files and stores recent activity on this device.",
  openGraph: {
    title: "Privacy Policy - VideoDownloaderAI",
    description: "How the browser form processes public TikTok links, requests files and stores recent activity on this device.",
    url: "https://short.videodownloaderai.com/privacy",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: { card: "summary_large_image", title: "Privacy Policy - VideoDownloaderAI", description: "How the browser form processes public TikTok links, requests files and stores recent activity on this device.", images: ["/og-image.png"] },
  robots: {
    index: false,
    follow: false,
  },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-black text-white py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">Privacy Policy</h1>
        <div className="space-y-6 text-zinc-300 leading-relaxed">
          <p>Last updated: January 1, 2027</p>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">1. Using the web tool</h2>
            <p>You can use the link form without registering. Enter a public post URL. Keep passwords and private links out of the form.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">2. Video URLs</h2>
            <p>The website forwards the submitted URL to a processing service for analysis. To request a file, it sends the URL and selected format ID. The page cannot verify upstream log retention.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">3. Downloads and recent activity</h2>
            <p>A file can pass through the server or open from a direct link. The browser can store recent titles, thumbnails, platforms, options and dates locally. Clear recent entries on shared devices and check your browser history separately.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">4. Browser storage</h2>
            <p>The recent list uses local storage. Clearing site data can remove that list. Files you saved to your device are managed separately.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">5. Third-Party Services</h2>
            <p>Opening a direct link or an external resource may send a request to another provider. Check its privacy policy before proceeding.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">6. Contact Us</h2>
            <p>If you have any questions, please contact us at privacy@videodownloaderai.com.</p>
          </section>
        </div>
      </div>
    </main>
  );
}
