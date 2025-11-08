import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Film } from "lucide-react";
import FileUploadZone from "@/components/FileUploadZone";
import JsonEditor from "@/components/JsonEditor";
import VideoCanvas from "@/components/VideoCanvas";
import AssetList, { type UploadedAsset } from "@/components/AssetList";
import ProgressIndicator from "@/components/ProgressIndicator";
import ControlPanel from "@/components/ControlPanel";

const DEFAULT_JSON = `{
  "title": "My Vacation",
  "theme": "Cinematic",
  "fps": 30,
  "aspect_ratio": "16:9",
  "background_color": "#000000",
  "music_volume": 0.8,
  "clips": [
    {
      "asset": "photo1.jpg",
      "duration": 4,
      "animation": "zoom-in",
      "caption": "Day 1 – Arrival",
      "transition_out": "fade"
    }
  ],
  "text_style": {
    "font": "Poppins",
    "color": "#ffffff",
    "shadow": true,
    "position": "bottom-center"
  },
  "output": {
    "resolution": "1080p",
    "format": "webm",
    "quality": "high"
  }
}`;

export default function VideoCreator() {
  const [darkMode, setDarkMode] = useState(true);
  const [jsonValue, setJsonValue] = useState(DEFAULT_JSON);
  const [isJsonValid, setIsJsonValid] = useState(true);
  const [assets, setAssets] = useState<UploadedAsset[]>([]);
  const [isRendering, setIsRendering] = useState(false);
  const [renderProgress, setRenderProgress] = useState(0);
  const [previewUrl, setPreviewUrl] = useState<string>();

  const handleFilesAdded = (files: File[]) => {
    const newAssets: UploadedAsset[] = files.map((file) => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      type: file.type.startsWith('image/') ? 'image' : 
            file.type.startsWith('video/') ? 'video' : 'audio',
      url: URL.createObjectURL(file),
      size: file.size
    }));
    setAssets([...assets, ...newAssets]);
  };

  const handleRemoveAsset = (id: string) => {
    setAssets(assets.filter(asset => asset.id !== id));
  };

  const handleRender = () => {
    if (!isJsonValid) {
      alert('Please fix JSON errors before rendering');
      return;
    }
    
    setIsRendering(true);
    setRenderProgress(0);
    
    const interval = setInterval(() => {
      setRenderProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsRendering(false);
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const canvasWidth = 640;
  const canvasHeight = 360;

  return (
    <div className={`h-screen flex flex-col ${darkMode ? 'dark' : ''}`}>
      <header className="h-16 border-b border-border bg-background flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <Film className="w-6 h-6 text-primary" />
          <h1 className="text-xl font-semibold">Prompt-to-Video Creator</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button
            size="icon"
            variant="ghost"
            onClick={toggleDarkMode}
            data-testid="button-theme-toggle"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </Button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <aside className="w-80 border-r border-border bg-background overflow-y-auto">
          <div className="p-4 space-y-4">
            <div>
              <h2 className="text-sm font-semibold mb-3">Upload Assets</h2>
              <FileUploadZone onFilesAdded={handleFilesAdded} />
            </div>

            {assets.length > 0 && (
              <div>
                <h2 className="text-sm font-semibold mb-3">Uploaded Files</h2>
                <AssetList assets={assets} onRemove={handleRemoveAsset} />
              </div>
            )}

            <div>
              <h2 className="text-sm font-semibold mb-3">Settings</h2>
              <ControlPanel />
            </div>

            <div>
              <h2 className="text-sm font-semibold mb-3">JSON Prompt</h2>
              <JsonEditor 
                value={jsonValue}
                onChange={setJsonValue}
                onValidationChange={setIsJsonValid}
              />
            </div>

            <Button 
              className="w-full"
              onClick={handleRender}
              disabled={!isJsonValid || isRendering}
              data-testid="button-render"
            >
              {isRendering ? 'Rendering...' : 'Render Video'}
            </Button>

            {isRendering && (
              <ProgressIndicator
                progress={renderProgress}
                status="Rendering video..."
                isActive={isRendering}
              />
            )}
          </div>
        </aside>

        <main className="flex-1 bg-background p-6 overflow-auto">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-lg font-semibold mb-4">Preview</h2>
            <VideoCanvas
              width={canvasWidth}
              height={canvasHeight}
              isRendering={isRendering}
              onRender={handleRender}
              previewUrl={previewUrl}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
