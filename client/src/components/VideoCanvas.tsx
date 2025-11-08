import { useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Play, Pause, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

interface VideoCanvasProps {
  width: number;
  height: number;
  isRendering?: boolean;
  onRender?: () => void;
  previewUrl?: string;
}

export default function VideoCanvas({ 
  width, 
  height, 
  isRendering = false,
  onRender,
  previewUrl
}: VideoCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, width, height);
    
    ctx.fillStyle = '#ffffff';
    ctx.font = '20px Inter';
    ctx.textAlign = 'center';
    ctx.fillText('Canvas Preview Area', width / 2, height / 2);
    ctx.font = '14px Inter';
    ctx.fillStyle = '#888888';
    ctx.fillText(`${width} × ${height}`, width / 2, height / 2 + 30);
  }, [width, height]);

  return (
    <div className="flex flex-col gap-4">
      <Card className="p-6 flex items-center justify-center bg-black/50">
        {previewUrl ? (
          <video
            ref={videoRef}
            src={previewUrl}
            controls
            className="max-w-full rounded"
            style={{ width: `${width}px`, height: `${height}px` }}
            data-testid="video-preview"
          />
        ) : (
          <canvas
            ref={canvasRef}
            width={width}
            height={height}
            className="border border-border rounded"
            data-testid="canvas-preview"
          />
        )}
      </Card>
      
      <div className="flex items-center justify-between gap-2 px-4">
        <div className="flex items-center gap-2 flex-1">
          <Button size="icon" variant="ghost" data-testid="button-play">
            <Play className="w-4 h-4" />
          </Button>
          <Button size="icon" variant="ghost" data-testid="button-pause">
            <Pause className="w-4 h-4" />
          </Button>
          <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary w-0" data-testid="progress-bar" />
          </div>
          <span className="text-xs text-muted-foreground font-mono" data-testid="text-time">
            00:00 / 00:00
          </span>
        </div>
        <Button 
          size="sm" 
          variant="outline"
          disabled={!previewUrl}
          data-testid="button-download"
        >
          <Download className="w-4 h-4 mr-2" />
          Download
        </Button>
      </div>
    </div>
  );
}
