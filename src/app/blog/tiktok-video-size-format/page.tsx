/* eslint-disable react/no-unescaped-entities */

import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "https://short.videodownloaderai.com/blog/tiktok-video-size-format" },
  title: "TikTok Video Size, Dimensions & Format Guide (2026)",
  description: "Official TikTok video size, aspect ratio, resolution, and format specs. 9:16, 1080×1920, MP4, H.264. Optimize your uploads for maximum quality.",
  keywords: [
    "tiktok video size",
    "tiktok video dimensions",
    "tiktok aspect ratio",
    "best format for tiktok",
    "tiktok resolution",
    "tiktok video specs",
  ],
  openGraph: {
    title: "TikTok Video Size, Dimensions & Format Guide (2026)",
    description: "Official specs: 9:16, 1080×1920, MP4, H.264. Optimize uploads for max quality.",
    type: "article",
    url: "https://short.videodownloaderai.com/blog/tiktok-video-size-format",
    publishedTime: "2026-07-07",
  },
};

export default function BlogPost() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "TikTok Video Size, Dimensions & Format Guide (2026)",
    author: { "@type": "Organization", name: "VideoDownloaderAI" },
    publisher: {
      "@type": "Organization",
      name: "VideoDownloaderAI",
      logo: { "@type": "ImageObject", url: "https://short.videodownloaderai.com/og-image.png" },
    },
    datePublished: "2026-07-07",
    dateModified: "2026-07-07",
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <div className="container mx-auto px-4 py-16 max-w-3xl">
        <nav className="text-sm text-gray-500 mb-8">
          <a href="/" className="hover:text-white">Home</a>
          <span className="mx-2">/</span>
          <a href="/blog" className="hover:text-white">Blog</a>
          <span className="mx-2">/</span>
          <span className="text-white">Video Specs</span>
        </nav>

        <article>
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              TikTok Video Size, Dimensions & Format Guide
            </h1>
            <div className="flex items-center gap-4 text-gray-400 text-sm">
              <span>Jul 7, 2026</span>
              <span>•</span>
              <span>4 min read</span>
            </div>
          </header>

          <div className="bg-green-900/20 border border-green-800/50 rounded-xl p-6 mb-8">
            <p className="text-lg text-green-400 font-semibold">
              Short answer: TikTok&apos;s recommended video size is 1080×1920 pixels (9:16 aspect ratio), MP4 format, H.264 video codec, AAC audio codec, under 10 minutes and 287.6 MB. Vertical videos perform best.
            </p>
          </div>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-red-500">Official TikTok Video Specs (2026)</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border border-gray-800 rounded-xl">
                <thead>
                  <tr className="bg-gray-900">
                    <th className="p-4 border-b border-gray-800">Spec</th>
                    <th className="p-4 border-b border-gray-800">Recommendation</th>
                  </tr>
                </thead>
                <tbody className="text-gray-400">
                  <tr className="border-b border-gray-800">
                    <td className="p-4 font-semibold text-white">Aspect Ratio</td>
                    <td className="p-4">9:16 (vertical) — best for For You Page</td>
                  </tr>
                  <tr className="border-b border-gray-800">
                    <td className="p-4 font-semibold text-white">Resolution</td>
                    <td className="p-4">1080 × 1920 pixels (minimum 540×960)</td>
                  </tr>
                  <tr className="border-b border-gray-800">
                    <td className="p-4 font-semibold text-white">Format</td>
                    <td className="p-4">MP4 or MOV</td>
                  </tr>
                  <tr className="border-b border-gray-800">
                    <td className="p-4 font-semibold text-white">Video Codec</td>
                    <td className="p-4">H.264 (AVC)</td>
                  </tr>
                  <tr className="border-b border-gray-800">
                    <td className="p-4 font-semibold text-white">Audio Codec</td>
                    <td className="p-4">AAC</td>
                  </tr>
                  <tr className="border-b border-gray-800">
                    <td className="p-4 font-semibold text-white">Frame Rate</td>
                    <td className="p-4">30fps or 60fps (60fps for action/sports)</td>
                  </tr>
                  <tr className="border-b border-gray-800">
                    <td className="p-4 font-semibold text-white">Bitrate</td>
                    <td className="p-4">Variable, ~8-16 Mbps for 1080p</td>
                  </tr>
                  <tr className="border-b border-gray-800">
                    <td className="p-4 font-semibold text-white">Max Duration</td>
                    <td className="p-4">10 minutes (was 3 minutes, extended in 2024)</td>
                  </tr>
                  <tr className="border-b border-gray-800">
                    <td className="p-4 font-semibold text-white">Max File Size</td>
                    <td className="p-4">287.6 MB (iOS), 72 MB (Android web upload)</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-white">File Extension</td>
                    <td className="p-4">.mp4 (most compatible)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-red-500">Why 9:16 Vertical Matters</h2>
            <p className="text-gray-300 mb-4">
              TikTok is a mobile-first platform. 9:16 vertical videos take up the full screen on phones, which leads to higher watch time and better algorithm performance. Horizontal videos (16:9) are supported but get black bars and lower engagement.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-green-900/10 border border-green-800/30 rounded-xl p-4">
                <h4 className="font-semibold text-green-400 mb-2">✅ 9:16 Vertical</h4>
                <p className="text-gray-400 text-sm">Full screen on mobile. Best for FYP. Highest engagement.</p>
              </div>
              <div className="bg-yellow-900/10 border border-yellow-800/30 rounded-xl p-4">
                <h4 className="font-semibold text-yellow-400 mb-2">⚠️ 1:1 Square</h4>
                <p className="text-gray-400 text-sm">Works but has black bars. OK for cross-posting to Instagram.</p>
              </div>
              <div className="bg-red-900/10 border border-red-800/30 rounded-xl p-4">
                <h4 className="font-semibold text-red-400 mb-2">❌ 16:9 Horizontal</h4>
                <p className="text-gray-400 text-sm">Black bars on mobile. Lowest engagement on TikTok.</p>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-red-500">Cross-Posting to Reels & Shorts: Same Specs?</h2>
            <p className="text-gray-300 mb-4">
              Instagram Reels and YouTube Shorts use the same 9:16 vertical format. If you download a TikTok video and want to repost:
            </p>
            <ul className="space-y-2 text-gray-400 list-disc list-inside">
              <li>Download in <strong>1024p HD</strong> to preserve quality</li>
              <li>Remove the TikTok watermark first (Instagram penalizes competitor watermarks)</li>
              <li>Keep 9:16 ratio — no need to reformat</li>
              <li>Max length: Reels 90s, Shorts 60s (trim if needed)</li>
            </ul>
            <div className="mt-4 bg-red-900/20 border border-red-800/50 rounded-lg p-4 text-center">
              <a href="/blog/tiktok-video-blurry-fix" className="inline-block bg-red-600 hover:bg-red-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
                Fix Blurry Downloads →
              </a>
            </div>
          </section>

          <div className="mt-12 bg-gray-900/30 border border-gray-800 rounded-xl p-6">
            <h3 className="font-bold mb-4">Related Guides</h3>
            <div className="space-y-3">
              <a href="/blog/tiktok-video-blurry-fix" className="block text-red-500 hover:text-red-400">Fix Blurry Downloads →</a>
              <a href="/blog/repost-tiktok-to-instagram-reels" className="block text-red-500 hover:text-red-400">Repost to Instagram Reels →</a>
              <a href="/faq" className="block text-red-500 hover:text-red-400">Full FAQ →</a>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
