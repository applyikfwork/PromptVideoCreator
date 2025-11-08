import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { UploadCloud, FileImage, FileVideo, Music } from "lucide-react";
import { Card } from "@/components/ui/card";

interface FileUploadZoneProps {
  onFilesAdded: (files: File[]) => void;
}

export default function FileUploadZone({ onFilesAdded }: FileUploadZoneProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    onFilesAdded(acceptedFiles);
  }, [onFilesAdded]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpg', '.jpeg', '.png', '.gif', '.webp'],
      'video/*': ['.mp4', '.webm', '.mov'],
      'audio/*': ['.mp3', '.wav', '.ogg', '.m4a']
    },
    multiple: true
  });

  return (
    <Card 
      {...getRootProps()} 
      className={`min-h-[160px] border-2 border-dashed cursor-pointer transition-colors hover-elevate ${
        isDragActive ? 'border-primary bg-primary/5' : 'border-border'
      }`}
      data-testid="dropzone-upload"
    >
      <input {...getInputProps()} data-testid="input-file" />
      <div className="flex flex-col items-center justify-center p-6 gap-4">
        <UploadCloud className="w-12 h-12 text-muted-foreground" />
        <div className="text-center">
          <p className="text-sm font-medium text-foreground">
            {isDragActive ? "Drop files here..." : "Drop files here or click to browse"}
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Supports images, videos, and audio files
          </p>
        </div>
        <div className="flex gap-4 text-muted-foreground">
          <div className="flex items-center gap-1 text-xs">
            <FileImage className="w-4 h-4" />
            <span>Images</span>
          </div>
          <div className="flex items-center gap-1 text-xs">
            <FileVideo className="w-4 h-4" />
            <span>Videos</span>
          </div>
          <div className="flex items-center gap-1 text-xs">
            <Music className="w-4 h-4" />
            <span>Audio</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
