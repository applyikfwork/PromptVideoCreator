import AssetList, { UploadedAsset } from '../AssetList';

export default function AssetListExample() {
  const mockAssets: UploadedAsset[] = [
    {
      id: '1',
      name: 'vacation-photo.jpg',
      type: 'image',
      url: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="40" height="40"%3E%3Crect fill="%234299e1" width="40" height="40"/%3E%3C/svg%3E',
      size: 245600
    },
    {
      id: '2',
      name: 'intro-clip.mp4',
      type: 'video',
      url: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="40" height="40"%3E%3Crect fill="%2348bb78" width="40" height="40"/%3E%3C/svg%3E',
      size: 5242880
    },
    {
      id: '3',
      name: 'background-music.mp3',
      type: 'audio',
      url: '',
      size: 3145728
    }
  ];

  return (
    <AssetList 
      assets={mockAssets}
      onRemove={(id) => console.log('Remove asset:', id)}
    />
  );
}
