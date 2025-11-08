import { FileImage, FileVideo, Music, X } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export interface UploadedAsset {
  id: string;
  name: string;
  type: 'image' | 'video' | 'audio';
  url: string;
  size: number;
}

interface AssetListProps {
  assets: UploadedAsset[];
  onRemove: (id: string) => void;
}

export default function AssetList({ assets, onRemove }: AssetListProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'image': return <FileImage className="w-4 h-4" />;
      case 'video': return <FileVideo className="w-4 h-4" />;
      case 'audio': return <Music className="w-4 h-4" />;
      default: return <FileImage className="w-4 h-4" />;
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  if (assets.length === 0) {
    return (
      <Card className="p-4">
        <p className="text-sm text-muted-foreground text-center">
          No assets uploaded yet
        </p>
      </Card>
    );
  }

  return (
    <Card className="p-2">
      <div className="space-y-1">
        {assets.map((asset) => (
          <div
            key={asset.id}
            className="flex items-center gap-3 p-2 rounded hover-elevate group"
            data-testid={`asset-item-${asset.id}`}
          >
            <div className="w-10 h-10 rounded bg-muted flex items-center justify-center flex-shrink-0">
              {asset.type === 'image' || asset.type === 'video' ? (
                <img
                  src={asset.url}
                  alt={asset.name}
                  className="w-full h-full object-cover rounded"
                />
              ) : (
                <div className="text-muted-foreground">{getIcon(asset.type)}</div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{asset.name}</p>
              <p className="text-xs text-muted-foreground">{formatSize(asset.size)}</p>
            </div>
            <Button
              size="icon"
              variant="ghost"
              className="opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={() => onRemove(asset.id)}
              data-testid={`button-remove-${asset.id}`}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        ))}
      </div>
    </Card>
  );
}
