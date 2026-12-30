import { DraftGuide, guideMetadata, sources, checkerUrl } from "../DraftGuide";

const guide = {
  slug: "if-i-delete-tiktok-will-i-lose-my-drafts",
  title: "Does Deleting TikTok Delete Your Drafts? How to Save Them First",
  description: "Uninstalling TikTok can put drafts at risk. Compare deleting the app, your account or a single draft, and learn what to save before removing anything.",
  published: "2026-09-04",
  updated: "2026-12-30",
  faq: [
    {
      question: "I already uninstalled TikTok. Where should I look?",
      answer: "Check Photos, Gallery, your downloads folder and any separate copies you made. Look for the original clips if you need to rebuild the video. A saved video does not restore its editing timeline.",
    },
    {
      question: "Can I take a break without uninstalling?",
      answer: "You can deactivate the account while leaving the app installed. Save your drafts while you still have access because TikTok does not guarantee they will return.",
    },
  ],
};

export const metadata = guideMetadata(guide);

export default function BlogPost() {
  return (
    <DraftGuide guide={guide} answer={
      <>
        <strong>Yes, your drafts can disappear if you uninstall TikTok and reinstall it.</strong> Open each draft and save a copy to your phone first. Deleting the app, deleting your account and discarding one edit are three different actions.
      </>
    }>
      <section className="space-y-3">
        <h2>Which Delete button are you looking at?</h2>
        <p><strong>On your home screen:</strong> Removing the app puts drafts at risk. <a href={sources.drafts}>TikTok lists reinstalling</a> as one reason drafts can disappear. Signing back in might give you access to your profile without bringing back the edits.</p>
        <p><strong>In account settings:</strong> Deleting an account is a permanent decision. Save posts and request your records first using the <a href="/blog/save-tiktok-before-deleting-account">account backup guide</a>.</p>
        <p><strong>Inside Drafts:</strong> Check which items you selected before confirming. TikTok describes a recovery window for deleted posts. It does not offer that same assurance for a discarded draft.</p>
      </section>

      <section className="space-y-3">
        <h2>Save your work before uninstalling</h2>
        <ol>
          <li>Open the original phone and go to Profile, then Drafts. Pick one video.</li>
          <li>Open More, then Share, and look for the option to save a watermarked copy. See <a href="/blog/download-tiktok-drafts">the draft export steps</a> if the menu differs.</li>
          <li>Play the file in Photos or Gallery. Repeat for each draft, then copy the files to a second location before removing the app.</li>
        </ol>
        <p><a href={checkerUrl}>Check your planned action in the TikTok Draft Backup Checker</a>.</p>
      </section>

      <section className="space-y-3">
        <h2>iPhone: Offload App or Delete App?</h2>
        <p><a href={sources.apple}>Apple’s storage guide</a> says offloading retains documents and data, while deleting removes the app and its associated data. Even with <a href="/blog/if-i-offload-tiktok-will-i-lose-my-drafts">Offload App</a>, a working draft after reinstall is uncertain.</p>
      </section>

      <section id="android-storage" className="space-y-3">
        <h2>Android: Clear cache or Clear storage?</h2>
        <p><a href={sources.android}>Android’s storage guidance</a> distinguishes temporary cache files from app data. Clear cache targets temporary files. Clear storage permanently erases app data, putting drafts that depend on it at risk.</p>
        <p>If you only need temporary files removed, check the label under TikTok in your device settings. Stop if you see Clear data or Clear storage. Android’s general cache behavior cannot tell you whether every TikTok edit will survive.</p>
      </section>
    </DraftGuide>
  );
}
