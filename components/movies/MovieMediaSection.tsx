"use client";

import Image from "next/image";
import { useState } from "react";
import { Film, Image as ImageIcon, Play, Video, X } from "lucide-react";
import { getTmdbImageUrl } from "@/lib/tmdb-image";
import type { TmdbImageItem, TmdbVideo } from "@/lib/types";
import { HorizontalScrollTrack } from "@/components/ui/HorizontalScrollTrack";

interface MovieMediaSectionProps {
  title: string;
  videos: TmdbVideo[];
  backdrops: TmdbImageItem[];
  posters: TmdbImageItem[];
}

type MediaTab = "videos" | "backdrops" | "posters";

export function MovieMediaSection({
  title,
  videos,
  backdrops,
  posters,
}: MovieMediaSectionProps) {
  const youtubeVideos = videos.filter((v) => v.site === "YouTube").slice(0, 12);
  const topBackdrops = backdrops.slice(0, 14);
  const topPosters = posters.slice(0, 14);

  const defaultTab: MediaTab =
    youtubeVideos.length > 0
      ? "videos"
      : topBackdrops.length > 0
        ? "backdrops"
        : "posters";

  const [activeTab, setActiveTab] = useState<MediaTab>(defaultTab);
  const [activeVideo, setActiveVideo] = useState<TmdbVideo | null>(null);
  const [activeImage, setActiveImage] = useState<{
    url: string;
    label: string;
  } | null>(null);

  if (
    youtubeVideos.length === 0 &&
    topBackdrops.length === 0 &&
    topPosters.length === 0
  ) {
    return null;
  }

  const tabs: Array<{ id: MediaTab; label: string; count: number }> = [
    { id: "videos", label: "Videos", count: youtubeVideos.length },
    { id: "backdrops", label: "Backdrops", count: topBackdrops.length },
    { id: "posters", label: "Posters", count: topPosters.length },
  ].filter((t) => t.count > 0) as Array<{
    id: MediaTab;
    label: string;
    count: number;
  }>;

  const currentTab = tabs.some((t) => t.id === activeTab)
    ? activeTab
    : tabs[0].id;

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Film className="h-5 w-5 text-accent" />
          <h2 className="text-xl font-bold text-foreground">Media</h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const active = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-accent text-white shadow-sm"
                    : "border border-border-subtle bg-surface text-muted hover:text-foreground"
                }`}
              >
                {tab.id === "videos" ? (
                  <Video className="h-3.5 w-3.5" />
                ) : (
                  <ImageIcon className="h-3.5 w-3.5" />
                )}
                {tab.label}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    active ? "bg-white/20 text-white" : "bg-surface-elevated"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {currentTab === "videos" && (
        <HorizontalScrollTrack label="Videos" buttonTopClass="top-[42%]">
          {youtubeVideos.map((video) => (
            <button
              key={video.id}
              type="button"
              onClick={() => setActiveVideo(video)}
              className="group w-72 shrink-0 overflow-hidden rounded-2xl border border-border-subtle bg-surface text-left shadow-sm transition-all hover:border-accent/60 sm:w-80"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                <Image
                  src={`https://i.ytimg.com/vi/${video.key}/hqdefault.jpg`}
                  alt={video.name}
                  fill
                  sizes="320px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/35 transition-colors group-hover:bg-black/20">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white shadow-lg transition-transform group-hover:scale-110">
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </span>
                </div>
              </div>
              <div className="p-3">
                <p className="truncate text-xs font-bold text-foreground group-hover:text-accent">
                  {video.name}
                </p>
                <p className="mt-0.5 text-[11px] text-muted">{video.type}</p>
              </div>
            </button>
          ))}
        </HorizontalScrollTrack>
      )}

      {currentTab === "backdrops" && (
        <HorizontalScrollTrack label="Backdrops" buttonTopClass="top-[48%]">
          {topBackdrops.map((img, idx) => {
            const thumbUrl = getTmdbImageUrl(img.file_path, "w780");
            const fullUrl = getTmdbImageUrl(img.file_path, "original");
            if (!thumbUrl || !fullUrl) return null;
            return (
              <button
                key={`${img.file_path}-${idx}`}
                type="button"
                onClick={() =>
                  setActiveImage({
                    url: fullUrl,
                    label: `${title} backdrop ${idx + 1}`,
                  })
                }
                className="group relative aspect-video w-72 shrink-0 overflow-hidden rounded-2xl border border-border-subtle bg-surface-elevated shadow-sm transition-all hover:border-accent/60 sm:w-84"
              >
                <Image
                  src={thumbUrl}
                  alt={`${title} backdrop ${idx + 1}`}
                  fill
                  sizes="336px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </button>
            );
          })}
        </HorizontalScrollTrack>
      )}

      {currentTab === "posters" && (
        <HorizontalScrollTrack label="Posters" buttonTopClass="top-[48%]">
          {topPosters.map((img, idx) => {
            const thumbUrl = getTmdbImageUrl(img.file_path, "w500");
            const fullUrl = getTmdbImageUrl(img.file_path, "original");
            if (!thumbUrl || !fullUrl) return null;
            return (
              <button
                key={`${img.file_path}-${idx}`}
                type="button"
                onClick={() =>
                  setActiveImage({
                    url: fullUrl,
                    label: `${title} poster ${idx + 1}`,
                  })
                }
                className="group relative aspect-[2/3] w-40 shrink-0 overflow-hidden rounded-2xl border border-border-subtle bg-surface-elevated shadow-sm transition-all hover:border-accent/60 sm:w-44"
              >
                <Image
                  src={thumbUrl}
                  alt={`${title} poster ${idx + 1}`}
                  fill
                  sizes="176px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </button>
            );
          })}
        </HorizontalScrollTrack>
      )}

      {/* Video Player Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.name}
        >
          <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-border-subtle bg-black shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <h3 className="truncate text-sm font-semibold text-white">
                {activeVideo.name}
              </h3>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video"
                className="rounded-lg p-1 text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-video w-full">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.key}?autoplay=1`}
                title={activeVideo.name}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      )}

      {/* Image Lightbox Modal */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.label}
          onClick={() => setActiveImage(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveImage(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 rounded-full bg-black/70 p-2 text-white hover:bg-accent"
            >
              <X className="h-5 w-5" />
            </button>
            <Image
              src={activeImage.url}
              alt={activeImage.label}
              width={1600}
              height={900}
              unoptimized
              className="max-h-[85vh] w-auto object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
