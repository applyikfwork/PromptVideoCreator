import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { videoPresets, type Preset } from "@/lib/presets";
import { Sparkles, Image, Film, Briefcase, FileText } from "lucide-react";

interface PresetSelectorProps {
  onSelectPreset: (template: string) => void;
}

const presetIcons: Record<string, typeof Sparkles> = {
  slideshow: Image,
  kenburns: Film,
  'social-vertical': Sparkles,
  professional: Briefcase,
  blank: FileText,
};

export default function PresetSelector({ onSelectPreset }: PresetSelectorProps) {
  return (
    <ScrollArea className="h-full">
      <div className="grid gap-3">
        {videoPresets.map((preset) => {
          const Icon = presetIcons[preset.id] || Sparkles;
          return (
            <Card
              key={preset.id}
              className="hover-elevate active-elevate-2 cursor-pointer transition-all"
              onClick={() => onSelectPreset(preset.template)}
              data-testid={`preset-${preset.id}`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-md bg-primary/10 text-primary">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-sm">{preset.name}</CardTitle>
                    <CardDescription className="text-xs mt-1">
                      {preset.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          );
        })}
      </div>
    </ScrollArea>
  );
}
