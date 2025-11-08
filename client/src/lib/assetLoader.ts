import { AssetMetadata } from "@shared/schema";

export type LoadedAsset = {
  metadata: AssetMetadata;
  element: HTMLImageElement | HTMLVideoElement | HTMLAudioElement;
};

export class AssetLoader {
  private loadedAssets: Map<string, LoadedAsset> = new Map();

  async loadAsset(metadata: AssetMetadata): Promise<LoadedAsset> {
    if (this.loadedAssets.has(metadata.id)) {
      return this.loadedAssets.get(metadata.id)!;
    }

    let element: HTMLImageElement | HTMLVideoElement | HTMLAudioElement;

    if (metadata.type === "image") {
      element = await this.loadImage(metadata.url);
    } else if (metadata.type === "video") {
      element = await this.loadVideo(metadata.url);
    } else {
      element = await this.loadAudio(metadata.url);
    }

    const loadedAsset: LoadedAsset = { metadata, element };
    this.loadedAssets.set(metadata.id, loadedAsset);
    return loadedAsset;
  }

  private loadImage(url: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = url;
    });
  }

  private loadVideo(url: string): Promise<HTMLVideoElement> {
    return new Promise((resolve, reject) => {
      const video = document.createElement("video");
      video.crossOrigin = "anonymous";
      video.muted = true;
      video.playsInline = true;
      
      video.onloadeddata = () => {
        resolve(video);
      };
      video.onerror = reject;
      video.src = url;
      video.load();
    });
  }

  private loadAudio(url: string): Promise<HTMLAudioElement> {
    return new Promise((resolve, reject) => {
      const audio = new Audio();
      audio.crossOrigin = "anonymous";
      
      audio.onloadeddata = () => {
        resolve(audio);
      };
      audio.onerror = reject;
      audio.src = url;
      audio.load();
    });
  }

  async loadAll(assets: Record<string, AssetMetadata>): Promise<Map<string, LoadedAsset>> {
    const promises = Object.values(assets).map(asset => this.loadAsset(asset));
    await Promise.all(promises);
    return this.loadedAssets;
  }

  getAsset(assetId: string): LoadedAsset | undefined {
    return this.loadedAssets.get(assetId);
  }

  clear(): void {
    this.loadedAssets.forEach(({ element }) => {
      if (element instanceof HTMLVideoElement || element instanceof HTMLAudioElement) {
        element.pause();
        element.src = "";
        element.load();
      }
    });
    this.loadedAssets.clear();
  }
}
