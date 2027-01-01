/* eslint-disable react/no-unescaped-entities */

import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "https://short.videodownloaderai.com/blog/how-we-test" },
  title: "How We Test Our Guides and Tools | VideoDownloaderAI",
  description: "What we checked in code, simulated in a browser and confirmed on Preview, plus a repeatable procedure for checking a saved copy.",
  openGraph: {
    title: "How We Test Our Guides and Tools | VideoDownloaderAI",
    description: "What we checked in code, simulated in a browser and confirmed on Preview, plus a repeatable procedure for checking a saved copy.",
    url: "https://short.videodownloaderai.com/blog/how-we-test",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: { card: "summary_large_image", title: "How We Test Our Guides and Tools | VideoDownloaderAI", description: "What we checked in code, simulated in a browser and confirmed on Preview, plus a repeatable procedure for checking a saved copy.", images: ["/og-image.png"] },
};

export default function HowWeTestPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 py-16 max-w-3xl">
        <nav className="text-sm text-gray-500 mb-8">
          <a href="/" className="hover:text-white">Home</a>
          <span className="mx-2">/</span>
          <span className="text-white">How We Test</span>
        </nav>

        <h1 className="text-4xl font-bold mb-6">How We Test</h1>

        <div className="bg-green-900/20 border border-green-800/50 rounded-xl p-6 mb-8">
          <p className="text-lg text-green-400 font-semibold">
            A simulated response can show whether the browser saves the right bytes. To learn what a real link offers, you need an authorized post and a record of what came back.
          </p>
        </div>

        <section className="mb-12 space-y-6 text-gray-300">
          <div>
            <h2 className="text-2xl font-bold mb-3 text-red-500">Checks completed for the format selector</h2>
            <ul className="space-y-2 text-gray-400 list-disc list-inside">
              <li>Code review: the format selector separates Video, Audio and Other. Changing categories clears the selection. The browser requests the selected format ID.</li>
              <li>Browser simulation: we used local silent MP3 and WAV samples and a solid-color video. We compared filenames and bytes for file transfers and checked the direct link path. Error responses were also simulated.</li>
              <li>Manual Preview check: the site owner reported saving an authorized TikTok video and a separate audio file on the preview deployment. This result applies to those samples.</li>
              <li>Still open: real downloads on the live domain, conversion to MP3, measured output quality and native app installation require separate checks.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-3 text-red-500">How to repeat a check</h2>
            <ul className="space-y-2 text-gray-400 list-disc list-inside">
              <li>Record the date, build, device, browser and steps. Use a post you own or have permission to save. Record missing options as well as successful requests.</li>
              <li>For a saved file, inspect its dimensions, container, codecs and track list. Play it from the beginning and near the end. Compare matching frames with your own master.</li>
              <li>For notifications, first check the platform guidance. A future test would require two consenting accounts, a recorded action and inspection of both the inbox and device alerts. Actual notification behavior remains unverified.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-3 text-red-500">How to interpret dates</h2>
            <p className="text-gray-400">
              Publication and edit dates describe the article. A dated test needs a separate record of the environment, inputs and outcome. We have no evidence of a fixed retest schedule or a complete historical device matrix.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-3 text-red-500">Corrections</h2>
            <p className="text-gray-400">
              Send the page URL, affected step and a description to support@videodownloaderai.com. Omit private post links and account details.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
