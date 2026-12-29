export type InteractUpVideo = {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  /** Optional: a video file placed in the public/videos folder, for example "/videos/signal.mp4". */
  readonly src?: string;
  /** Optional: a cover image placed in the public/videos folder, for example "/videos/signal.jpg". */
  readonly poster?: string;
};

export const videos = {
  internationalYouthSummit: {
    id: "DgfC5huvNvr",
    title: "International Youth Summit 2026",
    description: "Watch the reel on Instagram.",
  },
  signal: {
    id: "Dc6BUA7yLba",
    title: "SIGNAL: Pan-India Critical Thinking Competition",
    description: "Watch the reel on Instagram.",
  },
  brics: {
    id: "DeIs7eISf-u",
    title: "BRICS 2026 Diplomatic Championship",
    description: "Watch the reel on Instagram.",
  },
  nationalCommittee: {
    id: "DdIc02dSqRz",
    title: "National Committee 2026-27",
    description: "Watch the reel on Instagram.",
  },
  groupDiscussions: {
    id: "DcQcsE6ygVR",
    title: "Group discussions, made easier",
    description: "Watch the reel on Instagram.",
  },
  businessExpos: {
    id: "DfCoh-ZSksI",
    title: "Looking for business expos?",
    description: "Watch the reel on Instagram.",
  },
} as const satisfies Record<string, InteractUpVideo>;

export const homeVideos = [
  videos.internationalYouthSummit,
  videos.signal,
  videos.brics,
] as const;