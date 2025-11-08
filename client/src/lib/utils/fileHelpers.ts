import { AssetMetadata } from "@shared/schema";

export function createAssetMetadata(file: File, url: string): Promise<AssetMetadata> {
  return new Promise((resolve, reject) => {
    const id = `asset_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const baseMetadata: Partial<AssetMetadata> = {
      id,
      name: file.name,
      url,
      size: file.size,
    };

    if (file.type.startsWith('image/')) {
      const img = new Image();
      img.onload = () => {
        resolve({
          ...baseMetadata,
          type: 'image',
          width: img.width,
          height: img.height,
        } as AssetMetadata);
      };
      img.onerror = reject;
      img.src = url;
    } else if (file.type.startsWith('video/')) {
      const video = document.createElement('video');
      video.onloadedmetadata = () => {
        resolve({
          ...baseMetadata,
          type: 'video',
          width: video.videoWidth,
          height: video.videoHeight,
          duration: video.duration,
        } as AssetMetadata);
      };
      video.onerror = reject;
      video.src = url;
    } else if (file.type.startsWith('audio/')) {
      const audio = new Audio();
      audio.onloadedmetadata = () => {
        resolve({
          ...baseMetadata,
          type: 'audio',
          duration: audio.duration,
        } as AssetMetadata);
      };
      audio.onerror = reject;
      audio.src = url;
    } else {
      reject(new Error('Unsupported file type'));
    }
  });
}

export async function processUploadedFiles(files: File[]): Promise<AssetMetadata[]> {
  const promises = files.map(async (file) => {
    const url = URL.createObjectURL(file);
    return createAssetMetadata(file, url);
  });
  
  return Promise.all(promises);
}
