import { TextStyle, VideoClip } from "@shared/schema";

export class CaptionRenderer {
  static renderCaption(
    ctx: CanvasRenderingContext2D,
    clip: VideoClip,
    defaultStyle: TextStyle,
    canvasWidth: number,
    canvasHeight: number
  ): void {
    if (!clip.caption) return;

    const style = {
      ...defaultStyle,
      ...clip.caption_style,
    };

    ctx.save();

    ctx.font = `${style.size}px ${style.font}`;
    ctx.fillStyle = style.color;
    ctx.textAlign = this.getTextAlign(style.position);
    ctx.textBaseline = this.getTextBaseline(style.position);

    if (style.shadow) {
      ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetX = 2;
      ctx.shadowOffsetY = 2;
    }

    const { x, y } = this.getTextPosition(style.position, canvasWidth, canvasHeight);

    const maxWidth = canvasWidth * 0.9;
    const lines = this.wrapText(ctx, clip.caption, maxWidth);

    const lineHeight = style.size * 1.3;
    const totalHeight = lines.length * lineHeight;

    let startY = y;
    if (this.getTextBaseline(style.position) === 'middle') {
      startY -= totalHeight / 2 - lineHeight / 2;
    } else if (this.getTextBaseline(style.position) === 'bottom') {
      startY -= (lines.length - 1) * lineHeight;
    }

    lines.forEach((line, index) => {
      ctx.fillText(line, x, startY + index * lineHeight, maxWidth);
    });

    ctx.restore();
  }

  private static getTextAlign(position: string): CanvasTextAlign {
    if (position.includes('left')) return 'left';
    if (position.includes('right')) return 'right';
    return 'center';
  }

  private static getTextBaseline(position: string): CanvasTextBaseline {
    if (position.includes('top')) return 'top';
    if (position.includes('bottom')) return 'bottom';
    return 'middle';
  }

  private static getTextPosition(position: string, width: number, height: number): { x: number; y: number } {
    const padding = 40;

    const positions: Record<string, { x: number; y: number }> = {
      'top-left': { x: padding, y: padding },
      'top-center': { x: width / 2, y: padding },
      'top-right': { x: width - padding, y: padding },
      'center': { x: width / 2, y: height / 2 },
      'bottom-left': { x: padding, y: height - padding },
      'bottom-center': { x: width / 2, y: height - padding },
      'bottom-right': { x: width - padding, y: height - padding },
    };

    return positions[position] || positions['bottom-center'];
  }

  private static wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
    const words = text.split(' ');
    const lines: string[] = [];
    let currentLine = '';

    for (const word of words) {
      const testLine = currentLine + (currentLine ? ' ' : '') + word;
      const metrics = ctx.measureText(testLine);

      if (metrics.width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }

    if (currentLine) {
      lines.push(currentLine);
    }

    return lines;
  }
}
