import { z } from "zod";

export const assetMetadataSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: z.enum(["image", "video", "audio"]),
  url: z.string(),
  size: z.number(),
  width: z.number().optional(),
  height: z.number().optional(),
  duration: z.number().optional(),
});

export const videoClipSchema = z.object({
  asset_id: z.string(),
  duration: z.number().min(0.1),
  animation: z.enum(["none", "zoom-in", "zoom-out", "pan-left", "pan-right", "pan-up", "pan-down", "kenburns"]).default("none"),
  caption: z.string().optional(),
  caption_style: z.object({
    font: z.string().optional(),
    color: z.string().optional(),
    size: z.number().optional(),
    position: z.enum(["top-left", "top-center", "top-right", "center", "bottom-left", "bottom-center", "bottom-right"]).optional(),
  }).optional(),
  transition_in: z.enum(["none", "fade", "crossfade", "slide-left", "slide-right"]).default("none"),
  transition_out: z.enum(["none", "fade", "crossfade", "slide-left", "slide-right"]).default("none"),
  transition_duration: z.number().min(0).max(2).default(0.5),
});

export const textStyleSchema = z.object({
  font: z.string().default("Poppins"),
  color: z.string().default("#ffffff"),
  size: z.number().default(24),
  shadow: z.boolean().default(true),
  position: z.enum(["top-left", "top-center", "top-right", "center", "bottom-left", "bottom-center", "bottom-right"]).default("bottom-center"),
});

export const outputSchema = z.object({
  resolution: z.enum(["720p", "1080p", "1440p", "4k"]).default("1080p"),
  format: z.literal("webm").default("webm"),
  quality: z.enum(["low", "medium", "high"]).default("high"),
});

export const videoProjectSchema = z.object({
  title: z.string().default("Untitled Project"),
  theme: z.enum(["Cinematic", "Minimal", "Vibrant", "Corporate"]).default("Cinematic"),
  fps: z.number().min(24).max(60).default(30),
  aspect_ratio: z.enum(["16:9", "9:16", "1:1", "4:3"]).default("16:9"),
  background_color: z.string().default("#000000"),
  assets: z.record(z.string(), assetMetadataSchema).default({}),
  music_asset_id: z.string().optional(),
  music_volume: z.number().min(0).max(1).default(0.8),
  music_start_at: z.number().min(0).default(0),
  clips: z.array(videoClipSchema),
  text_style: textStyleSchema,
  output: outputSchema,
});

export type AssetMetadata = z.infer<typeof assetMetadataSchema>;
export type VideoClip = z.infer<typeof videoClipSchema>;
export type TextStyle = z.infer<typeof textStyleSchema>;
export type OutputSettings = z.infer<typeof outputSchema>;
export type VideoProject = z.infer<typeof videoProjectSchema>;

export const RESOLUTION_MAP = {
  "720p": { width: 1280, height: 720 },
  "1080p": { width: 1920, height: 1080 },
  "1440p": { width: 2560, height: 1440 },
  "4k": { width: 3840, height: 2160 },
} as const;

export const ASPECT_RATIO_MAP = {
  "16:9": 16 / 9,
  "9:16": 9 / 16,
  "1:1": 1,
  "4:3": 4 / 3,
} as const;
