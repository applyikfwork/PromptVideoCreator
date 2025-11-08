import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown, Settings, Film, Type, Download } from "lucide-react";
import { useState } from "react";

interface ControlPanelProps {
  onSettingsChange?: (settings: any) => void;
}

export default function ControlPanel({ onSettingsChange }: ControlPanelProps) {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    project: true,
    text: false,
    output: false
  });

  const toggleSection = (section: string) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  return (
    <div className="space-y-2">
      <Collapsible open={openSections.project} onOpenChange={() => toggleSection('project')}>
        <CollapsibleTrigger asChild>
          <Button 
            variant="ghost" 
            className="w-full justify-between h-10 px-3 hover-elevate"
            data-testid="button-toggle-project"
          >
            <div className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              <span className="font-semibold text-sm">Project Settings</span>
            </div>
            <ChevronDown className={`w-4 h-4 transition-transform ${openSections.project ? 'rotate-180' : ''}`} />
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="px-2 py-3 space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="title" className="text-xs">Title</Label>
            <Input 
              id="title" 
              placeholder="My Project" 
              className="h-9"
              data-testid="input-title"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="theme" className="text-xs">Theme</Label>
            <Select defaultValue="cinematic">
              <SelectTrigger id="theme" className="h-9" data-testid="select-theme">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cinematic">Cinematic</SelectItem>
                <SelectItem value="minimal">Minimal</SelectItem>
                <SelectItem value="vibrant">Vibrant</SelectItem>
                <SelectItem value="corporate">Corporate</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1.5">
              <Label htmlFor="fps" className="text-xs">FPS</Label>
              <Select defaultValue="30">
                <SelectTrigger id="fps" className="h-9" data-testid="select-fps">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="24">24</SelectItem>
                  <SelectItem value="30">30</SelectItem>
                  <SelectItem value="60">60</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="aspect" className="text-xs">Aspect Ratio</Label>
              <Select defaultValue="16:9">
                <SelectTrigger id="aspect" className="h-9" data-testid="select-aspect">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="16:9">16:9</SelectItem>
                  <SelectItem value="9:16">9:16</SelectItem>
                  <SelectItem value="1:1">1:1</SelectItem>
                  <SelectItem value="4:3">4:3</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>

      <Collapsible open={openSections.text} onOpenChange={() => toggleSection('text')}>
        <CollapsibleTrigger asChild>
          <Button 
            variant="ghost" 
            className="w-full justify-between h-10 px-3 hover-elevate"
            data-testid="button-toggle-text"
          >
            <div className="flex items-center gap-2">
              <Type className="w-4 h-4" />
              <span className="font-semibold text-sm">Text Styling</span>
            </div>
            <ChevronDown className={`w-4 h-4 transition-transform ${openSections.text ? 'rotate-180' : ''}`} />
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="px-2 py-3 space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="font" className="text-xs">Font</Label>
            <Select defaultValue="poppins">
              <SelectTrigger id="font" className="h-9" data-testid="select-font">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="poppins">Poppins</SelectItem>
                <SelectItem value="inter">Inter</SelectItem>
                <SelectItem value="roboto">Roboto</SelectItem>
                <SelectItem value="montserrat">Montserrat</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="position" className="text-xs">Position</Label>
            <Select defaultValue="bottom-center">
              <SelectTrigger id="position" className="h-9" data-testid="select-position">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="top-left">Top Left</SelectItem>
                <SelectItem value="top-center">Top Center</SelectItem>
                <SelectItem value="top-right">Top Right</SelectItem>
                <SelectItem value="center">Center</SelectItem>
                <SelectItem value="bottom-left">Bottom Left</SelectItem>
                <SelectItem value="bottom-center">Bottom Center</SelectItem>
                <SelectItem value="bottom-right">Bottom Right</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CollapsibleContent>
      </Collapsible>

      <Collapsible open={openSections.output} onOpenChange={() => toggleSection('output')}>
        <CollapsibleTrigger asChild>
          <Button 
            variant="ghost" 
            className="w-full justify-between h-10 px-3 hover-elevate"
            data-testid="button-toggle-output"
          >
            <div className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              <span className="font-semibold text-sm">Export Options</span>
            </div>
            <ChevronDown className={`w-4 h-4 transition-transform ${openSections.output ? 'rotate-180' : ''}`} />
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="px-2 py-3 space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="resolution" className="text-xs">Resolution</Label>
            <Select defaultValue="1080p">
              <SelectTrigger id="resolution" className="h-9" data-testid="select-resolution">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="720p">720p (1280×720)</SelectItem>
                <SelectItem value="1080p">1080p (1920×1080)</SelectItem>
                <SelectItem value="1440p">1440p (2560×1440)</SelectItem>
                <SelectItem value="4k">4K (3840×2160)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="quality" className="text-xs">Quality</Label>
            <Select defaultValue="high">
              <SelectTrigger id="quality" className="h-9" data-testid="select-quality">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}
