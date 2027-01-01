"use client";

import { MediaFormat, formatKind } from "@/lib/media";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Video, Music, File, AlertTriangle } from "lucide-react";
import Image from "next/image";

interface VideoData {
  platform: string;
  title: string;
  author: string;
  duration: string;
  thumbnail: string;
  formats: MediaFormat[];
}

const PLATFORM_COLORS: Record<string, string> = {
  youtube: "#FF0000",
  tiktok: "#00F2EA",
  instagram: "#E4405F",
  twitter: "#1DA1F2",
  facebook: "#1877F2",
  vimeo: "#1AB7EA",
  dailymotion: "#00AAFF",
  reddit: "#FF4500",
};

interface FormatSelectorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  videoData: VideoData;
  selectedFormat: string;
  onSelect: (formatId: string) => void;
  onStart: () => void;
}

// 清理标题中的 # 和 @ 符号，保留文字
function cleanTitle(title: string): string {
  return title
    .replace(/#/g, ' ')   // # 替换为空格
    .replace(/@/g, ' ')   // @ 替换为空格
    .replace(/\s+/g, ' ') // 合并多余空格
    .trim();
}

export function FormatSelector({
  open, onOpenChange, videoData, selectedFormat, onSelect, onStart,
}: FormatSelectorProps) {
  const [tab, setTab] = useState<"video" | "audio" | "other">();

  const { platform, title, author, duration, thumbnail, formats } = videoData;
  const color = PLATFORM_COLORS[platform] || "#00F2EA";
  const displayTitle = cleanTitle(title || "") || "Untitled Video";

  const groups: Record<ReturnType<typeof formatKind>, MediaFormat[]> = { video: [], audio: [], other: [] };
  for (const format of formats) {
    groups[formatKind(format)].push(format);
  }
  const defaultTab = groups.video.length || !formats.length ? "video" : groups.audio.length ? "audio" : "other";
  const activeTab = tab ?? defaultTab;
  const visibleFormats = groups[activeTab];
  const Icon = activeTab === "audio" ? Music : activeTab === "video" ? Video : File;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-zinc-900 border-zinc-800 text-white max-w-lg w-full max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-base">
            <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: color }} />
            Select Format
          </DialogTitle>
        </DialogHeader>

        {/* Video Info - 修复溢出问题 */}
        <div className="flex gap-3 mb-4">
          {thumbnail && (
            <div className="relative w-24 h-18 rounded-lg overflow-hidden shrink-0">
              <Image src={thumbnail} alt={displayTitle} fill className="object-cover" />
            </div>
          )}
          <div className="flex-1 min-w-0 overflow-hidden">
            <h3 
              className="font-semibold text-sm line-clamp-2 break-words" 
              title={title}
            >
              {displayTitle}
            </h3>
            <p className="text-xs text-gray-400 truncate mt-1">{author}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs px-2 py-0.5 rounded bg-zinc-800 capitalize">{platform}</span>
              <span className="text-xs text-gray-400">{duration}s</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          {(["video", "audio", "other"] as const).map(kind => {
            if (kind === "other" && !groups.other.length) return null;
            return (
              <button
                key={kind}
                aria-pressed={activeTab === kind}
                onClick={() => {
                  if (activeTab !== kind) onSelect("");
                  setTab(kind);
                }}
                className="px-3 py-2 rounded-lg text-sm font-medium bg-zinc-800 text-gray-300 aria-pressed:bg-white aria-pressed:text-black"
              >
                {kind[0].toUpperCase() + kind.slice(1)}
              </button>
            );
          })}
        </div>
        {activeTab === "other" && (
          <p className="text-sm text-gray-300">Media type unconfirmed. Check the file before opening it.</p>
        )}

        {/* Format List */}
        {visibleFormats.length === 0 ? (
          <div className="flex items-center gap-3 p-4 bg-zinc-800/50 rounded-lg text-gray-400">
            <AlertTriangle className="w-5 h-5 text-yellow-500 shrink-0" />
            <span>{activeTab === "audio" ? "No separate audio formats available." : "No video formats available."}</span>
          </div>
        ) : (
          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {visibleFormats.map((format) => (
              <button
                key={format.formatId}
                aria-pressed={selectedFormat === format.formatId}
                onClick={() => onSelect(format.formatId)}
                className={`w-full flex items-center justify-between p-3 rounded-lg border transition-colors ${
                  selectedFormat === format.formatId
                    ? "border-red-500 bg-red-500/10"
                    : "border-zinc-700 bg-zinc-800/50 hover:border-zinc-600"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded bg-zinc-700 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="text-left min-w-0">
                    <p className="font-medium text-sm truncate">{format.quality || format.formatId}</p>
                    <p className="text-xs text-gray-400 break-all">{[format.fileSizeApprox, format.mimeType || "Unknown type"].filter(Boolean).join(" - ")}
                      {activeTab === "video" && format.hasAudio === false && " - No audio track"}
                      {activeTab === "video" && format.hasAudio === true && " - With audio"}
                    </p>
                  </div>
                </div>
                {selectedFormat === format.formatId && (
                  <div className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center shrink-0 ml-2">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                )}
              </button>
            ))}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 mt-4 text-sm sm:text-base">
          <button
            onClick={() => onOpenChange(false)}
            className="flex-1 py-3 rounded-lg bg-zinc-800 text-white font-medium hover:bg-zinc-700 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onStart}
            disabled={!visibleFormats.some(f => f.formatId === selectedFormat)}
            className="flex-1 py-3 rounded-lg bg-red-600 text-white font-medium hover:bg-red-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Start Backup
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
