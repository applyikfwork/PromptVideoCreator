import { useState, useRef, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Film, RotateCcw, Sparkles, Code } from "lucide-react";
import FileUploadZone from "@/components/FileUploadZone";
import EnhancedJsonEditor from "@/components/EnhancedJsonEditor";
import PresetSelector from "@/components/PresetSelector";
import VideoCanvas from "@/components/VideoCanvas";
import AssetList, { type UploadedAsset } from "@/components/AssetList";
import AssetIdDisplay from "@/components/AssetIdDisplay";
import ProgressIndicator from "@/components/ProgressIndicator";
import ControlPanel from "@/components/ControlPanel";
import { processUploadedFiles } from "@/lib/utils/fileHelpers";
import { AssetMetadata, VideoProject, videoProjectSchema } from "@shared/schema";
import { VideoRenderer } from "@/lib/videoRenderer";
import { AssetLoader } from "@/lib/assetLoader";
import { useToast } from "@/hooks/use-toast";
import { ZodError } from "zod";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const DEFAULT_JSON = `{
  "title": "My Video",
  "theme": "Cinematic",
  "fps": 30,
  "aspect_ratio": "16:9",
  "background_color": "#000000",
  "clips": [
    {
      "asset_id": "REPLACE_WITH_ASSET_ID",
      "duration": 3,
      "animation": "zoom-in",
      "caption": "My Caption",
      "transition_out": "fade",
      "transition_duration": 0.5
    }
  ],
  "text_style": {
    "font": "Poppins",
    "color": "#ffffff",
    "size": 32,
    "shadow": true,
    "position": "bottom-center"
  },
  "output": {
    "resolution": "1080p",
    "quality": "high"
  }
}`;

export default function VideoCreator() {
  const [darkMode, setDarkMode] = useState(false);
  const [jsonValue, setJsonValue] = useState(DEFAULT_JSON);
  const [isJsonValid, setIsJsonValid] = useState(true);
  const [assetMetadata, setAssetMetadata] = useState<Record<string, AssetMetadata>>({});
  const [isRendering, setIsRendering] = useState(false);
  const [renderProgress, setRenderProgress] = useState(0);
  const [previewUrl, setPreviewUrl] = useState<string>();
  const [renderStatus, setRenderStatus] = useState("Initializing...");
  const [schemaErrors, setSchemaErrors] = useState<string[]>([]);
  const [isSchemaValid, setIsSchemaValid] = useState(true);
  
  const renderCanvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<VideoRenderer | null>(null);
  const validationTimerRef = useRef<ReturnType<typeof setTimeout>>();
  const { toast } = useToast();

  const validateSchema = useCallback(() => {
    if (!isJsonValid) {
      setSchemaErrors([]);
      setIsSchemaValid(false);
      return;
    }

    try {
      const parsedJson = JSON.parse(jsonValue);
      const result = videoProjectSchema.safeParse({
        ...parsedJson,
        assets: assetMetadata,
      });

      if (!result.success) {
        const errorMessages = result.error.errors.map(err => {
          const path = err.path.join('.');
          return `${path || 'root'}: ${err.message}`;
        });
        setSchemaErrors(errorMessages);
        setIsSchemaValid(false);
      } else {
        setSchemaErrors([]);
        setIsSchemaValid(true);
      }
    } catch (error) {
      setSchemaErrors([]);
      setIsSchemaValid(false);
    }
  }, [jsonValue, assetMetadata, isJsonValid]);

  useEffect(() => {
    if (validationTimerRef.current) {
      clearTimeout(validationTimerRef.current);
    }

    validationTimerRef.current = setTimeout(() => {
      validateSchema();
    }, 500);

    return () => {
      if (validationTimerRef.current) {
        clearTimeout(validationTimerRef.current);
      }
    };
  }, [validateSchema]);

  const handleFilesAdded = async (files: File[]) => {
    try {
      const newAssets = await processUploadedFiles(files);
      const assetsRecord = newAssets.reduce((acc, asset) => {
        acc[asset.id] = asset;
        return acc;
      }, {} as Record<string, AssetMetadata>);
      
      setAssetMetadata({ ...assetMetadata, ...assetsRecord });
      
      toast({
        title: "Assets uploaded",
        description: `${newAssets.length} file(s) added successfully`,
      });
    } catch (error) {
      toast({
        title: "Upload failed",
        description: error instanceof Error ? error.message : "Failed to upload files",
        variant: "destructive",
      });
    }
  };

  const handleRemoveAsset = (id: string) => {
    const { [id]: removed, ...rest } = assetMetadata;
    if (removed) {
      URL.revokeObjectURL(removed.url);
    }
    setAssetMetadata(rest);
  };

  const handleRestoreDefault = () => {
    setJsonValue(DEFAULT_JSON);
    toast({
      title: "Template restored",
      description: "Default JSON template has been restored",
    });
  };

  const handleSelectPreset = (template: string) => {
    setJsonValue(template);
    toast({
      title: "Preset loaded",
      description: "Template has been applied. Replace ASSET_ID placeholders with your uploaded asset IDs.",
    });
  };

  const handleRender = async () => {
    if (!isJsonValid) {
      toast({
        title: "Invalid JSON",
        description: "Please fix JSON syntax errors before rendering",
        variant: "destructive",
      });
      return;
    }

    if (!isSchemaValid) {
      toast({
        title: "Invalid Configuration",
        description: "Please fix the validation errors shown below before rendering",
        variant: "destructive",
      });
      return;
    }

    if (!renderCanvasRef.current) {
      toast({
        title: "Canvas error",
        description: "Rendering canvas not available",
        variant: "destructive",
      });
      return;
    }

    try {
      setRenderStatus("Parsing project...");
      const project: VideoProject = videoProjectSchema.parse({
        ...JSON.parse(jsonValue),
        assets: assetMetadata,
      });

      if (project.clips.length === 0) {
        toast({
          title: "No clips",
          description: "Please add at least one clip to your project",
          variant: "destructive",
        });
        return;
      }

      const missingAssets = project.clips.filter(clip => !assetMetadata[clip.asset_id]);
      if (missingAssets.length > 0) {
        toast({
          title: "Missing assets",
          description: `Some clips reference assets that haven't been uploaded. Please upload all required files.`,
          variant: "destructive",
        });
        return;
      }

      setIsRendering(true);
      setRenderProgress(0);
      setRenderStatus("Loading assets...");

      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
        setPreviewUrl(undefined);
      }

      const assetLoader = new AssetLoader();

      setRenderStatus("Rendering video...");

      rendererRef.current = new VideoRenderer({
        canvas: renderCanvasRef.current,
        project,
        assetLoader,
        onProgress: (progress) => {
          setRenderProgress(Math.round(progress));
          setRenderStatus(`Rendering frame ${Math.round(progress)}%...`);
        },
        onComplete: (blob) => {
          const url = URL.createObjectURL(blob);
          setPreviewUrl(url);
          setIsRendering(false);
          setRenderStatus("Complete!");
          
          toast({
            title: "Rendering complete!",
            description: "Your video is ready to download",
          });
        },
        onError: (error) => {
          console.error('Rendering error:', error);
          setIsRendering(false);
          setRenderStatus("Error");
          
          toast({
            title: "Rendering failed",
            description: error.message,
            variant: "destructive",
          });
        },
      });

      await rendererRef.current.render();

    } catch (error) {
      console.error('Render setup error:', error);
      setIsRendering(false);
      setRenderStatus("Error");
      
      let errorDescription = "Failed to setup rendering";
      
      if (error instanceof ZodError) {
        const fieldErrors = error.errors.map(err => {
          const field = err.path.join('.') || 'root';
          return `• ${field}: ${err.message}`;
        }).join('\n');
        errorDescription = `Configuration errors:\n${fieldErrors}`;
      } else if (error instanceof Error) {
        errorDescription = error.message;
      }
      
      toast({
        title: "Setup failed",
        description: errorDescription,
        variant: "destructive",
      });
    }
  };

  const handleStopRender = () => {
    if (rendererRef.current) {
      rendererRef.current.stop();
      setIsRendering(false);
      setRenderStatus("Cancelled");
      
      toast({
        title: "Rendering cancelled",
        description: "Video rendering has been stopped",
      });
    }
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const uploadedAssets: UploadedAsset[] = Object.values(assetMetadata).map(meta => ({
    id: meta.id,
    name: meta.name,
    type: meta.type,
    url: meta.url,
    size: meta.size,
  }));

  return (
    <div className={`h-screen flex flex-col ${darkMode ? 'dark' : ''}`}>
      <canvas ref={renderCanvasRef} className="hidden" data-testid="canvas-renderer" />
      
      <header className="h-16 border-b border-border bg-card/50 backdrop-blur-sm flex items-center justify-between px-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10 text-primary">
            <Film className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">Video Creator Studio</h1>
            <p className="text-xs text-muted-foreground">Professional JSON-powered video editing</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            size="icon"
            variant="ghost"
            onClick={toggleDarkMode}
            data-testid="button-theme-toggle"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </Button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <aside className="w-96 border-r border-border bg-sidebar overflow-y-auto">
          <div className="p-5 space-y-5">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <h2 className="text-sm font-semibold">Upload Assets</h2>
                <span className="text-xs text-muted-foreground">Step 1</span>
              </div>
              <FileUploadZone onFilesAdded={handleFilesAdded} />
            </div>

            {uploadedAssets.length > 0 && (
              <>
                <div>
                  <h2 className="text-sm font-semibold mb-3">Uploaded Files ({uploadedAssets.length})</h2>
                  <AssetList assets={uploadedAssets} onRemove={handleRemoveAsset} />
                </div>
                <AssetIdDisplay assets={assetMetadata} />
              </>
            )}

            <div>
              <h2 className="text-sm font-semibold mb-3">Settings</h2>
              <ControlPanel />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-3">
                <h2 className="text-sm font-semibold">Configuration</h2>
                <span className="text-xs text-muted-foreground">Step 2</span>
              </div>
              <Tabs defaultValue="presets" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="presets" data-testid="tab-presets">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Presets
                  </TabsTrigger>
                  <TabsTrigger value="editor" data-testid="tab-editor">
                    <Code className="w-4 h-4 mr-2" />
                    JSON Editor
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="presets" className="mt-3">
                  <PresetSelector onSelectPreset={handleSelectPreset} />
                </TabsContent>
                <TabsContent value="editor" className="mt-3 space-y-3">
                  <div className="flex items-center justify-end">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleRestoreDefault}
                      data-testid="button-restore-default"
                    >
                      <RotateCcw className="w-3 h-3 mr-1" />
                      Restore Default
                    </Button>
                  </div>
                  <EnhancedJsonEditor 
                    value={jsonValue}
                    onChange={setJsonValue}
                    onValidationChange={setIsJsonValid}
                  />
                </TabsContent>
              </Tabs>
            </div>

            {schemaErrors.length > 0 && (
              <Alert variant="destructive" data-testid="alert-validation-errors">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Configuration Errors</AlertTitle>
                <AlertDescription>
                  <ul className="list-disc list-inside space-y-1 mt-2">
                    {schemaErrors.map((error, index) => (
                      <li key={index} className="text-sm" data-testid={`error-${index}`}>
                        {error}
                      </li>
                    ))}
                  </ul>
                </AlertDescription>
              </Alert>
            )}

            <div className="pt-2 border-t border-border">
              <div className="flex items-center gap-2 mb-3">
                <h2 className="text-sm font-semibold">Render</h2>
                <span className="text-xs text-muted-foreground">Step 3</span>
              </div>
              {isRendering ? (
                <Button 
                  className="w-full"
                  variant="destructive"
                  onClick={handleStopRender}
                  data-testid="button-stop"
                >
                  Stop Rendering
                </Button>
              ) : (
                <Button 
                  className="w-full"
                  size="lg"
                  onClick={handleRender}
                  disabled={!isJsonValid || !isSchemaValid || uploadedAssets.length === 0}
                  data-testid="button-render"
                >
                  <Film className="w-4 h-4 mr-2" />
                  Generate Video
                </Button>
              )}
            </div>

            {isRendering && (
              <ProgressIndicator
                progress={renderProgress}
                status={renderStatus}
                isActive={isRendering}
              />
            )}
          </div>
        </aside>

        <main className="flex-1 bg-muted/30 p-8 overflow-auto">
          <div className="max-w-5xl mx-auto">
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">Video Preview</h2>
              <p className="text-sm text-muted-foreground">
                Your rendered video will appear here. Upload assets and configure your project to get started.
              </p>
            </div>
            <VideoCanvas
              width={640}
              height={360}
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
