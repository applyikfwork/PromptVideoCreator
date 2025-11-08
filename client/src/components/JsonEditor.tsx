import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { CheckCircle2, XCircle } from "lucide-react";

interface JsonEditorProps {
  value: string;
  onChange: (value: string) => void;
  onValidationChange?: (isValid: boolean) => void;
}

export default function JsonEditor({ value, onChange, onValidationChange }: JsonEditorProps) {
  const [isValid, setIsValid] = useState(true);
  const [lineCount, setLineCount] = useState(1);

  useEffect(() => {
    try {
      if (value.trim()) {
        JSON.parse(value);
        setIsValid(true);
        onValidationChange?.(true);
      }
    } catch {
      setIsValid(false);
      onValidationChange?.(false);
    }
    setLineCount(value.split('\n').length);
  }, [value, onValidationChange]);

  return (
    <Card className="relative overflow-hidden">
      <div className="absolute top-2 right-2 z-10">
        {isValid ? (
          <CheckCircle2 className="w-5 h-5 text-green-500" data-testid="icon-valid" />
        ) : (
          <XCircle className="w-5 h-5 text-destructive" data-testid="icon-invalid" />
        )}
      </div>
      <div className="flex">
        <div className="w-8 bg-muted/30 py-3 px-2 text-right select-none">
          {Array.from({ length: lineCount }, (_, i) => (
            <div key={i} className="text-xs text-muted-foreground leading-6 font-mono">
              {i + 1}
            </div>
          ))}
        </div>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 bg-transparent p-3 font-mono text-sm resize-none focus:outline-none min-h-[400px] text-foreground"
          placeholder='{\n  "title": "My Project",\n  "clips": [...]\n}'
          spellCheck={false}
          data-testid="textarea-json"
        />
      </div>
    </Card>
  );
}
