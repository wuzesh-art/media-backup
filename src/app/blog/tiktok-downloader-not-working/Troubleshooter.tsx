"use client";

import { useRef, useState } from "react";

const saveGuide = "/blog/why-cant-i-download-my-tiktok-video";
const draftChecker = "/blog/if-i-deactivate-tiktok-will-i-lose-my-drafts#draft-backup-checker";
const tiktokHelp = "https://support.tiktok.com/en/using-tiktok/exploring-videos/video-downloads";
const formats = "/blog/tiktok-download-only-576p";
const desktopGuide = "/blog/download-tiktok-videos-desktop";
const androidGuide = "/blog/download-tiktok-videos-android";

type Issue = {
  label: string;
  reason: string;
  steps: string[];
  limit: string;
  help: [string, string];
  entry: [string, string];
};

const web: [string, string] = ["/", "Open the online downloader"];
const desktop: [string, string] = ["/download#Windows", "Windows installer"];
const android: [string, string] = ["/download#Android", "Android app"];

const scenarios: { name: string; issues: Issue[] }[] = [
  {
    name: "TikTok app",
    issues: [
      {
        label: "Save video is missing",
        reason: "The creator may have disabled downloads. A shared link can still open when saving is off.",
        steps: [
          "Open the original post and check Share for Download or Save video.",
          "For your own post, confirm the account that published it. For someone else’s post, ask the creator for a copy if saving is unavailable.",
        ],
        limit: "Sharing a link and granting download permission are separate choices.",
        help: [saveGuide, "Understand download settings"],
        entry: [tiktokHelp, "TikTok saving instructions"],
      },
      {
        label: "TikTok starts saving but fails",
        reason: "A connection drop or limited device storage can interrupt a save after it starts.",
        steps: [
          "Look in the download folder and the TikTok album first. On iPhone, check TikTok’s Photos access.",
          "Check free space, wait for a stable connection and try once more. If it fails again, report the message in TikTok.",
        ],
        limit: "Changing who can download your posts won’t free space on your phone.",
        help: [saveGuide, "Check a failed save"],
        entry: [tiktokHelp, "TikTok download support"],
      },
      {
        label: "I want to save an unpublished draft",
        reason: "A draft lives on the device where you edited it. It has no public post link.",
        steps: [
          "Keep TikTok installed on the original device. Open the draft and look for a save option before posting.",
          "If available, save a copy and play it outside TikTok before changing devices. Keep your original clips too.",
        ],
        limit: "A saved video cannot restore editable layers. A link downloader cannot retrieve a local draft.",
        help: ["/blog/download-tiktok-drafts", "Read the draft guide"],
        entry: [draftChecker, "Open the Draft Backup Checker"],
      },
    ],
  },
  {
    name: "Online downloader",
    issues: [
      {
        label: "The site rejects my link",
        reason: "An empty field or a partial address can fail the initial link check before analysis starts.",
        steps: [
          "Open the public video you have permission to save. Copy its link from Share.",
          "Clear the input, paste just the address without a caption and press Download Video. Check for Analyzing...",
        ],
        limit: "Passing the text check does not confirm that the post is supported or accessible.",
        help: ["/how-to-download-tiktok-videos", "Check the link steps"],
        entry: web,
      },
      {
        label: "Analysis fails or no formats appear",
        reason: "The service may be unable to read the post or list usable files even when TikTok plays the video.",
        steps: [
          "Check that the link opens the intended public post. Stop if it requires special access.",
          "Try a fresh link once. If Select Format opens, check the available Video options. Record the error if the list stays empty.",
        ],
        limit: "The tool cannot create a missing quality or confirm deletion from an analysis error.",
        help: [formats, "Understand limited quality options"],
        entry: web,
      },
      {
        label: "The download fails or I can’t find the file",
        reason: "The transfer may have stopped, or the browser may be waiting for a save action.",
        steps: [
          "After Start Backup, check the browser’s download list. If Ready! appears, press Download. On iOS, use Share and Save to Files if a new tab opens.",
          "Check the destination and free space. If the transfer failed, refresh the link and choose an available format once more.",
        ],
        limit: "Ready! means a link is available. The browser still controls where the file goes.",
        help: ["/blog/save-tiktok-to-iphone-camera-roll", "Find a browser download on iPhone"],
        entry: web,
      },
    ],
  },
  {
    name: "Windows or macOS",
    issues: [
      {
        label: "The desktop app can’t read the link",
        reason: "A copied profile address or a post that needs a sign-in can leave the app without a video to analyze.",
        steps: [
          "Open the post in a browser and verify it is the public video you own or have permission to save.",
          "Copy just that post link and try it by itself before using Batch Add.",
        ],
        limit: "A desktop app cannot turn a private post into a public one.",
        help: [desktopGuide, "Desktop link workflow"],
        entry: desktop,
      },
      {
        label: "A desktop download task failed",
        reason: "A connection interruption, unavailable quality or unwritable destination can stop a task.",
        steps: [
          "Check that the destination drive is connected, has free space and accepts a small test file.",
          "Try one authorized post at a listed quality. Note whether other tasks finish before starting another batch.",
        ],
        limit: "Retrying a batch cannot restore an unavailable source.",
        help: [desktopGuide, "Review the desktop workflow"],
        entry: desktop,
      },
      {
        label: "A completed file is missing on my computer",
        reason: "The desktop destination can differ from the browser’s download folder. A file may also have moved.",
        steps: [
          "Look up the title in Completed and open the folder for that item.",
          "Search by filename and date in File Explorer on Windows or Finder on macOS. Reconnect the original drive if needed.",
        ],
        limit: "A completed record cannot recover a file you deleted.",
        help: [desktopGuide, "Organize desktop backups"],
        entry: desktop,
      },
    ],
  },
  {
    name: "Android app",
    issues: [
      {
        label: "The Android app can’t read the link",
        reason: "The clipboard may contain a caption, an incomplete link or a link to a different post.",
        steps: [
          "Open the intended video in TikTok. Confirm it is public and you have permission to download it.",
          "Copy the post link again and paste only the URL into the app. Check whether quality options appear.",
        ],
        limit: "The Android app cannot read a local TikTok draft from a pasted link.",
        help: [androidGuide, "Android link guide"],
        entry: android,
      },
      {
        label: "An Android download task failed",
        reason: "A network change or low phone storage may interrupt a queued transfer.",
        steps: [
          "Check the failed item in the queue and compare it with other tasks. Check available storage on the phone.",
          "Once the connection is stable, retry that one failed task and note any repeated message.",
        ],
        limit: "A retry cannot grant access to restricted content.",
        help: [androidGuide, "Android download guide"],
        entry: android,
      },
      {
        label: "A finished video is missing on Android",
        reason: "A saved file may appear in the file manager before the gallery lists it.",
        steps: [
          "Check Library or History for the item and its filename. Confirm the task finished.",
          "Use your phone’s file manager to search recent videos by name or date. Check the destination if the app shows one.",
        ],
        limit: "A history entry alone cannot confirm a file is still on the phone.",
        help: [androidGuide, "Locate Android downloads"],
        entry: android,
      },
    ],
  },
];

function Advice({ issue }: { issue: Issue }) {
  return (
    <div className="space-y-3 border-t border-gray-700 pt-4">
      <h3>{issue.label}</h3>
      <p>{issue.reason}</p>
      <ol className="list-decimal pl-5 space-y-2 marker:text-red-400">
        {issue.steps.map(step => <li key={step}>{step}</li>)}
      </ol>
      <p className="text-sm text-gray-400">{issue.limit}</p>
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        <a href={issue.help[0]}>{issue.help[1]}</a>
        <a href={issue.entry[0]}>{issue.entry[1]}</a>
        {issue.entry === desktop && <a href="/download#macOS">macOS installer</a>}
      </div>
    </div>
  );
}

export default function Troubleshooter() {
  const platformInput = useRef<HTMLSelectElement>(null);
  const problemInput = useRef<HTMLSelectElement>(null);
  const [platform, setPlatform] = useState("");
  const [problem, setProblem] = useState("");
  const scenario = scenarios.find(item => item.name === platform);
  const issue = scenario?.issues.find(item => item.label === problem);
  const control = "block w-full min-h-12 mt-2 rounded-lg border border-gray-600 bg-black text-white px-2 focus-visible:outline-red-400";

  return (
    <section id="troubleshooter" aria-labelledby="tool-heading" className="scroll-mt-6 rounded-2xl border border-gray-700 bg-gray-900/60 p-4 sm:p-6 space-y-4">
      <h2 id="tool-heading">TikTok Download Troubleshooter</h2>
      <p>Choose what you saw. The suggestions come from your choices and stay in this tab. This guide never opens a video or checks your device.</p>
      <noscript>
        <style>{`#troubleshooter .controls { display: none }`}</style>
        {scenarios.map(item => (
          <section key={item.name} className="space-y-5">
            <h2>{item.name}</h2>
            {item.issues.map(option => <Advice key={option.label} issue={option} />)}
          </section>
        ))}
      </noscript>
      <div className="controls min-w-0 space-y-4">
        <label className="block font-semibold">
          Where are you trying to save the video?
          <select ref={platformInput} className={control} autoComplete="off" value={platform} onChange={event => {
            setPlatform(event.target.value);
            setProblem("");
          }}>
            <option value="">Choose a tool</option>
            {scenarios.map(item => <option key={item.name}>{item.name}</option>)}
          </select>
        </label>
        <label className="block font-semibold">
          What happened?
          <select ref={problemInput} className={control} autoComplete="off" disabled={!scenario} value={problem} onChange={event => setProblem(event.target.value)}>
            <option value="">Choose a problem</option>
            {scenario?.issues.map(item => <option key={item.label}>{item.label}</option>)}
          </select>
        </label>
        <div role="status" aria-atomic="true">{issue && <Advice issue={issue} />}</div>
        <div className="flex flex-wrap justify-between gap-2">
          <button type="button" disabled={!issue} onClick={() => {
            setProblem("");
            problemInput.current?.focus();
          }}
            className="min-h-11 px-3 border border-gray-600 rounded-lg disabled:opacity-50">Back</button>
          <button type="button" disabled={!scenario} onClick={() => {
            setPlatform("");
            setProblem("");
            platformInput.current?.focus();
          }} className="min-h-11 px-3 underline disabled:opacity-50">Reset</button>
        </div>
      </div>
    </section>
  );
}
