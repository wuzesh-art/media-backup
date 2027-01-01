/* eslint-disable react/no-unescaped-entities */

import type { Metadata } from "next";

const title = "How to Download TikTok Videos and Check Available Formats";
const description = "Follow the browser steps for an authorized TikTok link on desktop or mobile. Compare listed formats, find the saved file and troubleshoot picture or sound.";
const canonical = "https://short.videodownloaderai.com/how-to-download-tiktok-videos";

export const metadata: Metadata = {
  alternates: { canonical },
  title,
  description,
  openGraph: { title, description, url: canonical, type: "article", images: ["/og-image.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
  keywords: [
    "how to download tiktok videos",
    "tiktok available video formats",
    "tiktok file playback",
    "tiktok video saver guide",
    "save tiktok videos",
  ],
};

export default function HowToPage() {
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": title,
    "description": description,
    "supply": ["TikTok video link", "Web browser"],
    "tool": ["VideoDownloaderAI"],
    "step": [
      {
        "@type": "HowToStep",
        "position": 1,
        "name": "Copy the TikTok Video Link",
        "text": "Open a public video you own or have permission to save. Tap Share and choose Copy Link.",
        "url": `${canonical}#step1`
      },
      {
        "@type": "HowToStep",
        "position": 2,
        "name": "Paste the Link",
        "text": "Paste the link on the homepage and choose Download Video.",
        "url": `${canonical}#step2`
      },
      {
        "@type": "HowToStep",
        "position": 3,
        "name": "Choose a Format and Save",
                "text": "In Select Format, open Video for a video file. Audio lists separate audio when available. Other means the type is uncertain. Select a row and press Start Backup. Check browser downloads or choose Download if Ready! appears.",
        "url": `${canonical}#step3`
      }
    ]
  };

  return (
    <main className="min-h-screen bg-black text-white">
      {/* HowTo JSON-LD Schema - GEO Optimization */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      <div className="container mx-auto px-4 py-16 [overflow-wrap:anywhere] max-w-4xl">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-8">
          <a href="/" className="hover:text-white">Home</a>
          <span className="mx-2">/</span>
          <span className="text-white">How-to Guide</span>
        </nav>

        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          {title}
        </h1>

        <p className="text-xl text-gray-400 mb-12">
          Save a public video you own or have permission to download. The options depend on the link. If you need the camera original, check your own backups first.
        </p>

          <section className="mb-12 space-y-4 text-gray-300">
            <h2 className="text-2xl font-bold text-red-500">When to use downloadxAI</h2>
            <p>For one public post, follow the browser steps below. For a series, <a href="/download" className="underline">choose a downloadxAI installer</a> for your system. On desktop use Paste Link or Batch Add. On Android paste a link and watch the queue. Select an available quality and check the saved files before clearing your backup list. On iPhone use the online tool.</p>
          </section>

        {/* Method 1: Desktop */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6 text-red-500">Method 1: On Computer (Windows/Mac)</h2>

          <div className="space-y-8">
            <div id="step1" className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 scroll-mt-20">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center font-bold shrink-0">1</div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">{howToSchema.step[0].name}</h3>
                  <p className="text-gray-400 mb-3">{howToSchema.step[0].text}</p>
                  <p className="text-gray-500 text-sm">Example link: <code className="break-all bg-gray-800 px-2 py-1 rounded">https://www.tiktok.com/@username/video/1234567890</code></p>
                </div>
              </div>
            </div>

            <div id="step2" className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 scroll-mt-20">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center font-bold shrink-0">2</div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">{howToSchema.step[1].name}</h3>
                  <p className="text-gray-400 mb-3">{howToSchema.step[1].text}</p>
                  <p className="text-gray-500 text-sm"><a href="/" className="text-red-500 underline">Open the homepage</a> to check the formats listed for your post.</p>
                </div>
              </div>
            </div>

            <div id="step3" className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 scroll-mt-20">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center font-bold shrink-0">3</div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">{howToSchema.step[2].name}</h3>
                  <p className="text-gray-400 mb-3">{howToSchema.step[2].text}</p>
                  <p className="text-gray-500 text-sm">A video with sound stays under Video. If Audio is empty, this link offers no confirmed separate audio file. Check your player for an audio track.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Method 2: Mobile */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6 text-red-500">Method 2: On Mobile (iPhone/Android)</h2>

          <div className="space-y-8">
            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center font-bold shrink-0">1</div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Open TikTok App & Share</h3>
                  <p className="text-gray-400">Open your own public post or one you have permission to save. Tap Share and then Copy Link.</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center font-bold shrink-0">2</div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Open Browser & Paste</h3>
                  <p className="text-gray-400">Open Safari (iPhone) or Chrome (Android), go to <a href="/" className="text-red-500 underline">VideoDownloaderAI</a>, paste the link, tap <strong>Download Video</strong>.</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center font-bold shrink-0">3</div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Save and check the file</h3>
                  <p className="text-gray-400">In Select Format, choose a Video row and tap Start Backup. If Ready! appears, tap Download. Look in Files or Downloads. On iPhone, use Share and Save Video if available.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tips */}
        <div className="mb-16 bg-gray-900/30 border border-gray-800 rounded-xl p-6">
          <h3 className="font-bold text-lg mb-4">💡 Pro Tips</h3>
          <ul className="space-y-2 text-gray-400">
            <li>• <strong>Picture:</strong> Compare a moving scene and captions before keeping a copy. Extra pixels cannot restore missing detail.</li>
            <li>• <strong>File size:</strong> Compare the size estimates for this post if storage is limited.</li>
            <li>• <strong>Multiple posts:</strong> Check one public link at a time in the browser. The desktop app offers Batch Add for a list of links.</li>
            <li>• <strong>Before editing:</strong> Check the framing, any watermark and the audio track. Keep your own master for future exports.</li>
          </ul>
        </div>

        {/* Troubleshooting */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Troubleshooting</h2>
          <div className="space-y-4">
            <details className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">What if there are no video formats?</summary>
              <p className="text-gray-400 mt-2 text-sm">No video row is confirmed for this request. Check Other for uncertain types. A separate Audio file cannot replace a video. If the whole list is empty, check the public link and permissions.</p>
            </details>
            <details className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">Download is very slow</summary>
              <p className="text-gray-400 mt-2 text-sm">Check the estimated size and your connection. If a smaller option appears, try it once before starting another transfer.</p>
            </details>
            <details className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">File won't play on my phone</summary>
              <p className="text-gray-400 mt-2 text-sm">Check that the transfer finished. MP4 is a container. Its video and audio codecs must work in your player. Try a second trusted player and check whether the file contains an audio track.</p>
            </details>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-red-900/20 border border-red-800/50 rounded-xl p-8">
          <h2 className="text-2xl font-bold mb-4">Ready to Download?</h2>
          <p className="text-gray-400 mb-6">Paste an authorized post link to check the available options.</p>
          <a href="/" className="inline-block bg-red-600 hover:bg-red-500 text-white font-semibold px-8 py-4 rounded-lg transition-colors">
            Start Downloading Now →
          </a>
        </div>

        {/* Related Links */}
        <div className="mt-12 text-center">
          <p className="text-gray-500 mb-4">More resources:</p>
          <div className="flex justify-center gap-4 text-sm">
            <a href="/faq" className="text-red-500 hover:text-red-400 underline">Full FAQ</a>
            <span className="text-gray-600">|</span>
            <a href="/" className="text-red-500 hover:text-red-400 underline">Video Downloader Tool</a>
          </div>
        </div>
      </div>
    </main>
  );
}
