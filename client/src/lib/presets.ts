export interface Preset {
  id: string;
  name: string;
  description: string;
  template: string;
}

export const videoPresets: Preset[] = [
  {
    id: "slideshow",
    name: "Photo Slideshow",
    description: "Simple slideshow with fade transitions",
    template: `{
  "title": "Photo Slideshow",
  "theme": "Minimal",
  "fps": 30,
  "aspect_ratio": "16:9",
  "background_color": "#ffffff",
  "clips": [
    {
      "asset_id": "REPLACE_WITH_ASSET_ID",
      "duration": 3,
      "animation": "zoom-in",
      "caption": "First Photo",
      "transition_out": "fade",
      "transition_duration": 0.5
    },
    {
      "asset_id": "REPLACE_WITH_ASSET_ID",
      "duration": 3,
      "animation": "zoom-out",
      "caption": "Second Photo",
      "transition_out": "fade",
      "transition_duration": 0.5
    },
    {
      "asset_id": "REPLACE_WITH_ASSET_ID",
      "duration": 3,
      "animation": "zoom-in",
      "caption": "Third Photo",
      "transition_out": "fade",
      "transition_duration": 0.5
    }
  ],
  "text_style": {
    "font": "Poppins",
    "color": "#000000",
    "size": 36,
    "shadow": true,
    "position": "bottom-center"
  },
  "output": {
    "resolution": "1080p",
    "quality": "high"
  }
}`
  },
  {
    id: "kenburns",
    name: "Ken Burns Effect",
    description: "Dynamic pan and zoom effects",
    template: `{
  "title": "Ken Burns Video",
  "theme": "Cinematic",
  "fps": 30,
  "aspect_ratio": "16:9",
  "background_color": "#000000",
  "clips": [
    {
      "asset_id": "REPLACE_WITH_ASSET_ID",
      "duration": 5,
      "animation": "kenburns",
      "caption": "Cinematic Moment",
      "transition_out": "crossfade",
      "transition_duration": 1
    },
    {
      "asset_id": "REPLACE_WITH_ASSET_ID",
      "duration": 5,
      "animation": "kenburns",
      "caption": "Another Scene",
      "transition_out": "crossfade",
      "transition_duration": 1
    }
  ],
  "text_style": {
    "font": "Poppins",
    "color": "#ffffff",
    "size": 42,
    "shadow": true,
    "position": "center"
  },
  "output": {
    "resolution": "1080p",
    "quality": "high"
  }
}`
  },
  {
    id: "social-vertical",
    name: "Social Media (Vertical)",
    description: "Perfect for Instagram Stories, TikTok, Reels",
    template: `{
  "title": "Social Media Story",
  "theme": "Vibrant",
  "fps": 30,
  "aspect_ratio": "9:16",
  "background_color": "#000000",
  "clips": [
    {
      "asset_id": "REPLACE_WITH_ASSET_ID",
      "duration": 3,
      "animation": "zoom-in",
      "caption": "Swipe Up!",
      "transition_out": "slide-left",
      "transition_duration": 0.3
    },
    {
      "asset_id": "REPLACE_WITH_ASSET_ID",
      "duration": 3,
      "animation": "zoom-out",
      "caption": "Amazing Content",
      "transition_out": "slide-left",
      "transition_duration": 0.3
    }
  ],
  "text_style": {
    "font": "Poppins",
    "color": "#ffffff",
    "size": 48,
    "shadow": true,
    "position": "top-center"
  },
  "output": {
    "resolution": "1080p",
    "quality": "high"
  }
}`
  },
  {
    id: "professional",
    name: "Professional Presentation",
    description: "Corporate style with smooth transitions",
    template: `{
  "title": "Professional Video",
  "theme": "Corporate",
  "fps": 30,
  "aspect_ratio": "16:9",
  "background_color": "#1a1a2e",
  "clips": [
    {
      "asset_id": "REPLACE_WITH_ASSET_ID",
      "duration": 4,
      "animation": "pan-right",
      "caption": "Introduction",
      "transition_out": "crossfade",
      "transition_duration": 0.8
    },
    {
      "asset_id": "REPLACE_WITH_ASSET_ID",
      "duration": 4,
      "animation": "pan-left",
      "caption": "Main Content",
      "transition_out": "crossfade",
      "transition_duration": 0.8
    },
    {
      "asset_id": "REPLACE_WITH_ASSET_ID",
      "duration": 4,
      "animation": "zoom-in",
      "caption": "Conclusion",
      "transition_out": "fade",
      "transition_duration": 1
    }
  ],
  "text_style": {
    "font": "Poppins",
    "color": "#ffffff",
    "size": 38,
    "shadow": true,
    "position": "bottom-left"
  },
  "output": {
    "resolution": "1080p",
    "quality": "high"
  }
}`
  },
  {
    id: "blank",
    name: "Blank Canvas",
    description: "Start from scratch with minimal configuration",
    template: `{
  "title": "My Video",
  "theme": "Cinematic",
  "fps": 30,
  "aspect_ratio": "16:9",
  "background_color": "#000000",
  "clips": [
    {
      "asset_id": "REPLACE_WITH_ASSET_ID",
      "duration": 3,
      "animation": "none",
      "caption": "",
      "transition_out": "none",
      "transition_duration": 0
    }
  ],
  "text_style": {
    "font": "Poppins",
    "color": "#ffffff",
    "size": 32,
    "shadow": true,
    "position": "bottom-center"
  },
  "output": {
    "resolution": "1080p",
    "quality": "high"
  }
}`
  }
];
