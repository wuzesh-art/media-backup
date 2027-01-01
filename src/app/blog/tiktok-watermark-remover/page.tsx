/* eslint-disable react/no-unescaped-entities */

import type { Metadata } from "next";

const title = "TikTok Watermark Remover: Check Available Copies of Your Video";
const description = "Use a public TikTok link you have permission to save. Compare the available file types, check the saved copy for marks and decide whether cropping makes sense.";

const steps = [
  {
    name: "Copy TikTok Link",
    text: "On a public post you own or have permission to save, tap Share and choose Copy Link.",
  },
  {
    name: "Check Available Formats",
    text: "Paste the link on the homepage and click Download Video. Compare the options returned for that post.",
  },
  {
    name: "Save and Inspect",
    text: "Select a listed format and press Start Backup. Check downloads or use Download if Ready! appears. Play the copy to check for marks and sound.",
  },
];

export const metadata: Metadata = {
  alternates: { canonical: "https://short.videodownloaderai.com/blog/tiktok-watermark-remover" },
  title,
  description,
  keywords: [
    "tiktok watermark remover",
    "remove tiktok watermark free online",
    "tiktok video quality",
    "check tiktok video formats",
    "free watermark remover",
  ],
  metadataBase: new URL("https://short.videodownloaderai.com"),
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
  openGraph: {
    title,
    images: ["/og-image.png"],
    description,
    url: "https://short.videodownloaderai.com/blog/tiktok-watermark-remover",
    type: "website",
  },
};

export default function WatermarkRemoverPage() {
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: title,
    description,
    step: steps.map(({ name, text }) => ({ "@type": "HowToStep", name, text })),
  };

  return (
    <main className="min-h-screen bg-black text-white [overflow-wrap:anywhere]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <nav className="text-sm text-gray-500 mb-6">
          <a href="/" className="hover:text-white">Home</a>
          <span className="mx-2">/</span>
          <span className="text-white">TikTok Watermark Remover</span>
        </nav>

        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">
          {title}
        </h1>
        <p className="text-xl text-gray-400 text-center mb-10 max-w-2xl mx-auto">
          Open your own post in the downloader to see which copies are available. A watermark embedded in the video can remain at any resolution.
        </p>

        {/* 工具入口 */}
        <div id="top" className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8 mb-12">
          <div className="flex flex-col sm:flex-row gap-4">
            <p className="flex-1 self-center text-gray-300">Have a link? Open the downloader and paste it there to see your options.</p>
            <a href="/" className="bg-red-600 hover:bg-red-500 text-white font-semibold px-4 text-center py-3 rounded-lg transition-colors">
              Open Downloader
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-6 mt-6 text-sm text-gray-400">
            <span className="flex items-center gap-2">✅ No signup</span>
            <span className="flex items-center gap-2">✅ Formats vary</span>
            <span className="flex items-center gap-2">✅ iPhone & Android</span>
            <span className="flex items-center gap-2">✅ No app install</span>
          </div>
          <p className="text-xs text-gray-600 text-center mt-4">
            Only download videos you own or have permission to use.
          </p>
        </div>

        {/* 快速说明 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-6">
            <div className="text-red-500 text-2xl mb-3">1</div>
            <h3 className="font-bold mb-2">{steps[0].name}</h3>
            <p className="text-gray-400 text-sm">{steps[0].text}</p>
          </div>
          <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-6">
            <div className="text-red-500 text-2xl mb-3">2</div>
            <h3 className="font-bold mb-2">{steps[1].name}</h3>
            <p className="text-gray-400 text-sm">{steps[1].text}</p>
          </div>
          <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-6">
            <div className="text-red-500 text-2xl mb-3">3</div>
            <h3 className="font-bold mb-2">{steps[2].name}</h3>
            <p className="text-gray-400 text-sm">{steps[2].text}</p>
          </div>
        </div>

        {/* 有链接 vs 没链接 分流 */}
        <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-6 mb-12">
          <h2 className="text-2xl font-bold mb-4">Do You Have the TikTok Link?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-green-900/10 border border-green-800/30 rounded-lg p-4">
              <h4 className="font-semibold text-green-400 mb-2">✅ I have the link</h4>
              <p className="text-gray-400 text-sm mb-3">Compare the listed formats. The saved copy may differ from the file you uploaded. Keep the original recording if you need it for editing.</p>
              <a href="#top" className="text-red-500 text-sm underline">Go to the downloader link →</a>
            </div>
            <div className="bg-yellow-900/10 border border-yellow-800/30 rounded-lg p-4">
              <h4 className="font-semibold text-yellow-400 mb-2">⚠️ I only have a saved video</h4>
              <p className="text-gray-400 text-sm mb-3">If the mark is part of the picture, changing the file type leaves it in place. Cropping sacrifices part of the frame.</p>
              <a href="/blog/remove-tiktok-watermark-without-link" className="text-red-500 text-sm underline">See options for saved videos →</a>
            </div>
          </div>
        </div>

        {/* 对比表 */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Link-Based vs Crop vs AI Remover</h2>
            <table className="w-full table-fixed text-left border border-gray-800 rounded-xl max-sm:[overflow-wrap:anywhere] max-sm:text-sm max-sm:[&_td]:px-1 max-sm:[&_th]:px-1">
            <thead>
              <tr className="bg-gray-900">
                <th className="p-4 border-b border-gray-800">Method</th>
                <th className="p-4 border-b border-gray-800">Quality</th>
                <th className="p-4 border-b border-gray-800">Time</th>
                <th className="p-4 border-b border-gray-800">Best For</th>
              </tr>
            </thead>
            <tbody className="text-gray-400">
              <tr className="border-b border-gray-800 bg-green-900/5">
                <td className="p-4 font-semibold text-white">Link-based download</td>
                <td className="p-4 text-green-400">Varies by link</td>
                <td className="p-4 text-green-400">Varies by size and connection</td>
                <td className="p-4">Checking a permitted post</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="p-4 font-semibold text-white">Crop a copy</td>
                <td className="p-4 text-yellow-400">Loses frame</td>
                <td className="p-4 text-yellow-400">Depends on edit</td>
                <td className="p-4">Saved videos only</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-white">AI watermark remover</td>
                <td className="p-4 text-yellow-400">Inconsistent</td>
                <td className="p-4 text-yellow-400">Varies by tool</td>
                <td className="p-4">Experimental</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* FAQ */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4">FAQ</h2>
          <div className="space-y-4">
            <details className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">Is this really free?</summary>
              <p className="text-gray-400 mt-2 text-sm">Yes. No hidden fees, no credit card, no premium tier. We may add optional Pro features in the future, but core downloads remain free.</p>
            </details>
            <details className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">Does TikTok alert the creator when I use a third-party downloader?</summary>
              <p className="text-gray-400 mt-2 text-sm">Whether TikTok alerts the creator about a third-party download is unconfirmed. TikTok&apos;s in-app download permissions do not establish what it records about other tools. Only save videos you own or have permission to use.</p>
            </details>
            <details className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">Can I remove the watermark from someone else's video?</summary>
              <p className="text-gray-400 mt-2 text-sm">A public link may have no usable copy. Only save and edit a post you own or have explicit permission to use.</p>
            </details>
            <details className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
              <summary className="font-semibold cursor-pointer">Why is my downloaded video still blurry?</summary>
              <p className="text-gray-400 mt-2 text-sm">Compare the local copy with the post and your recording. A higher pixel count alone cannot restore lost detail. <a href="/blog/tiktok-video-blurry-fix" className="text-red-500 underline">Check five causes →</a></p>
            </details>
          </div>
        </div>

        {/* 相关文章 */}
        <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-6">
          <h3 className="font-bold mb-4">Detailed Guides</h3>
          <div className="space-y-3">
            <a href="/blog/remove-tiktok-watermark" className="block text-red-500 hover:text-red-400">How to Remove TikTok Watermark: 5 Methods →</a>
            <a href="/blog/remove-tiktok-watermark-without-link" className="block text-red-500 hover:text-red-400">Remove Watermark Without Link →</a>
            <a href="/blog/save-tiktok-to-iphone-camera-roll" className="block text-red-500 hover:text-red-400">iPhone: Save to Camera Roll →</a>
            <a href="/blog/download-tiktok-videos-android" className="block text-red-500 hover:text-red-400">Android Download Guide →</a>
          </div>
        </div>
      </div>
    </main>
  );
}
