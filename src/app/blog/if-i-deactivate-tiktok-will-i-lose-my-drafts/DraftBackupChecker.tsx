"use client";

import { useState } from "react";

const actions = [
  {
    name: "Deactivate account",
    risk: "Draft access uncertain",
    reason: "TikTok lets you reactivate your account. It does not promise that every draft will reopen.",
    advice: "Save videos while you can still open Drafts. Keep TikTok installed on this phone during your break.",
    check: "I can sign back in to the same account on this phone.",
    guide: "/blog/download-tiktok-drafts",
    link: "Save a draft without posting",
  },
  {
    name: "Uninstall TikTok",
    risk: "Risk of draft loss",
    reason: "TikTok lists uninstalling and reinstalling the app as a reason drafts can disappear.",
    advice: "Export each video before removing the app. Keep the source clips if you plan to edit again.",
    check: "I have the original clips I need for future edits.",
    guide: "/blog/if-i-delete-tiktok-will-i-lose-my-drafts",
    link: "Compare uninstalling and deleting",
  },
  {
    name: "Switch to a new phone",
    risk: "Risk during transfer",
    reason: "TikTok warns that moving your account to another device can remove drafts.",
    advice: "Export on the old phone first. Transfer the video files and play them on the new phone before wiping the old one.",
    check: "I played the transferred files on my new phone.",
    guide: "/blog/download-tiktok-drafts",
    link: "Check exported files",
  },
  {
    name: "Offload TikTok on iPhone",
    risk: "Draft recovery uncertain",
    reason: "Apple keeps documents and data when offloading. TikTok does not promise that the editor will reopen those drafts.",
    advice: "Save copies in Photos while the app still opens. Check how much space the app itself uses before offloading.",
    check: "I checked that I selected Offload App rather than Delete App.",
    guide: "/blog/if-i-offload-tiktok-will-i-lose-my-drafts",
    link: "Compare iPhone storage options",
  },
  {
    name: "Delete account",
    risk: "Risk of losing account access",
    reason: "Deletion is a permanent choice. An account data request does not guarantee copies of your draft videos.",
    advice: "Save drafts and published posts separately. Wait for your requested data file and inspect it before confirming deletion.",
    check: "I checked my saved posts and any account data I requested.",
    guide: "/blog/save-tiktok-before-deleting-account",
    link: "Prepare for account deletion",
  },
  {
    name: "Clear app storage on Android",
    risk: "App data will be erased",
    reason: "Android says Clear storage removes all app data. Any drafts that depend on those files are at risk.",
    advice: "Save your videos and copy them to another device before clearing storage. Check the exact label in Settings.",
    check: "I opened a second copy outside the app on another device.",
    guide: "/blog/if-i-delete-tiktok-will-i-lose-my-drafts#android-storage",
    link: "Compare Android storage controls",
  },
  {
    name: "Clear app cache",
    risk: "Lower risk than clearing storage",
    reason: "Android targets temporary files when clearing cache. That distinction does not guarantee how TikTok handles every draft.",
    advice: "Save important drafts first. On Android, stop if the only option you see is Clear storage or Clear data.",
    check: "I identified the cache control and left app storage alone.",
    guide: "/blog/if-i-delete-tiktok-will-i-lose-my-drafts#android-storage",
    link: "Identify the cache option",
  },
];

type BackupAction = (typeof actions)[number];

function Advice({ action }: { action: BackupAction }) {
  return (
    <div className="space-y-2">
      <h3 className="font-semibold text-lg text-white">{action.name}</h3>
      <p><strong className="text-red-300">{action.risk}.</strong> {action.reason}</p>
      <p>{action.advice}</p>
    </div>
  );
}

export default function DraftBackupChecker() {
  const [action, setAction] = useState(actions[0]);
  const [checked, setChecked] = useState<string[]>([]);
  const tasks = [
    "I saved a video copy of each draft I want to keep.",
    "I played each copy outside TikTok and checked the sound.",
    action.check,
  ];

  return (
    <section id="draft-backup-checker" aria-labelledby="checker-title"
      className="scroll-mt-4 rounded-2xl border border-gray-700 bg-gray-900/60 p-4 sm:p-6 space-y-4">
      <h2 id="checker-title">TikTok Draft Backup Checker</h2>
      <p className="text-sm">This checklist runs in your browser. It cannot inspect drafts. No login, link or upload is needed. Your choices are not saved.</p>
      <noscript>
        <style>{".draft-controls { display: none }"}</style>
        <div className="space-y-6">
          {actions.map(item => <Advice key={item.name} action={item} />)}
        </div>
      </noscript>
      <div className="draft-controls space-y-5">
        <label className="block font-semibold text-white">
          What are you planning to do?
          <select className="mt-2 block w-full min-h-12 rounded-lg border border-gray-600 bg-black px-2 text-base font-normal focus-visible:outline-red-400"
            autoComplete="off" value={action.name} onChange={event => {
              const next = actions.find(item => item.name === event.target.value);
              if (next) {
                setAction(next);
                setChecked([]);
              }
            }}>
            {actions.map(item => <option key={item.name}>{item.name}</option>)}
          </select>
        </label>
        <div role="status" aria-atomic="true"><Advice action={action} /></div>
        <fieldset className="min-w-0 border-y border-gray-700 py-3">
          <legend className="font-semibold text-white pr-2">Before you continue</legend>
          {tasks.map(task => (
            <label key={task} className="flex gap-3 items-start py-2 cursor-pointer">
              <input className="mt-1 h-5 w-5 shrink-0 accent-red-600 focus-visible:outline-red-400"
                type="checkbox" autoComplete="off" checked={checked.includes(task)}
                onChange={event => setChecked(event.target.checked
                  ? [...checked, task]
                  : checked.filter(item => item !== task))} />
              {task}
            </label>
          ))}
        </fieldset>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span aria-live="polite">{checked.length} of 3 checked</span>
          <button type="button" onClick={() => setChecked([])}
            className="px-4 py-2 rounded-lg border border-gray-500 text-white hover:bg-gray-800 focus-visible:outline-red-400">
            Reset checklist
          </button>
        </div>
        <a href={action.guide} className="block">{action.link}</a>
      </div>
      <p className="text-sm text-gray-400">
        For supported public posts you own or have permission to save, use the <a href="/">online tool</a> or <a href="/download">get the app</a>. Neither can open an unpublished draft.
      </p>
    </section>
  );
}
