import type { Metadata } from "next";
import type { ReactNode } from "react";

type Guide = {
  title: string;
  description: string;
  url: string;
  published: string;
  updated: string;
  topic: string;
  rows: { action: string; visibility: string }[];
  faq: { question: string; answer: string }[];
};

export function notificationMetadata(guide: Guide): Metadata {
  const { title, description, url, published, updated } = guide;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      siteName: "VideoDownloaderAI",
      publishedTime: published,
      modifiedTime: updated,
      images: [{ url: "/og-image.png", alt: "VideoDownloaderAI" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
  };
}

export function NotificationGuide({ guide, answer, children }: {
  guide: Guide;
  answer: ReactNode;
  children: ReactNode;
}) {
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
      dateModified: guide.updated,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: guide.faq.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="max-w-3xl mx-auto px-4 py-8 sm:py-14 [overflow-wrap:anywhere]">
        <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-gray-300 mb-6">
          <a href="/" className="hover:underline">Home</a>
          <span aria-hidden="true">/</span>
          <a href="/blog" className="hover:underline">Blog</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{guide.topic}</span>
        </nav>

        <article className="space-y-9 text-gray-300 leading-7 [&_a]:text-red-400 [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-white [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-white">
          <header>
            <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">{guide.title}</h1>
            <p className="mt-5 text-lg text-gray-100">{answer}</p>
            <p className="mt-3 text-sm text-gray-400">Updated <time dateTime={guide.updated}>{guide.updated}</time></p>
          </header>

          <table className="w-full table-fixed text-left text-sm sm:text-base">
            <caption className="sr-only">{guide.topic}: actions and visibility</caption>
            <thead className="bg-gray-900 text-white">
              <tr>
                <th scope="col" className="w-1/3 p-3">Action</th>
                <th scope="col" className="p-3">What TikTok documents</th>
              </tr>
            </thead>
            <tbody>
              {guide.rows.map(({ action, visibility }) => (
                <tr key={action} className="border-b border-gray-800 align-top">
                  <th scope="row" className="p-3 text-white font-semibold">{action}</th>
                  <td className="p-3">{visibility}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {children}

          <section className="space-y-4">
            <h2>Frequently asked questions</h2>
            {guide.faq.map(({ question, answer }) => (
              <div key={question} className="border-t border-gray-800 pt-4">
                <h3 className="font-semibold text-white">{question}</h3>
                <p className="mt-1">{answer}</p>
              </div>
            ))}
          </section>
        </article>
      </div>
    </main>
  );
}
