import { DownloadGuide, downloadMetadata } from "../DownloadGuide";

const guide = {
  title: "How to Download All My TikTok Videos: A Creator Backup Checklist",
  description: "Back up your TikTok posts, drafts and source files separately. Copy a sample backup log, track missing videos and test a second copy before switching phones.",
  url: "https://short.videodownloaderai.com/blog/download-all-tiktok-videos",
  published: "2026-07-22",
  updated: "2027-01-01",
  faq: [
    {
      question: "Can I download my entire TikTok account by username?",
      answer: "The website checks one public post URL at a time. Batch Add on desktop accepts links you supply. You still need to identify missing posts, private work and drafts yourself.",
    },
    {
      question: "What if a post has no usable link?",
      answer: "Keep it on your list. Check your camera roll, editing project and previous exports. If TikTok offers a save option for your own post, try it there. Leave the entry unresolved until you can play a copy.",
    },
    {
      question: "Can I restore a draft from a saved video?",
      answer: "A playable export preserves the picture and any recorded sound. To change the text, layers or cuts independently, keep the draft on its original device and retain your project files.",
    },
    {
      question: "How do I know when my backup is complete?",
      answer: "Compare your list with the files on a second device or drive. Open each copy there, then count verified posts, unresolved items and deliberate exclusions separately. Two versions of a post still count as one post.",
    },
  ],
};

export const metadata = downloadMetadata(guide);

export default function BlogPost() {
  return (
    <DownloadGuide guide={guide}>
      <p className="text-lg text-white">
        To download all your TikTok videos, list your posts and match each one to a playable file.
        Start with clips missing from your camera roll. If you’re replacing a phone, check the
        drafts on that phone before you start working through published links.
      </p>

      <section className="space-y-3">
        <h2>What belongs in a TikTok account backup?</h2>
        <dl className="space-y-4 [&_dt]:font-semibold [&_dt]:text-white">
          <div>
            <dt>Published videos</dt>
            <dd>Record the post date, name and link. For your own work, look for a master export first.
              Keep a posted copy too if you need to see the captions and framing as published.</dd>
          </div>
          <div>
            <dt>Unpublished drafts</dt>
            <dd>Open Drafts on the original phone. Save a copy to the gallery if the editor offers that option,
              then play it outside TikTok. A draft has no public post URL. Use the{" "}
              <a href="/blog/download-tiktok-drafts">draft saving instructions</a> if the controls differ.</dd>
          </div>
          <div>
            <dt>Account data</dt>
            <dd>Use the records to look for gaps in your list. An entry that names a post or points to it
              still needs a corresponding file you can open offline.</dd>
          </div>
          <div>
            <dt>Source footage and projects</dt>
            <dd>Copy your camera originals, project, voice recordings and artwork together.
              Open the copied project to check that it can still find the source clips.</dd>
          </div>
        </dl>
        <p className="rounded-xl border border-gray-700 p-4">
          Before moving to a new phone, run the{" "}
          <a href="/blog/if-i-deactivate-tiktok-will-i-lose-my-drafts#draft-backup-checker">draft backup checker</a>.
          Leave drafts in place until you have checked the copies.
        </p>
      </section>

      <section className="space-y-3">
        <h2>Does “Download your data” include the video files?</h2>
        <p>
          From Profile, open the menu, then Settings and privacy → Account → Download your data.
          Choose the categories you need. When your file is ready, open it and check what you received.
          See <a href="https://support.tiktok.com/en/account-and-privacy/personalized-ads-and-data/requesting-your-data">TikTok’s data request instructions</a>.
        </p>
        <p>
          A link and a playable video count differently. For example,{" "}
          <a href="https://developers.tiktok.com/doc/data-portability-data-types/">TikTok’s data portability reference</a>{" "}
          lists a download link in a post record. That reference covers the developer service.
          It does not tell you which files will arrive in your personal export.
          Try opening a saved video offline before counting it as backed up.
        </p>
      </section>

      <section className="space-y-3">
        <h2>Before you start: a five-point checklist</h2>
        <ol className="list-decimal space-y-2 pl-5">
          <li>Collect your local masters. Play a sample before deciding which posts need replacement copies.</li>
          <li>Review your profile by month. For each accessible post you own or have permission to save,
            use Share → Copy Link when available. Respect the creator’s download settings.</li>
          <li>Check each draft on the phone where you created it. Copy permitted exports to another device.</li>
          <li>Choose a folder with enough room. Enter one row per post in a private note or spreadsheet.</li>
          <li>Decide how you will verify the files. For a tutorial, check that the text is legible and the
            spoken instructions stay in sync through the last step.</li>
        </ol>
      </section>

      <section className="space-y-3">
        <h2>Copy this backup log into your spreadsheet</h2>
        <p>
          Select the tab-separated text below and paste it into cell A1. Replace the example entry
          with your own details. Keep the list on your device. There is no form to submit here.
        </p>
        <pre className="whitespace-pre-wrap break-all rounded-lg border border-gray-700 bg-gray-900 p-4 text-sm leading-6 text-gray-200"><code>{`Video link	Post title	Published date	Local file path	Verified
[Paste post URL]	Studio tour	2026-07-22	TikTok_Backup/2026-07/22_studio-tour.mp4	No
No link	Studio outtakes	Unpublished	TikTok_Backup/Drafts/outtakes.mov	Yes`}</code></pre>
        <p>
          Keep the actual extension. You can add an owner, permission date and next action if you manage
          client posts. For example, “No: waiting for master” tells the next editor where to resume.
        </p>
      </section>

      <section className="space-y-3">
        <h2>Save the missing copies in manageable groups</h2>
        <p>
          <strong>One missing post:</strong> paste its authorized public URL into the{" "}
          <a href="/">online downloader</a>. Press Download Video, open Video and choose a listed option.
          Select Start Backup. Check your downloads or press Download if Ready! appears.
        </p>
        <p>
          <strong>Several permitted links:</strong> take the unchecked URLs for one project and follow the{" "}
          <a href="/blog/download-tiktok-videos-desktop">desktop Batch Add walkthrough</a>.
          You can <a href="/download">choose a Windows or Mac installer</a> for recurring work.
          Keep posts with no usable link on a separate list.
        </p>
        <p>
          Pause at the end of each month in your list. If you have 12 rows and 10 verified posts,
          find the two missing rows before starting the next month. Check for duplicates by hand.
        </p>
      </section>

      <section className="space-y-3">
        <h2>Verify the archive away from your phone</h2>
        <p>
          Group copies by year or campaign, then by date and subject. Compare the beginning,
          middle and last scene with the post. Check speech, captions and any visible marks.
          Copy the folder to a second drive and play the files from there before marking them verified.
        </p>
        <p>
          For your own edits, <a href="/blog/remove-tiktok-watermark">compare copies for watermarks</a>.
          If you plan to close the account, finish the{" "}
          <a href="/blog/save-tiktok-before-deleting-account">account deletion checklist</a> first.
          See the <a href="/faq">download FAQ</a> for help finding a saved copy.
        </p>
      </section>
    </DownloadGuide>
  );
}
