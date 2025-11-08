import { VideoProject, VideoClip, RESOLUTION_MAP, ASPECT_RATIO_MAP } from "@shared/schema";
import { AssetLoader, LoadedAsset } from "./assetLoader";
import { FrameScheduler } from "./frameScheduler";
import { AnimationEngine } from "./animations";
import { TransitionEngine } from "./transitions";
import { CaptionRenderer } from "./captions";

export interface RenderOptions {
  canvas: HTMLCanvasElement;
  project: VideoProject;
  assetLoader: AssetLoader;
  onProgress?: (progress: number) => void;
  onComplete?: (videoBlob: Blob) => void;
  onError?: (error: Error) => void;
}

export class VideoRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private project: VideoProject;
  private assetLoader: AssetLoader;
  private frameScheduler: FrameScheduler | null = null;
  private mediaRecorder: MediaRecorder | null = null;
  private recordedChunks: Blob[] = [];
  private onProgress?: (progress: number) => void;
  private onComplete?: (videoBlob: Blob) => void;
  private onError?: (error: Error) => void;
  
  private currentClipIndex: number = 0;
  private currentClipStartTime: number = 0;
  private totalDuration: number = 0;

  constructor(options: RenderOptions) {
    this.canvas = options.canvas;
    const ctx = this.canvas.getContext('2d', { alpha: false });
    if (!ctx) {
      throw new Error('Failed to get canvas 2D context');
    }
    this.ctx = ctx;
    this.project = options.project;
    this.assetLoader = options.assetLoader;
    this.onProgress = options.onProgress;
    this.onComplete = options.onComplete;
    this.onError = options.onError;

    this.setupCanvas();
    this.calculateTotalDuration();
  }

  private setupCanvas(): void {
    const resolution = RESOLUTION_MAP[this.project.output.resolution];
    const aspectRatio = ASPECT_RATIO_MAP[this.project.aspect_ratio];
    
    const longEdge = Math.max(resolution.width, resolution.height);
    
    if (aspectRatio === 16 / 9) {
      this.canvas.width = longEdge;
      this.canvas.height = Math.round(longEdge / aspectRatio);
    } else if (aspectRatio === 9 / 16) {
      this.canvas.width = Math.round(longEdge * aspectRatio);
      this.canvas.height = longEdge;
    } else if (aspectRatio === 1) {
      this.canvas.width = longEdge;
      this.canvas.height = longEdge;
    } else if (aspectRatio === 4 / 3) {
      this.canvas.width = longEdge;
      this.canvas.height = Math.round(longEdge / aspectRatio);
    }
    
    this.ctx.imageSmoothingEnabled = true;
    this.ctx.imageSmoothingQuality = 'high';
  }

  private calculateTotalDuration(): void {
    this.totalDuration = this.project.clips.reduce((sum, clip, index) => {
      const transitionDuration = clip.transition_out !== 'none' && index < this.project.clips.length - 1
        ? clip.transition_duration
        : 0;
      return sum + clip.duration + transitionDuration;
    }, 0);
  }

  async render(): Promise<void> {
    try {
      await this.assetLoader.loadAll(this.project.assets);

      const totalFrames = Math.ceil(this.totalDuration * this.project.fps);
      
      this.setupMediaRecorder();

      this.frameScheduler = new FrameScheduler(
        this.project.fps,
        totalFrames,
        this.renderFrame.bind(this)
      );

      this.mediaRecorder?.start();

      this.frameScheduler.start(() => {
        this.mediaRecorder?.stop();
      });

    } catch (error) {
      this.handleError(error as Error);
    }
  }

  private setupMediaRecorder(): void {
    const stream = this.canvas.captureStream(this.project.fps);
    
    const mimeType = 'video/webm;codecs=vp9';

    this.mediaRecorder = new MediaRecorder(stream, {
      mimeType,
      videoBitsPerSecond: this.getVideoBitrate()
    });

    this.recordedChunks = [];

    this.mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        this.recordedChunks.push(event.data);
      }
    };

    this.mediaRecorder.onstop = () => {
      const blob = new Blob(this.recordedChunks, { type: mimeType });
      this.onComplete?.(blob);
    };

    this.mediaRecorder.onerror = (event: Event) => {
      this.handleError(new Error('MediaRecorder error: ' + (event as ErrorEvent).message));
    };
  }

  private getVideoBitrate(): number {
    const qualityMap = {
      low: 2_500_000,
      medium: 5_000_000,
      high: 10_000_000,
    };
    return qualityMap[this.project.output.quality];
  }

  private renderFrame(frameNumber: number, time: number): void {
    this.clearCanvas();

    const clipInfo = this.getCurrentClip(time);
    if (!clipInfo) return;

    const { clip, clipTime, isTransitioning, transitionProgress, nextClip } = clipInfo;

    if (isTransitioning && nextClip) {
      this.renderTransition(clip, nextClip, transitionProgress);
    } else {
      this.renderClip(clip, clipTime);
      CaptionRenderer.renderCaption(
        this.ctx,
        clip,
        this.project.text_style,
        this.canvas.width,
        this.canvas.height
      );
    }

    const progress = (frameNumber / (this.totalDuration * this.project.fps)) * 100;
    this.onProgress?.(progress);
  }

  private getCurrentClip(time: number): {
    clip: VideoClip;
    clipTime: number;
    isTransitioning: boolean;
    transitionProgress: number;
    nextClip?: VideoClip;
  } | null {
    let accumulatedTime = 0;

    for (let i = 0; i < this.project.clips.length; i++) {
      const clip = this.project.clips[i];
      const clipDuration = clip.duration;
      const hasNext = i < this.project.clips.length - 1;
      const transitionDuration = clip.transition_out !== 'none' && hasNext ? clip.transition_duration : 0;

      if (time < accumulatedTime + clipDuration) {
        return {
          clip,
          clipTime: time - accumulatedTime,
          isTransitioning: false,
          transitionProgress: 0,
        };
      }

      accumulatedTime += clipDuration;

      if (transitionDuration > 0 && hasNext && time < accumulatedTime + transitionDuration) {
        const transitionTime = time - accumulatedTime;
        const nextClip = this.project.clips[i + 1];
        
        return {
          clip,
          clipTime: clipDuration,
          isTransitioning: true,
          transitionProgress: transitionTime / transitionDuration,
          nextClip,
        };
      }

      accumulatedTime += transitionDuration;
    }

    const lastClip = this.project.clips[this.project.clips.length - 1];
    return {
      clip: lastClip,
      clipTime: lastClip.duration,
      isTransitioning: false,
      transitionProgress: 0,
    };
  }

  private renderClip(clip: VideoClip, clipTime: number): void {
    const asset = this.assetLoader.getAsset(clip.asset_id);
    if (!asset) return;

    const progress = clipTime / clip.duration;
    this.drawAsset(asset, clipTime, clip, progress);
  }

  private drawAsset(asset: LoadedAsset, time: number, clip: VideoClip, progress: number = 0): void {
    const element = asset.element;
    
    if (element instanceof HTMLVideoElement) {
      element.currentTime = Math.min(time, element.duration);
    }

    let sourceWidth: number;
    let sourceHeight: number;

    if (element instanceof HTMLImageElement) {
      sourceWidth = element.width || this.canvas.width;
      sourceHeight = element.height || this.canvas.height;
    } else if (element instanceof HTMLVideoElement) {
      sourceWidth = element.videoWidth || this.canvas.width;
      sourceHeight = element.videoHeight || this.canvas.height;
    } else {
      sourceWidth = this.canvas.width;
      sourceHeight = this.canvas.height;
    }

    const transform = AnimationEngine.calculateTransform(
      clip,
      progress,
      sourceWidth,
      sourceHeight,
      this.canvas.width,
      this.canvas.height
    );

    this.ctx.save();

    this.ctx.translate(this.canvas.width / 2, this.canvas.height / 2);
    this.ctx.scale(transform.scale, transform.scale);
    this.ctx.translate(
      transform.translateX * this.canvas.width,
      transform.translateY * this.canvas.height
    );

    const { x, y, width, height } = this.calculateDrawDimensions(
      sourceWidth,
      sourceHeight,
      this.canvas.width,
      this.canvas.height
    );

    if (element instanceof HTMLImageElement || element instanceof HTMLVideoElement) {
      this.ctx.drawImage(
        element,
        x - this.canvas.width / 2,
        y - this.canvas.height / 2,
        width,
        height
      );
    }

    this.ctx.restore();
  }

  private calculateDrawDimensions(
    sourceWidth: number,
    sourceHeight: number,
    targetWidth: number,
    targetHeight: number
  ): { x: number; y: number; width: number; height: number } {
    const sourceRatio = sourceWidth / sourceHeight;
    const targetRatio = targetWidth / targetHeight;

    let width: number, height: number;

    if (sourceRatio > targetRatio) {
      height = targetHeight;
      width = height * sourceRatio;
    } else {
      width = targetWidth;
      height = width / sourceRatio;
    }

    const x = (targetWidth - width) / 2;
    const y = (targetHeight - height) / 2;

    return { x, y, width, height };
  }

  private renderTransition(clip1: VideoClip, clip2: VideoClip, progress: number): void {
    const asset1 = this.assetLoader.getAsset(clip1.asset_id);
    const asset2 = this.assetLoader.getAsset(clip2.asset_id);

    if (!asset1 || !asset2) return;

    TransitionEngine.renderTransition(
      this.ctx,
      asset1,
      asset2,
      clip1,
      clip2,
      progress,
      this.canvas.width,
      this.canvas.height,
      this.drawAsset.bind(this)
    );
  }

  private clearCanvas(): void {
    this.ctx.fillStyle = this.project.background_color;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  stop(): void {
    this.frameScheduler?.cancel();
    this.mediaRecorder?.stop();
  }

  private handleError(error: Error): void {
    console.error('Rendering error:', error);
    this.onError?.(error);
    this.stop();
  }
}
