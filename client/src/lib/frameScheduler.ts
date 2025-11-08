export type FrameCallback = (frameNumber: number, time: number) => void;

export class FrameScheduler {
  private rafId: number | null = null;
  private frameAccumulator: number = 0;
  private lastTimestamp: number = 0;
  private currentFrame: number = 0;
  private targetFPS: number;
  private frameTime: number;
  private isRunning: boolean = false;
  private onFrame: FrameCallback;
  private onComplete: (() => void) | null = null;
  private totalFrames: number;

  constructor(fps: number, totalFrames: number, onFrame: FrameCallback) {
    this.targetFPS = fps;
    this.frameTime = 1000 / fps;
    this.totalFrames = totalFrames;
    this.onFrame = onFrame;
  }

  start(onComplete?: () => void): void {
    if (this.isRunning) return;
    
    this.isRunning = true;
    this.currentFrame = 0;
    this.frameAccumulator = 0;
    this.lastTimestamp = performance.now();
    this.onComplete = onComplete || null;
    
    this.loop(this.lastTimestamp);
  }

  private loop = (timestamp: number): void => {
    if (!this.isRunning) return;

    const deltaTime = timestamp - this.lastTimestamp;
    this.lastTimestamp = timestamp;
    this.frameAccumulator += deltaTime;

    while (this.frameAccumulator >= this.frameTime) {
      this.frameAccumulator -= this.frameTime;
      
      const time = this.currentFrame / this.targetFPS;
      this.onFrame(this.currentFrame, time);
      
      this.currentFrame++;

      if (this.currentFrame >= this.totalFrames) {
        this.stop();
        this.onComplete?.();
        return;
      }
    }

    this.rafId = requestAnimationFrame(this.loop);
  };

  stop(): void {
    this.isRunning = false;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  cancel(): void {
    this.stop();
    this.currentFrame = 0;
    this.frameAccumulator = 0;
  }

  getProgress(): number {
    return this.totalFrames > 0 ? (this.currentFrame / this.totalFrames) * 100 : 0;
  }

  getCurrentFrame(): number {
    return this.currentFrame;
  }

  isActive(): boolean {
    return this.isRunning;
  }
}
