import type { Metadata } from "next";
import { Download } from "lucide-react";
import { clients, latestAndroid, latestDesktop, platforms } from "@/lib/clients";

const title = "Download TikTok Video Downloader for Windows, Mac & Android";
const description = "Choose the downloadxAI installer for your computer or Android phone. Check system requirements and SHA-256 hashes before backing up your TikTok videos.";
const url = "https://short.videodownloaderai.com/download";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", images: ["/og-image.png"] },
};

export default function DownloadPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto px-4 pb-16">
        <nav className="flex flex-wrap justify-between items-center gap-3 py-6">
          <a className="text-xl font-bold" href="/">VideoDownloaderAI</a>
          <a className="underline" href="/">Online downloader</a>
        </nav>
        <header className="max-w-3xl my-10">
          <p className="text-red-400 font-semibold mb-3">downloadxAI</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            Download the TikTok Video Downloader App
          </h1>
          <p className="mt-5 text-gray-300">
            For a single public link or an iPhone, use the <a className="underline" href="/">online tool</a>.
            For recurring backups, queue your own posts and group files by author.
            Only save content you own or have permission to download. Available formats and quality vary by link.
          </p>
        </header>
        <p className="text-gray-300 mb-5">
          On Mac, check About This Mac for an Apple chip or Intel processor.
          On Android, choose ARM64 for a 64-bit ARM system or ARMv7 for an older 32-bit ARM system.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {clients.map(client => (
            <section key={client.file} id={platforms.includes(client) ? client.platform : undefined}
              className="flex flex-col bg-gray-900/50 rounded-xl border border-gray-800 p-5 min-w-0">
              <h2 className="text-2xl font-bold">{client.platform}</h2>
              <p className="mt-1">{client.architecture}</p>
              <p className="text-gray-300 mt-4">{client.system} ? v{client.version}
                {client.versionCode && ` (versionCode ${client.versionCode})`}
              </p>
              <p className="text-sm text-gray-400 mt-2 break-all">{client.file}</p>
              <p className="text-sm text-gray-400 mb-5">{client.bytes.toLocaleString("en-US")} bytes</p>
              <a href={client.url} className="mt-auto flex items-center justify-center gap-2 rounded-lg bg-red-600 hover:bg-red-700 p-3 font-semibold"
                aria-label={`Download ${client.platform} ${client.architecture} v${client.version}`}>
                <Download size={18} aria-hidden /> Download {client.file.split(".").pop()?.toUpperCase()}
              </a>
              <p className="mt-4 text-xs text-gray-400">SHA-256</p>
              <code className="text-xs text-gray-300 break-all select-all">{client.sha256}</code>
            </section>
          ))}
        </div>
        <p className="mt-6 text-gray-300">
          Browse newer builds on GitHub ? <a href={latestDesktop} className="underline">Latest desktop release</a>
          {" ? "}<a href={latestAndroid} className="underline">Latest Android release</a>
        </p>
        <div className="max-w-3xl space-y-5 mt-12 text-gray-300 break-words">
          <h2 className="text-2xl font-bold text-white">Before installing</h2>
          <p>Compare the entire SHA-256 value above with the downloaded file. In Windows PowerShell use <code>Get-FileHash FILE -Algorithm SHA256</code>. On Mac use <code>shasum -a 256 FILE</code>. Replace FILE with the file path. For an APK, verify it on your computer before copying it to your phone.</p>
          <p>These hashes apply only to the versions listed above. Code signing for Windows, macOS and Android and notarization for macOS have not been independently verified here. Keep system protections enabled. Stop if a checksum differs or your device displays a security warning you cannot resolve.</p>
          <h2 className="text-2xl font-bold text-white">Frequently asked questions</h2>
          <h3 className="font-semibold text-white">How can I back up a series on desktop?</h3>
          <p>Use Batch Add for multiple links, select an available quality and check Completed for your files. Search by name or open the folder to organize your edits. See the <a href="/blog/download-tiktok-videos-desktop" className="underline">desktop workflow</a>.</p>
          <h3 className="font-semibold text-white">How do I track downloads on Android?</h3>
          <p>Paste a link, choose a quality and follow the queue. Check Library or History and retry failed tasks. See the <a href="/blog/download-tiktok-videos-android" className="underline">APK guide</a>.</p>
          <h3 className="font-semibold text-white">Can I recover unpublished drafts?</h3>
          <p>No. A local draft has no public link. Export it from the original device first.</p>
          <p>Need help choosing a file? <a className="underline" href="mailto:support@videodownloaderai.com">support@videodownloaderai.com</a></p>
        </div>
      </div>
    </main>
  );
}
