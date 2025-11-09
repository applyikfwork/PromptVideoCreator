import { useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { CheckCircle2, XCircle } from "lucide-react";

interface EnhancedJsonEditorProps {
  value: string;
  onChange: (value: string) => void;
  onValidationChange?: (isValid: boolean) => void;
}

export default function EnhancedJsonEditor({ value, onChange, onValidationChange }: EnhancedJsonEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const highlightRef = useRef<HTMLPreElement>(null);

  const escapeHtml = (text: string): string => {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  };

  const highlightJSON = (json: string): string => {
    try {
      const escaped = escapeHtml(json);
      return escaped
        .replace(/(&quot;(?:\\u[a-fA-F0-9]{4}|\\[^u]|[^\\&quot;])*&quot;(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, (match) => {
          let cls = 'text-muted-foreground';
          if (/^&quot;/.test(match)) {
            if (/:$/.test(match)) {
              cls = 'text-[hsl(var(--chart-3))] font-medium';
            } else {
              cls = 'text-[hsl(var(--chart-2))]';
            }
          } else if (/true|false/.test(match)) {
            cls = 'text-[hsl(var(--chart-4))]';
          } else if (/null/.test(match)) {
            cls = 'text-muted-foreground opacity-60';
          } else {
            cls = 'text-[hsl(var(--primary))]';
          }
          return `<span class="${cls}">${match}</span>`;
        });
    } catch {
      return escapeHtml(json);
    }
  };

  const syncScroll = () => {
    if (textareaRef.current && highlightRef.current) {
      highlightRef.current.scrollTop = textareaRef.current.scrollTop;
      highlightRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  };

  useEffect(() => {
    if (highlightRef.current) {
      highlightRef.current.innerHTML = highlightJSON(value) + '\n\n';
    }
  }, [value]);

  useEffect(() => {
    try {
      if (value.trim()) {
        JSON.parse(value);
        onValidationChange?.(true);
      }
    } catch {
      onValidationChange?.(false);
    }
  }, [value, onValidationChange]);

  const lineCount = value.split('\n').length;
  const isValid = (() => {
    try {
      if (value.trim()) JSON.parse(value);
      return true;
    } catch {
      return false;
    }
  })();

  return (
    <Card className="relative overflow-hidden">
      <div className="absolute top-3 right-3 z-10">
        {isValid ? (
          <CheckCircle2 className="w-4 h-4 text-green-600" data-testid="icon-valid" />
        ) : (
          <XCircle className="w-4 h-4 text-destructive" data-testid="icon-invalid" />
        )}
      </div>
      <div className="flex">
        <div className="w-12 bg-muted/40 py-3 px-2 text-right select-none border-r border-border">
          {Array.from({ length: lineCount }, (_, i) => (
            <div key={i} className="text-xs text-muted-foreground leading-6 font-mono">
              {i + 1}
            </div>
          ))}
        </div>
        <div className="flex-1 relative">
          <pre
            ref={highlightRef}
            className="absolute inset-0 p-3 font-mono text-sm pointer-events-none overflow-hidden whitespace-pre-wrap break-words"
            aria-hidden="true"
          />
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onScroll={syncScroll}
            className="relative bg-transparent p-3 font-mono text-sm resize-none focus:outline-none min-h-[400px] text-transparent caret-foreground w-full"
            placeholder='{\n  "title": "My Project",\n  "clips": [...]\n}'
            spellCheck={false}
            data-testid="textarea-json"
            style={{ caretColor: 'hsl(var(--foreground))' }}
          />
        </div>
      </div>
    </Card>
  );
}
