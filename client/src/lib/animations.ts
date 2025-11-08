import { VideoClip } from "@shared/schema";
import gsap from "gsap";

export interface AnimationTransform {
  scale: number;
  translateX: number;
  translateY: number;
}

export class AnimationEngine {
  static calculateTransform(
    clip: VideoClip,
    progress: number,
    sourceWidth: number,
    sourceHeight: number,
    targetWidth: number,
    targetHeight: number
  ): AnimationTransform {
    const animation = clip.animation;
    
    switch (animation) {
      case "zoom-in":
        return this.zoomIn(progress);
      case "zoom-out":
        return this.zoomOut(progress);
      case "pan-left":
        return this.panLeft(progress);
      case "pan-right":
        return this.panRight(progress);
      case "pan-up":
        return this.panUp(progress);
      case "pan-down":
        return this.panDown(progress);
      case "kenburns":
        return this.kenburns(progress);
      case "none":
      default:
        return { scale: 1, translateX: 0, translateY: 0 };
    }
  }

  private static zoomIn(progress: number): AnimationTransform {
    const scale = gsap.utils.interpolate(1, 1.2, progress);
    return { scale, translateX: 0, translateY: 0 };
  }

  private static zoomOut(progress: number): AnimationTransform {
    const scale = gsap.utils.interpolate(1.2, 1, progress);
    return { scale, translateX: 0, translateY: 0 };
  }

  private static panLeft(progress: number): AnimationTransform {
    const scale = 1.2;
    const maxTranslate = 0.1;
    const translateX = gsap.utils.interpolate(maxTranslate, -maxTranslate, progress);
    return { scale, translateX, translateY: 0 };
  }

  private static panRight(progress: number): AnimationTransform {
    const scale = 1.2;
    const maxTranslate = 0.1;
    const translateX = gsap.utils.interpolate(-maxTranslate, maxTranslate, progress);
    return { scale, translateX, translateY: 0 };
  }

  private static panUp(progress: number): AnimationTransform {
    const scale = 1.2;
    const maxTranslate = 0.1;
    const translateY = gsap.utils.interpolate(maxTranslate, -maxTranslate, progress);
    return { scale, translateX: 0, translateY };
  }

  private static panDown(progress: number): AnimationTransform {
    const scale = 1.2;
    const maxTranslate = 0.1;
    const translateY = gsap.utils.interpolate(-maxTranslate, maxTranslate, progress);
    return { scale, translateX: 0, translateY };
  }

  private static kenburns(progress: number): AnimationTransform {
    const scale = gsap.utils.interpolate(1, 1.3, progress);
    const translateX = gsap.utils.interpolate(0.05, -0.05, progress);
    const translateY = gsap.utils.interpolate(0.03, -0.03, progress);
    return { scale, translateX, translateY };
  }
}
