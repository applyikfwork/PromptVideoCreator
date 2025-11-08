import AssetIdDisplay from '../AssetIdDisplay';
import { AssetMetadata } from '@shared/schema';

export default function AssetIdDisplayExample() {
  const mockAssets: Record<string, AssetMetadata> = {
    'asset_1': {
      id: 'asset_1234567_abc',
      name: 'vacation-photo.jpg',
      type: 'image',
      url: '',
      size: 245600,
      width: 1920,
      height: 1080
    },
    'asset_2': {
      id: 'asset_7890123_def',
      name: 'intro-clip.mp4',
      type: 'video',
      url: '',
      size: 5242880,
      width: 1920,
      height: 1080,
      duration: 5.2
    }
  };

  return <AssetIdDisplay assets={mockAssets} />;
}
