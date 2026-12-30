import { DraftGuide, guideMetadata, sources } from "../DraftGuide";
import DraftBackupChecker from "./DraftBackupChecker";

const guide = {
  slug: "if-i-deactivate-tiktok-will-i-lose-my-drafts",
  title: "If I Deactivate TikTok, Will I Lose My Drafts? Backup Checklist",
  description: "TikTok lets you reactivate your account, but does that protect drafts? Check your next step and save a playable copy before taking a break.",
  published: "2026-08-23",
  updated: "2026-12-30",
  faq: [
    {
      question: "Can I keep editing drafts during deactivation?",
      answer: "TikTok says you lose access to the account while it is deactivated. Finish or export time-sensitive work before the break.",
    },
    {
      question: "What if I already deactivated and forgot to save my drafts?",
      answer: "If you want to return, sign in on the original phone with the same account and choose Reactivate. Check Drafts before changing devices or reinstalling. Reactivation does not guarantee recovery.",
    },
  ],
};

export const metadata = guideMetadata(guide);

export default function BlogPost() {
  return (
    <DraftGuide guide={guide} answer={
      <>
        <strong>Save your drafts before you deactivate.</strong> You can reactivate your TikTok account, but TikTok does not say whether your unfinished edits will still open when you return.
      </>
    }>
      <DraftBackupChecker />

      <section className="space-y-3">
        <h2>What happens when you take a break?</h2>
        <p>
          TikTok says you lose access to a deactivated account until you reactivate it. Your profile and content are hidden during the break. You can sign in with the same credentials and choose to reactivate.
          See <a href={sources.deactivate}>TikTok’s deactivation instructions</a>.
        </p>
        <p>
          The distinction matters if you plan to remove the app to avoid notifications.{" "}
          <a href={sources.drafts}>TikTok’s draft guidance</a> warns that reinstalling the app or moving the account to a different device can remove drafts. Deactivation alone is not listed there. TikTok makes no specific promise about draft retention after a break.
        </p>
      </section>

      <section className="space-y-3">
        <h2>Before you tap Deactivate account</h2>
        <ol>
          <li>On the phone where you edited the videos, open Profile and count the drafts you want to keep.</li>
          <li><a href="/blog/download-tiktok-drafts">Save each draft to your gallery</a>. Keep original clips separately if you want to change the edit later.</li>
          <li>Play the saved files outside TikTok. Compare your count with the files that actually open, then copy important videos to another device.</li>
          <li>Check that you can use your usual sign-in method. If you need published posts during the break, save those too.</li>
        </ol>
        <p>
          In Profile, open the menu and go to Settings and privacy, then Account. At the choice between deactivation and deletion, choose <strong>Deactivate account</strong> for a temporary break.
        </p>
      </section>

      <section className="space-y-3">
        <h2>What if you plan to remove more than your profile?</h2>
        <p>
          If you also want to free space, compare <a href="/blog/if-i-offload-tiktok-will-i-lose-my-drafts">iPhone offloading</a> with <a href="/blog/if-i-delete-tiktok-will-i-lose-my-drafts">uninstalling TikTok</a>.
          If you intend to leave permanently, follow the <a href="/blog/save-tiktok-before-deleting-account">account deletion checklist</a> while you still have access.
        </p>
      </section>
    </DraftGuide>
  );
}
