import type { Metadata } from "next";
import type { ReactNode } from "react";

type Guide = {
  title: string;
  description: string;
  url: string;
  published?: string;
  updated?: string;
  faq: { question: string; answer: string }[];
};

const defaultUpdated = "2026-12-31";

export function downloadMetadata({ title, description, url, published, updated = defaultUpdated }: Guide): Metadata {
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title, description, url, type: "article", siteName: "VideoDownloaderAI",
      publishedTime: published, modifiedTime: updated, images: ["/og-image.png"],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
  };
}

export function DownloadGuide({ guide, children }: { guide: Guide; children: ReactNode }) {
  const updated = guide.updated ?? defaultUpdated;
  const site = { "@type": "Organization", name: "VideoDownloaderAI" };
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.title,
      description: guide.description,
      url: guide.url,
      author: site,
      publisher: site,
      datePublished: guide.published,
      dateModified: updated,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: guide.faq.map(({ question, answer }) => ({
        "@type": "Question", name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="max-w-3xl mx-auto px-4 py-8 sm:py-14 [overflow-wrap:anywhere]">
        <nav aria-label="Breadcrumb" className="flex gap-3 text-sm text-gray-300 mb-6">
          <a href="/" className="underline">Home</a>
          <span aria-hidden="true">/</span>
          <a href="/blog" className="underline">Blog</a>
        </nav>
        <article className="space-y-9 text-gray-300 leading-7 [&_a]:text-red-400 [&_a]:underline [&_a]:underline-offset-4 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-white [&_h3]:font-semibold [&_h3]:text-white">
          <header>
            <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">{guide.title}</h1>
            <p className="mt-3 text-sm text-gray-400">Updated <time dateTime={updated}>{updated}</time></p>
          </header>
          {children}
          <section className="space-y-4">
            <h2>Frequently asked questions</h2>
            {guide.faq.map(({ question, answer }) => (
              <div key={question} className="border-t border-gray-800 pt-4">
                <h3>{question}</h3>
                <p className="mt-1">{answer}</p>
              </div>
            ))}
          </section>
        </article>
      </div>
    </main>
  );
}
