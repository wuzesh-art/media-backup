import { DraftGuide, guideMetadata, sources, checkerUrl } from "../DraftGuide";

const guide = {
  slug: "if-i-offload-tiktok-will-i-lose-my-drafts",
  title: "Will Offloading TikTok Delete My Drafts on iPhone?",
  description: "Compare Offload App and Delete App in iPhone Storage. See what Apple keeps, what TikTok leaves uncertain and how to check a draft before freeing space.",
  published: "2026-09-09",
  updated: "2026-12-30",
  faq: [
    {
      question: "Does a large Documents & Data number prove my drafts are there?",
      answer: "No. The number describes space used by the app’s files. It does not tell you which edits are present or whether TikTok can open them.",
    },
    {
      question: "Is automatic offloading a draft backup?",
      answer: "No. Offloading manages storage on this iPhone. A backup you can check is a separate copy that plays outside TikTok.",
    },
  ],
};

export const metadata = guideMetadata(guide);

export default function BlogPost() {
  return (
    <DraftGuide guide={guide} answer={
      <>
        <strong>Offloading keeps the app’s documents and data on your iPhone.</strong> Apple explains what iOS retains, but TikTok does not guarantee that a draft will open after you reinstall. Save a playable copy before you offload.
      </>
    }>
      <section className="space-y-3">
        <h2>Read the two sizes in iPhone Storage</h2>
        <p>Go to <strong>Settings &gt; General &gt; iPhone Storage &gt; TikTok</strong>. Compare App Size with Documents &amp; Data. If most of the space is in documents and data, offloading may free less room than you expect.</p>
        <div className="grid sm:grid-cols-2 gap-3">
          <div className="rounded-xl bg-gray-900 p-4">
            <h3 className="font-bold text-white">Offload App</h3>
            <p>iOS removes the app itself and retains its documents and data. You need the app back on the phone to check the editor.</p>
          </div>
          <div className="rounded-xl bg-gray-900 p-4">
            <h3 className="font-bold text-white">Delete App</h3>
            <p>iOS removes the app and its associated data. TikTok specifically identifies uninstalling and reinstalling as a risk for drafts.</p>
          </div>
        </div>
        <p>Compare <a href={sources.apple}>Apple’s explanation of iPhone storage</a> with <a href={sources.drafts}>TikTok’s warnings about drafts</a>. Neither promises that an offloaded draft will be editable again.</p>
      </section>

      <section className="space-y-3">
        <h2>If the phone is almost full</h2>
        <ol>
          <li>Free enough space for a video copy. Start with a file you already have elsewhere, such as an offline download you can replace.</li>
          <li>Open TikTok and <a href="/blog/download-tiktok-drafts">save a draft to Photos</a>. Play the whole clip and check the audio before moving on.</li>
          <li>Transfer the copies to another device. Check them there before you remove anything from this phone.</li>
        </ol>
        <p>If you are considering Delete App instead, <a href={checkerUrl}>compare the risks in the backup checker</a>.</p>
      </section>

      <section className="space-y-3">
        <h2>If TikTok is already offloaded</h2>
        <p>Leave its retained data in place. If iOS offers Reinstall App, use that option on the same phone. Open the original account and check Drafts. If a draft opens, save a copy right away.</p>
        <p>If a draft is missing, check Photos and any copies you transferred earlier. Avoid <a href="/blog/if-i-delete-tiktok-will-i-lose-my-drafts">deleting the app</a> as a recovery attempt.</p>
      </section>
    </DraftGuide>
  );
}
