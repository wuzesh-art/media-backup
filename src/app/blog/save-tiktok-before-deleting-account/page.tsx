import { DraftGuide, guideMetadata, sources, checkerUrl } from "../DraftGuide";

const guide = {
  slug: "save-tiktok-before-deleting-account",
  title: "What to Back Up Before Deleting Your TikTok Account",
  description: "Save drafts, copy your own published videos and request your TikTok data. Check each backup before you confirm account deletion.",
  published: "2026-06-27",
  updated: "2026-12-30",
  faq: [
    {
      question: "Should I delete the app while my data request is pending?",
      answer: "Keep access until you have downloaded and checked the file. Removing the app also puts unfinished edits at risk if you reinstall.",
    },
    {
      question: "How do I know which posts I missed?",
      answer: "Make a list with each post date and a short caption. Check off a post only after you find the corresponding file and play it. Track drafts separately because they do not have public post links.",
    },
  ],
};

export const metadata = guideMetadata(guide);

export default function BlogPost() {
  return (
    <DraftGuide guide={guide} answer={
      <>
        <strong>Back up three things before deleting your account:</strong> unpublished drafts, videos you posted and the account records you need. Wait until you can open the saved files before confirming deletion.
      </>
    }>
      <section className="space-y-3">
        <h2>Start the account data request first</h2>
        <p>Open the menu in Profile, then Settings and privacy, Account and <strong>Download your data</strong>. Choose the information and file format you want, then submit the request.</p>
        <p><a href={sources.data}>TikTok’s data request guide</a> says preparation can take days. The file may contain records such as comments and watch history. Download it when ready, open it and check for the records you need. Do not count on it to contain every video or draft.</p>
      </section>

      <section className="space-y-3">
        <h2>While you wait, save your videos in two groups</h2>
        <h3 className="text-xl text-white font-semibold">Unpublished drafts</h3>
        <p>On the original phone, <a href="/blog/download-tiktok-drafts">export each draft from TikTok</a> and check the result in your gallery. Keep your source clips with the exported videos. A public link tool cannot access your drafts.</p>
        <h3 className="text-xl text-white font-semibold">Your published posts</h3>
        <p>Start with an original file if you have one. Otherwise open your post and check the Share menu for an available save option. Follow <a href={sources.save}>TikTok’s video download instructions</a>.</p>
        <p>For a supported public video you own or have permission to save, paste the post link into the <a href="/">online downloader</a>. For several supported public links, use Batch Add in the <a href="/download">desktop app</a>. Keep private posts private and use the in-app options available to you.</p>
      </section>

      <section className="space-y-3">
        <h2>Final checks before deleting the account</h2>
        <ol>
          <li>Compare your list of drafts and published posts with the saved files. Play each video outside TikTok and check the audio.</li>
          <li>Open the account data file. If anything important is missing, pause deletion and check your request settings.</li>
          <li>Make a second copy of important files. Open that copy on another device before proceeding.</li>
        </ol>
        <p>When you are ready, use <a href={sources.deletion}>TikTok’s account deletion instructions</a>. For a temporary break, compare <a href="/blog/if-i-deactivate-tiktok-will-i-lose-my-drafts">deactivation</a> first. You can also <a href={checkerUrl}>check the risks of deleting or uninstalling</a>.</p>
      </section>
    </DraftGuide>
  );
}
