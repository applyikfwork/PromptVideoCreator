import { Card } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

interface ProgressIndicatorProps {
  progress: number;
  status: string;
  isActive: boolean;
}

export default function ProgressIndicator({ progress, status, isActive }: ProgressIndicatorProps) {
  if (!isActive) return null;

  return (
    <Card className="p-4">
      <div className="flex items-center gap-3">
        <Loader2 className="w-5 h-5 animate-spin text-primary" data-testid="spinner-loading" />
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium">{status}</p>
            <span className="text-sm text-muted-foreground font-mono" data-testid="text-progress">
              {progress}%
            </span>
          </div>
          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${progress}%` }}
              data-testid="progress-bar"
            />
          </div>
        </div>
      </div>
    </Card>
  );
}
