/* eslint-disable react/no-unescaped-entities */

import { platforms } from "@/lib/clients";
import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";

const title = "TikTok Video Downloader for Your Own Posts";
const description = "Paste a public TikTok link you have permission to save. Compare the formats available for that post and check the saved video on your device.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "tiktok video downloader",
    "tiktok download formats",
    "tiktok video backup",
    "save tiktok video",
    "tiktok video file types",
    "tiktok video quality",
  ],
  alternates: {
    canonical: "https://short.videodownloaderai.com/",
  },
  openGraph: {
    title,
    images: ["/og-image.png"],
    description,
    url: "https://short.videodownloaderai.com/",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

export default function Home() {
  const watermarkAnswer =
    "The available copy may still show a watermark. A mark embedded in the picture stays in the file. For an unmarked copy of your own work, look for your camera recording or editing project.";
  const saveLocation =
    "Check the download list in your browser. On iPhone, look in Files and use Save Video if Photos supports the file. On Android, check Downloads. On desktop, check the folder your browser uses.";
  const downloadAnswer =
    "TikTok explains who can save a video in the app. Whether TikTok alerts the creator when you use a third-party downloader is unconfirmed. Do not assume the download is anonymous.";
  const downloadGuideLabel = "Read the full privacy guide";
  const troubleshootingAnswer = "Check the post link, available formats and the download list in your browser. Only save public videos you own or have permission to download.";
  const troubleshootingLabel = "Open the TikTok Download Troubleshooter";
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is this tool completely free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The web form has no payment step or signup requirement.",
        },
      },
      {
        "@type": "Question",
        name: "Does it really remove the watermark?",
        acceptedAnswer: {
          "@type": "Answer",
          text: watermarkAnswer,
        },
      },
      {
        "@type": "Question",
        name: "Is it safe to use?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The browser sends your link to our service for analysis. A download may pass through the server or open a direct link. Recent backup details can remain in this browser. Avoid sensitive links.",
        },
      },
      {
        "@type": "Question",
        name: "Can I download other people's videos?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Use public posts you own or have permission to save. Check download settings and reuse rights before sharing.",
        },
      },
      {
        "@type": "Question",
        name: "Why can't I download a specific video?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `${troubleshootingAnswer} ${troubleshootingLabel}.`,
        },
      },
      {
        "@type": "Question",
        name: "Where do downloaded files get saved?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `${saveLocation} See our iPhone guide and Android guide.`,
        },
      },
      {
        "@type": "Question",
        name: "Does TikTok notify the creator when I download their video?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `${downloadAnswer} ${downloadGuideLabel}.`,
        },
      },
    ],
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Header / Nav */}
      <header className="container mx-auto px-4 py-4">
        <nav className="flex flex-wrap justify-between items-center" aria-label="Main navigation">
          <a href="/" className="text-xl font-bold text-white hover:text-gray-300 transition-colors px-3 py-3 min-h-[48px] flex items-center">
            VideoDownloaderAI
          </a>
          <div className="flex flex-wrap justify-between w-full sm:w-auto sm:gap-4">
            <a href="/download" className="text-red-400 font-semibold py-3">Download</a>
            <a href="/blog" className="text-gray-400 hover:text-white transition-colors px-1 sm:px-3 py-2 min-h-[48px] flex items-center">Guides</a>
            <a
              href="/how-to-download-tiktok-videos"
              className="text-gray-400 hover:text-white transition-colors px-1 sm:px-3 py-2 min-h-[48px] flex items-center"
            >
              How-To
            </a>
            <a
              href="/faq"
              className="text-gray-400 hover:text-white transition-colors px-1 sm:px-3 py-2 min-h-[48px] flex items-center"
            >
              FAQ
            </a>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 pt-4 sm:pt-12 pb-12">
        {/* Hero Section */}
        <div className="text-center mb-8 sm:mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-6 tracking-tight leading-tight">
            {title}
          </h1>
          <p className="text-base sm:text-xl text-gray-400 max-w-3xl mx-auto mb-4">
            Compare the formats available for your post and save a copy for offline use. Keep your camera file for editing.
          </p>
          <p className="text-sm text-gray-500">
            Use a public TikTok link for a video you own or have permission to save.
          </p>
        </div>

        {/* Main Tool */}
        <HomeClient />

        <section className="max-w-4xl mx-auto mt-12 rounded-xl border border-gray-800 bg-gray-900/50 p-5 sm:p-8">
          <h2 className="text-2xl font-bold">Back up your TikTok library with downloadxAI</h2>
          <p className="mt-3 text-gray-300">
            On Windows and Mac, use Batch Add for a list of public links. Choose from available qualities and check Completed.
            On Android, paste one permitted link, follow its queue status and check Library or History. Retry a failed task after checking the link.
          </p>
          <div className="grid sm:grid-cols-3 gap-3 mt-5">
            {platforms.map(client => (
                <a key={client.platform} href={`/download#${client.platform}`} className="rounded-lg border border-gray-700 hover:border-red-500 p-4">
                  <span className="block font-semibold text-red-400">{client.platform} downloads &rarr;</span>
                  <span className="text-sm text-gray-300">v{client.version} &middot; {client.system}
                    {client.platform === "Windows" && " 64-bit"}
                  </span>
                </a>
            ))}
          </div>
        </section>

        {/* Trust Signals */}
        <div className="mt-16 text-center max-w-2xl mx-auto">
          <p className="text-gray-400 text-sm mb-3">
            Built for creators who want to back up their own TikTok content.
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-gray-500 text-sm">
            <span className="flex items-center gap-1">✓ No signup</span>
            <span className="flex items-center gap-1">✓ No browser extension</span>
            <span className="flex items-center gap-1">✓ HTTPS connection</span>
            <span className="flex items-center gap-1">✓ No TikTok login</span>
          </div>
          <p className="text-gray-600 text-xs mt-4 max-w-xl mx-auto">
            For personal use only. Respect creators' rights. Not affiliated with TikTok or ByteDance.
          </p>
        </div>

        {/* Features Grid */}
        <div className="mt-20">
          <h2 className="text-2xl font-bold text-center mb-8">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 text-center">
              <div className="text-4xl mb-4">🚫</div>
              <h3 className="font-semibold text-lg mb-2">Check for marks</h3>
              <p className="text-gray-400 text-sm">Preview the copy before editing. A logo embedded in the picture can remain.</p>
            </div>
            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 text-center">
              <div className="text-4xl mb-4">🎬</div>
              <h3 className="font-semibold text-lg mb-2">Available formats</h3>
              <p className="text-gray-400 text-sm">Compare the quality and size estimates in Video. Check Audio for a separate track and Other for unconfirmed types.</p>
            </div>
            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 text-center">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="font-semibold text-lg mb-2">No Signup</h3>
              <p className="text-gray-400 text-sm">Paste a link to check the available options.</p>
            </div>
            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 text-center">
              <div className="text-4xl mb-4">📱</div>
              <h3 className="font-semibold text-lg mb-2">Mobile Friendly</h3>
              <p className="text-gray-400 text-sm">Check browser downloads on iPhone or Android, then open the saved copy.</p>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center text-2xl font-bold mb-4">1</div>
              <h3 className="font-semibold mb-2">Copy Link</h3>
              <p className="text-gray-400 text-sm">Open TikTok app, tap Share, copy video link</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center text-2xl font-bold mb-4">2</div>
              <h3 className="font-semibold mb-2">Paste URL</h3>
              <p className="text-gray-400 text-sm">Paste the link in the box above and click Download Video</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center text-2xl font-bold mb-4">3</div>
              <h3 className="font-semibold mb-2">Download</h3>
              <p className="text-gray-400 text-sm">In Select Format, choose a Video row and press Start Backup. Check browser downloads. If Ready! appears, click Download.</p>
            </div>
          </div>
        </div>

        {/* What This Tool Can and Cannot Do */}
        <div className="mt-20 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">What This Tool Can and Cannot Do</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-green-900/10 border border-green-800/30 rounded-xl p-5">
              <h4 className="font-semibold text-green-400 mb-3">✅ Supported</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Supported public TikTok video links you have permission to save</li>
                <li>• A choice of formats when the link returns multiple options</li>
                <li>• Desktop and mobile browsers with file saving enabled</li>
                <li>• No account, no signup, no app install</li>
              </ul>
            </div>
            <div className="bg-yellow-900/10 border border-yellow-800/30 rounded-xl p-5">
              <h4 className="font-semibold text-yellow-400 mb-3">⚠️ Not Supported</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>• Private or friends-only videos</li>
                <li>• Bulk export of an entire account (one link at a time)</li>
                <li>• Some region-restricted videos</li>
                <li>• Videos deleted by the creator or TikTok</li>
              </ul>
            </div>
          </div>
          <p className="text-gray-500 text-sm mt-4 text-center">
            Save a sample before removing your master. See <a className="underline" href="/blog/how-we-test">How we test</a>.
          </p>
        </div>

        {/* Quick FAQ */}
        <div className="mt-20 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">Quick FAQ</h2>
          <div className="space-y-4">
            <details className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">Is this tool completely free?</summary>
              <p className="text-gray-400 mt-2 text-sm">The web form has no payment step or signup requirement.</p>
            </details>
            <details className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">Does it really remove the watermark?</summary>
              <p className="text-gray-400 mt-2 text-sm">{watermarkAnswer}</p>
            </details>
            <details className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">Is it safe to use?</summary>
              <p className="text-gray-400 mt-2 text-sm">The browser sends your link to our service for analysis. A download may pass through the server or open a direct link. Recent backup details can remain in this browser. Avoid sensitive links.</p>
            </details>
            <details className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">Can I download other people's videos?</summary>
              <p className="text-gray-400 mt-2 text-sm">Use public posts you own or have permission to save. Check download settings and reuse rights before sharing.</p>
            </details>
            <details className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">Why can't I download a specific video?</summary>
              <p className="text-gray-400 mt-2 text-sm">{troubleshootingAnswer} <a href="/blog/tiktok-downloader-not-working#troubleshooter" className="text-red-500 underline">{troubleshootingLabel}</a>.</p>
            </details>
            <details className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">Where do downloaded files get saved?</summary>
              <p className="text-gray-400 mt-2 text-sm">{saveLocation} See our <a href="/blog/save-tiktok-to-iphone-camera-roll" className="text-red-500 underline">iPhone guide</a> and <a href="/blog/download-tiktok-videos-android" className="text-red-500 underline">Android guide</a>.</p>
            </details>
            <details className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">Does TikTok notify the creator when I download their video?</summary>
              <p className="text-gray-400 mt-2 text-sm">{downloadAnswer} <a href="/blog/does-tiktok-notify-when-you-download" className="text-red-500 underline">{downloadGuideLabel}</a>.</p>
            </details>
          </div>
        </div>

        {/* Recommended Reading */}
        <div className="mt-20 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold mb-6 text-center">Recommended Reading</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a href="/blog/how-to-download-tiktok-without-watermark" className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-red-500 transition-colors block">
              <h3 className="font-semibold mb-2">How to check for a copy without a watermark</h3>
              <p className="text-gray-400 text-sm">Compare the copies available on your phone or computer.</p>
            </a>
            <a href="/blog/remove-tiktok-watermark" className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-red-500 transition-colors block">
              <h3 className="font-semibold mb-2">How to Remove a TikTok Watermark: Compare Five Methods</h3>
              <p className="text-gray-400 text-sm">Review original exports, saved copies and cropping before editing.</p>
            </a>
            <a href="/blog/how-to-download-tiktok-videos-on-pc" className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-red-500 transition-colors block">
              <h3 className="font-semibold mb-2">How to Download on PC (Windows & Mac)</h3>
              <p className="text-gray-400 text-sm">Choose the browser or Windows and Mac app workflow.</p>
            </a>
            <a href="/blog/why-cant-i-download-my-tiktok-video" className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-red-500 transition-colors block">
              <h3 className="font-semibold mb-2">Why Can't I Download My TikTok Video?</h3>
              <p className="text-gray-400 text-sm">Check a missing Save video option, a failed save or a draft.</p>
            </a>
            <a href="/blog/download-all-tiktok-videos" className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-red-500 transition-colors block">
              <h3 className="font-semibold mb-2">Back up your own TikTok videos</h3>
              <p className="text-gray-400 text-sm">Track individual links and verify your archive as you go.</p>
            </a>
            <a href="/blog/how-to-download-tiktok-videos-complete-guide" className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-red-500 transition-colors block">
              <h3 className="font-semibold mb-2">Complete Guide: All Platforms</h3>
              <p className="text-gray-400 text-sm">Find your file on iPhone, Android, Windows or Mac.</p>
            </a>
          </div>
        </div>

        {/* Internal Links */}
        <div className="mt-20 text-center">
          <p className="text-gray-400 mb-4">Need more help?</p>
          <div className="flex justify-center gap-4 items-center">
            <a
              href="/how-to-download-tiktok-videos"
              className="text-red-500 hover:text-red-400 underline px-4 py-3 min-h-[48px] flex items-center"
            >
              Step-by-Step Guide
            </a>
            <span className="text-gray-600">|</span>
            <a
              href="/faq"
              className="text-red-500 hover:text-red-400 underline px-4 py-3 min-h-[48px] flex items-center"
            >
              Full FAQ
            </a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-20 pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
                <p>VideoDownloaderAI | Check available TikTok formats</p>
        <p className="mt-2">Not affiliated with TikTok. For personal use only. Respect creators' rights.</p>
        <div className="mt-4 flex justify-center gap-4 text-xs">
          <a href="/about" className="hover:text-white transition-colors">About</a>
          <a href="/contact" className="hover:text-white transition-colors">Contact</a>
          <a href="/dmca" className="hover:text-white transition-colors">DMCA</a>
          <a href="/privacy" className="hover:text-white transition-colors">Privacy</a>
          <a href="/terms" className="hover:text-white transition-colors">Terms</a>
        </div>
      </footer>
    </div>
  );
}
