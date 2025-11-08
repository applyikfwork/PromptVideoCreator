import { useRef, useEffect, useState } from "react";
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
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || previewUrl) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, width, height);
    
    ctx.fillStyle = '#888888';
    ctx.font = '20px Inter';
    ctx.textAlign = 'center';
    ctx.fillText('Upload assets and click Render', width / 2, height / 2 - 10);
    ctx.font = '14px Inter';
    ctx.fillText(`${width} × ${height}`, width / 2, height / 2 + 20);
  }, [width, height, previewUrl]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateTime = () => {
      setCurrentTime(video.currentTime);
    };

    const updateDuration = () => {
      setDuration(video.duration);
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    video.addEventListener('timeupdate', updateTime);
    video.addEventListener('loadedmetadata', updateDuration);
    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);

    return () => {
      video.removeEventListener('timeupdate', updateTime);
      video.removeEventListener('loadedmetadata', updateDuration);
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
    };
  }, [previewUrl]);

  const handlePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
    } else {
      video.play();
    }
  };

  const handleDownload = () => {
    if (!previewUrl) return;
    
    const a = document.createElement('a');
    a.href = previewUrl;
    a.download = `video-${Date.now()}.webm`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const formatTime = (seconds: number): string => {
    if (isNaN(seconds)) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="flex flex-col gap-4">
      <Card className="p-6 flex items-center justify-center bg-black/50">
        {previewUrl ? (
          <video
            ref={videoRef}
            src={previewUrl}
            className="max-w-full rounded border border-border"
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
          <Button 
            size="icon" 
            variant="ghost"
            onClick={handlePlayPause}
            disabled={!previewUrl}
            data-testid={isPlaying ? "button-pause" : "button-play"}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4" />
            )}
          </Button>
          <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all"
              style={{ width: `${progress}%` }}
              data-testid="progress-bar"
            />
          </div>
          <span className="text-xs text-muted-foreground font-mono min-w-[80px] text-right" data-testid="text-time">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
        </div>
        <Button 
          size="sm" 
          variant="outline"
          disabled={!previewUrl}
          onClick={handleDownload}
          data-testid="button-download"
        >
          <Download className="w-4 h-4 mr-2" />
          Download
        </Button>
      </div>
    </div>
  );
}
