import type { Metadata } from "next";
import type { ReactNode } from "react";

type Guide = {
  slug: string;
  title: string;
  description: string;
  published: string;
  updated: string;
  faq: { question: string; answer: string }[];
};

function canonical(guide: Guide) {
  return `https://short.videodownloaderai.com/blog/${guide.slug}`;
}

export function guideMetadata(guide: Guide): Metadata {
  const { title, description, published, updated } = guide;
  const url = canonical(guide);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      publishedTime: published,
      modifiedTime: updated,
      images: ["/og-image.png"],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
  };
}

export const checkerUrl = "/blog/if-i-deactivate-tiktok-will-i-lose-my-drafts#draft-backup-checker";

export const sources = {
  drafts: "https://support.tiktok.com/en/using-tiktok/creating-videos/editing-posting-and-deleting",
  deactivate: "https://support.tiktok.com/en/account-and-privacy/deleting-an-account/deactivate-your-account",
  save: "https://support.tiktok.com/en/using-tiktok/exploring-videos/video-downloads",
  apple: "https://support.apple.com/en-us/108429",
  android: "https://support.google.com/android/answer/7431795?hl=en",
  deletion: "https://support.tiktok.com/en/account-and-privacy/deleting-an-account/deleting-an-account",
  data: "https://support.tiktok.com/en/account-and-privacy/personalized-ads-and-data/requesting-your-data",
};

export function DraftGuide({ guide, answer, children }: {
  guide: Guide;
  answer: ReactNode;
  children: ReactNode;
}) {
  const organization = { "@type": "Organization", name: "VideoDownloaderAI" };
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.title,
      description: guide.description,
      url: canonical(guide),
      author: organization,
      publisher: organization,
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
        <nav aria-label="Breadcrumb" className="mb-6 flex gap-3 text-sm text-gray-300">
          <a href="/" className="hover:underline">Home</a>
          <span aria-hidden="true">/</span>
          <a href="/blog" className="hover:underline">Blog</a>
        </nav>
        <article className="space-y-9 leading-7 text-gray-300 [&_a]:text-red-400 [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-white [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-white [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:mt-2">
          <header>
            <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">{guide.title}</h1>
            <p className="mt-5 text-lg text-gray-100">{answer}</p>
            <p className="mt-3 text-sm text-gray-400">Updated <time dateTime={guide.updated}>{guide.updated}</time></p>
          </header>
          {children}
          <section className="space-y-3">
            <h2>Frequently asked questions</h2>
            {guide.faq.map(({ question, answer }) => (
              <details key={question} className="bg-gray-900/50 border border-gray-800 rounded-xl p-4">
                <summary className="font-semibold cursor-pointer text-white">{question}</summary>
                <p className="mt-3">{answer}</p>
              </details>
            ))}
          </section>
        </article>
      </div>
    </main>
  );
}
