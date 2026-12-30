import type { Metadata } from "next";

const title = "Does TikTok Notify Screenshots? Videos, Stories & DMs Explained";
const description = "Understand TikTok screenshot notifications, Story views, message read status, and which privacy features are officially documented.";
const url = "https://short.videodownloaderai.com/blog/does-tiktok-notify-screenshot";
const published = "2026-07-11";
const modified = "2026-12-30";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    type: "article",
    url,
    publishedTime: published,
    modifiedTime: modified,
    images: [{ url: "/og-image.png", alt: "VideoDownloaderAI" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

const comparisons = [
  {
    action: "Video screenshot",
    evidence: "Conditional: a video view may appear in post view history, depending on the accounts and their settings.",
  },
  {
    action: "Story screenshot",
    evidence: "Confirmed: the creator can see which accounts watched the Story.",
  },
  {
    action: "Text DM screenshot",
    evidence: "Conditional: the sender can see that you read the message when you both have Read status on.",
  },
  {
    action: "Profile screenshot",
    evidence: "Conditional: a profile visit can appear in the other person's history if both accounts have the feature on.",
  },
  {
    action: "Screen recording",
    evidence: "Confirmed for Stories: the creator can see your view. That entry alone cannot establish that you recorded it.",
  },
];

const faq = [
  {
    question: "Does TikTok tell a creator I took a screenshot of a video?",
    answer: "A separate screenshot alert is unconfirmed. A creator who sees your account in post view history can tell you viewed the post. That entry alone does not show a screenshot.",
  },
  {
    question: "Can someone tell if I screenshot their TikTok Story?",
    answer: "TikTok confirms that the creator can see who watched. Its Story guides do not confirm a separate screenshot alert or a screenshot marker beside your name.",
  },
  {
    question: "Does a read receipt tell someone I took a screenshot of a DM?",
    answer: "A read receipt marks the message as read when both people have Read status on. TikTok does not specify a separate screenshot alert for ordinary one-to-one text messages. Other message formats may behave differently.",
  },
  {
    question: "Does TikTok notify someone when I screenshot their profile?",
    answer: "A screenshot alert is unconfirmed. If you both use profile view history, the other person can see your visit. The visit alone cannot tell them what you saved.",
  },
  {
    question: "Does TikTok notify users about screen recording?",
    answer: "The guides cited here do not establish whether starting a screen recording sends a separate alert. You may still appear in the viewer list of a Story you watched.",
  },
  {
    question: "Is downloading a TikTok video the same as taking a screenshot?",
    answer: "A screenshot captures a frame on your screen. The download option lets you save a video file when the creator permits it. The download setting does not say whether the creator gets an alert naming you.",
  },
];

export default function BlogPost() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url,
    author: { "@type": "Organization", name: "VideoDownloaderAI" },
    publisher: {
      "@type": "Organization",
      name: "VideoDownloaderAI",
      logo: { "@type": "ImageObject", url: "https://short.videodownloaderai.com/og-image.png" },
    },
    datePublished: published,
    dateModified: modified,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="container mx-auto px-4 py-10 sm:py-16 max-w-3xl">
        <nav aria-label="Breadcrumb" className="text-sm text-gray-400 mb-8">
          <a href="/" className="hover:text-white">Home</a>
          <span className="mx-2">/</span>
          <a href="/blog" className="hover:text-white">Blog</a>
          <span className="mx-2">/</span>
          <span className="text-white">Screenshot Privacy</span>
        </nav>

        <article className="space-y-9 text-gray-300 leading-7 [&_a]:text-red-400 [&_a]:underline [&_a]:underline-offset-4 [&_h2]:font-bold [&_h2]:text-2xl [&_h2]:text-white">
          <header>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">{title}</h1>
            <p className="text-sm text-gray-400">
              Published <time dateTime={published}>July 11, 2026</time>
              <span className="mx-2" aria-hidden="true">/</span>
              Updated <time dateTime={modified}>December 30, 2026</time>
            </p>
            <p className="mt-5 text-lg text-gray-100">
              <strong>Screenshot alerts are unconfirmed.</strong> TikTok explains who can see a Story view and when a sender can see that you read a message. Neither signal proves you took a screenshot. The guides below leave open whether TikTok sends a separate alert when you capture the screen.
            </p>
          </header>

          <section className="space-y-4">
            <h2>What can the other person see?</h2>
            <p>
              <strong>Confirmed</strong> means TikTok describes the feature. <strong>Conditional</strong> means settings or account eligibility matter. <strong>Unconfirmed</strong> means the available evidence cannot tell us whether an alert fires.
            </p>
            <table className="w-full table-fixed text-left text-sm sm:text-base">
              <caption className="sr-only">Activity visible to other people and evidence for separate capture alerts</caption>
              <thead className="bg-gray-900 text-white">
                <tr>
                  <th scope="col" className="w-[30%] px-1 py-2 sm:p-3">Action</th>
                  <th scope="col" className="p-2 sm:p-3">What others can see</th>
                  <th scope="col" className="w-28 p-2 sm:w-36 sm:p-3">Separate alert?</th>
                </tr>
              </thead>
              <tbody>
                {comparisons.map(({ action, evidence }) => (
                  <tr key={action} className="border-b border-gray-800 align-top">
                    <th scope="row" className="px-1 py-2 sm:p-3 font-semibold text-white">{action}</th>
                    <td className="p-2 sm:p-3">{evidence}</td>
                    <td className="p-2 sm:p-3 text-amber-300">Unconfirmed</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="space-y-3">
            <h2>Stories: a view can show up before you take a screenshot</h2>
            <p>
              A creator can swipe up on a Story to see which accounts watched. If your name appears there, the creator knows you viewed the Story. The list alone cannot tell them whether you kept a copy.
            </p>
            <p>
              <a href="https://www.tiktok.com/support/faq_detail?id=7605444292726905364&lang=en&category=web_posts">TikTok&apos;s Story guide</a> explains the viewer list.
              Its <a href="https://www.tiktok.com/support/faq_detail?id=7543897460150835718&lang=en&category=web_posts">guidance for viewers</a> says that a private account or disabled profile view history does not hide a Story view.
              See <a href="/blog/does-tiktok-notify-screenshot-story">Story screenshots, reactions and replies</a> for what happens if you respond.
            </p>
          </section>

          <section className="space-y-3">
            <h2>DMs: what a read receipt tells the sender</h2>
            <p>
              If you open a text DM and the sender immediately asks about it, a read receipt could explain the timing.{" "}
              <a href="https://www.tiktok.com/support/faq_detail?id=7543897461052529158&lang=en&category=web_using_tiktok">TikTok&apos;s messaging guide</a> says both people must have Read status enabled for the sender to see that you read the message.
            </p>
            <p>
              A separate screenshot alert for an ordinary one-to-one text chat remains unconfirmed. Check any notice shown on a photo or video instead of assuming the same rules apply. Ask before keeping or forwarding a private conversation.
              See <a href="/blog/does-tiktok-notify-screenshot-dms">DM screenshots and read settings</a>.
            </p>
          </section>

          <section className="space-y-3">
            <h2>Video views and profile visits have different rules</h2>
            <p>
              <a href="https://www.tiktok.com/support/faq_detail?id=7543604771517815302&lang=en&category=web_posts">Post view history</a> covers recent posts. For example, if you follow a creator and both of you enable the feature, they can see that you viewed their recent post. Likes and comments can also make a view visible.
            </p>
            <p>
              <a href="https://www.tiktok.com/support/faq_detail?id=7543900303356074502&lang=en">Profile view history</a> can show a visit within the past 30 days when both accounts have it enabled. TikTok limits both history features to people aged 16 or older with fewer than 5,000 followers.
            </p>
            <p>
              A visit or view alone cannot tell the creator whether you saved an image. The guides also leave screen recording alerts unconfirmed across devices and app versions.
            </p>
          </section>

          <section className="space-y-3">
            <h2>Saving a video file instead of a still image</h2>
            <p>
              For your own video or a post you have permission to save, open Share and look for Save video or Download.{" "}
              <a href="https://www.tiktok.com/support/faq_detail?id=7636676986101897748&lang=en&category=web_privacy_user_safety">TikTok&apos;s download settings</a> let creators control whether others can save their posts. Respect that choice if the option is missing.
            </p>
            <p>
              A download permission tells you whether you can save the video. A named alert to the creator remains unconfirmed. Read <a href="/blog/does-tiktok-notify-when-you-download">what creators can see when you download a video</a>. For a supported public link to your own work, you can also use the <a href="/">online video tool</a>.
            </p>
          </section>

          <section className="space-y-4">
            <h2>Frequently asked questions</h2>
            {faq.map(({ question, answer }) => (
              <div key={question} className="border-t border-gray-800 pt-4">
                <h3 className="font-semibold text-white">{question}</h3>
                <p className="mt-1">{answer}</p>
              </div>
            ))}
          </section>

          <nav aria-label="Related guides" className="space-y-2 rounded-xl border border-gray-800 p-5">
            <h2>Related guides</h2>
            <a href="/blog/tiktok-privacy-guide-complete" className="block">TikTok privacy settings</a>
            <a href="/blog/remove-tiktok-watermark" className="block">Watermark removal for your own videos</a>
            <a href="/faq" className="block">Full FAQ</a>
          </nav>
        </article>
      </div>
    </main>
  );
}
