import { VideoClip } from "@shared/schema";
import { LoadedAsset } from "./assetLoader";
import gsap from "gsap";

export class TransitionEngine {
  static renderTransition(
    ctx: CanvasRenderingContext2D,
    asset1: LoadedAsset,
    asset2: LoadedAsset,
    clip1: VideoClip,
    clip2: VideoClip,
    progress: number,
    canvasWidth: number,
    canvasHeight: number,
    drawAssetFn: (asset: LoadedAsset, time: number, clip: VideoClip, progress: number, offsetX?: number, offsetY?: number) => void
  ): void {
    const transitionType = clip1.transition_out;

    switch (transitionType) {
      case "fade":
        this.fade(ctx, asset1, asset2, clip1, clip2, progress, drawAssetFn);
        break;
      case "crossfade":
        this.crossfade(ctx, asset1, asset2, clip1, clip2, progress, drawAssetFn);
        break;
      case "slide-left":
        this.slideLeft(ctx, asset1, asset2, clip1, clip2, progress, canvasWidth, drawAssetFn);
        break;
      case "slide-right":
        this.slideRight(ctx, asset1, asset2, clip1, clip2, progress, canvasWidth, drawAssetFn);
        break;
      default:
        drawAssetFn(asset2, 0, clip2, 0);
    }
  }

  private static fade(
    ctx: CanvasRenderingContext2D,
    asset1: LoadedAsset,
    asset2: LoadedAsset,
    clip1: VideoClip,
    clip2: VideoClip,
    progress: number,
    drawAssetFn: (asset: LoadedAsset, time: number, clip: VideoClip, progress: number) => void
  ): void {
    drawAssetFn(asset1, clip1.duration, clip1, 1);
    
    ctx.globalAlpha = progress;
    drawAssetFn(asset2, 0, clip2, 0);
    ctx.globalAlpha = 1;
  }

  private static crossfade(
    ctx: CanvasRenderingContext2D,
    asset1: LoadedAsset,
    asset2: LoadedAsset,
    clip1: VideoClip,
    clip2: VideoClip,
    progress: number,
    drawAssetFn: (asset: LoadedAsset, time: number, clip: VideoClip, progress: number) => void
  ): void {
    const easedProgress = gsap.parseEase("power2.inOut")(progress);
    
    ctx.globalAlpha = 1 - easedProgress;
    drawAssetFn(asset1, clip1.duration, clip1, 1);
    
    ctx.globalAlpha = easedProgress;
    drawAssetFn(asset2, 0, clip2, 0);
    
    ctx.globalAlpha = 1;
  }

  private static slideLeft(
    ctx: CanvasRenderingContext2D,
    asset1: LoadedAsset,
    asset2: LoadedAsset,
    clip1: VideoClip,
    clip2: VideoClip,
    progress: number,
    canvasWidth: number,
    drawAssetFn: (asset: LoadedAsset, time: number, clip: VideoClip, progress: number, offsetX?: number) => void
  ): void {
    const easedProgress = gsap.parseEase("power2.inOut")(progress);
    const offset = easedProgress * canvasWidth;

    ctx.save();
    
    ctx.translate(-offset, 0);
    drawAssetFn(asset1, clip1.duration, clip1, 1);
    
    ctx.translate(canvasWidth, 0);
    drawAssetFn(asset2, 0, clip2, 0);
    
    ctx.restore();
  }

  private static slideRight(
    ctx: CanvasRenderingContext2D,
    asset1: LoadedAsset,
    asset2: LoadedAsset,
    clip1: VideoClip,
    clip2: VideoClip,
    progress: number,
    canvasWidth: number,
    drawAssetFn: (asset: LoadedAsset, time: number, clip: VideoClip, progress: number, offsetX?: number) => void
  ): void {
    const easedProgress = gsap.parseEase("power2.inOut")(progress);
    const offset = easedProgress * canvasWidth;

    ctx.save();
    
    ctx.translate(offset, 0);
    drawAssetFn(asset1, clip1.duration, clip1, 1);
    
    ctx.translate(-canvasWidth, 0);
    drawAssetFn(asset2, 0, clip2, 0);
    
    ctx.restore();
  }
}
