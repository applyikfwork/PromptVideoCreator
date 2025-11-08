import { z } from "zod";

export const videoClipSchema = z.object({
  asset: z.string(),
  duration: z.number().min(0.1),
  animation: z.enum(["none", "zoom-in", "zoom-out", "pan-left", "pan-right", "pan-up", "pan-down", "kenburns"]),
  caption: z.string().optional(),
  transition_in: z.enum(["none", "fade", "crossfade", "slide-left", "slide-right"]).optional(),
  transition_out: z.enum(["none", "fade", "crossfade", "slide-left", "slide-right"]).optional(),
});

export const textStyleSchema = z.object({
  font: z.string().default("Poppins"),
  color: z.string().default("#ffffff"),
  shadow: z.boolean().default(true),
  position: z.enum(["top-left", "top-center", "top-right", "center", "bottom-left", "bottom-center", "bottom-right"]).default("bottom-center"),
});

export const outputSchema = z.object({
  resolution: z.enum(["720p", "1080p", "1440p", "4k"]).default("1080p"),
  format: z.enum(["webm", "mp4"]).default("webm"),
  quality: z.enum(["low", "medium", "high"]).default("high"),
});

export const videoProjectSchema = z.object({
  title: z.string().default("Untitled Project"),
  theme: z.enum(["Cinematic", "Minimal", "Vibrant", "Corporate"]).default("Cinematic"),
  fps: z.number().min(24).max(60).default(30),
  aspect_ratio: z.enum(["16:9", "9:16", "1:1", "4:3"]).default("16:9"),
  background_color: z.string().default("#000000"),
  music: z.string().optional(),
  music_volume: z.number().min(0).max(1).default(0.8),
  clips: z.array(videoClipSchema),
  text_style: textStyleSchema,
  output: outputSchema,
});

export type VideoClip = z.infer<typeof videoClipSchema>;
export type TextStyle = z.infer<typeof textStyleSchema>;
export type OutputSettings = z.infer<typeof outputSchema>;
export type VideoProject = z.infer<typeof videoProjectSchema>;
