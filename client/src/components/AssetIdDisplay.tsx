import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";
import { AssetMetadata } from "@shared/schema";
import { useState } from "react";

interface AssetIdDisplayProps {
  assets: Record<string, AssetMetadata>;
}

export default function AssetIdDisplay({ assets }: AssetIdDisplayProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (assetId: string) => {
    navigator.clipboard.writeText(assetId);
    setCopiedId(assetId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const assetList = Object.values(assets);

  if (assetList.length === 0) {
    return null;
  }

  return (
    <Card className="p-3">
      <h3 className="text-xs font-semibold mb-2 text-muted-foreground">Asset IDs (for JSON)</h3>
      <div className="space-y-1">
        {assetList.map((asset) => (
          <div
            key={asset.id}
            className="flex items-center justify-between gap-2 p-1.5 rounded hover-elevate group text-xs"
          >
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{asset.name}</p>
              <p className="text-muted-foreground font-mono truncate">{asset.id}</p>
            </div>
            <Button
              size="icon"
              variant="ghost"
              className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={() => handleCopy(asset.id)}
              data-testid={`button-copy-${asset.id}`}
            >
              {copiedId === asset.id ? (
                <Check className="w-3 h-3 text-green-500" />
              ) : (
                <Copy className="w-3 h-3" />
              )}
            </Button>
          </div>
        ))}
      </div>
    </Card>
  );
}
