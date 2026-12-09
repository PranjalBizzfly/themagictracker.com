/**
 * Looping background/product clips. Each slot stays on its static fallback
 * until `sources` is filled in, so nothing ships without a real, licensed file.
 *
 * To add a clip: put the files in /public/videos/, list WebM first then MP4,
 * add a poster frame, and record where the footage came from in `credit`.
 * Keep clips 6-12 s, seamless, ≤ 1.5 MB, 720p, no audio track.
 */
export interface VideoSlot {
  /** What the clip should show (for whoever sources it). */
  brief: string;
  sources: { src: string; type: "video/webm" | "video/mp4" }[];
  poster?: string;
  /** Licence / source note, e.g. "Own footage" or "Pexels licence, <url>". */
  credit?: string;
}

export const VIDEO_SLOTS = {
  qrScanning: {
    brief: "Close-up of a phone camera scanning a QR asset label on equipment; label read, tick appears.",
    sources: [],
  },
  warehouse: {
    brief: "Slow dolly along warehouse racking with tagged items; calm, no faces needed.",
    sources: [],
  },
  equipmentMonitoring: {
    brief: "Technician checking a machine or generator, tablet in hand.",
    sources: [],
  },
  facilities: {
    brief: "Office or facility walkthrough: desks, monitors, printers with asset tags.",
    sources: [],
  },
  dashboard: {
    brief: "Screen capture of the real Magic Tracker dashboard (own footage), slow scroll.",
    sources: [],
  },
  maintenance: {
    brief: "Inspection checklist being completed on a phone next to equipment.",
    sources: [],
  },
} satisfies Record<string, VideoSlot>;

export type VideoSlotId = keyof typeof VIDEO_SLOTS;

/**
 * The click-to-play product demo in "How it works". Unlike the loops above it
 * has sound-independent captions, native controls and no autoplay or looping.
 *
 * The player is not rendered at all until every file below exists in
 * /public/videos/ AND `transcript` is filled in.
 * See docs/product-demo-video.md.
 */
export interface ProductDemo {
  title: string;
  /** File names inside /public/videos/. */
  files: { webm: string; mp4: string; poster: string; captions: string };
  width: number;
  height: number;
  /** One entry per step, describing what is actually on screen. */
  transcript: string[];
}

export const productDemo: ProductDemo = {
  title: "From Spreadsheet To First Scan",
  files: {
    webm: "product-demo.webm",
    mp4: "product-demo.mp4",
    poster: "product-demo-poster.webp",
    captions: "product-demo.en.vtt",
  },
  width: 1920,
  height: 1080,
  transcript: [],
};
