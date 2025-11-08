# Design Guidelines: Prompt-to-Video Creator

## Design Approach

**System Selected**: Custom Dark Creative Tool System (inspired by VS Code, Runway ML, and Figma)

**Justification**: This is a utility-focused video creation tool where functionality, efficiency, and visual feedback are paramount. The interface must support technical tasks (JSON editing, file management) while maintaining a creative, media-production aesthetic.

---

## Typography

**Primary Font**: Inter or system-ui for UI elements
- Headings: 24px (semibold), 20px (medium), 16px (medium)
- Body text: 14px (regular), 12px (regular for labels)
- Button text: 14px (medium)

**Code/Technical Font**: JetBrains Mono or Fira Code for JSON editor
- Editor content: 14px (regular)
- Line numbers: 12px (regular)

---

## Layout System

**Spacing Units**: Use Tailwind units of **2, 4, 6, and 8** (p-2, m-4, gap-6, space-y-8)
- Compact spacing: 2-4 (within components)
- Standard spacing: 4-6 (between related elements)
- Section spacing: 8 (between major sections)

**Container Structure**:
- Full viewport height layout with no scroll
- Left sidebar: Fixed 320px width for controls
- Main area: Flexible for canvas/preview (min-width: 640px)
- Top bar: 64px height for global actions

**Grid System**: Single column in sidebar, flexible main area for canvas/preview

---

## Component Library

### File Upload Zone
- Large drag-and-drop area (min-height: 160px)
- Dashed border treatment (2px)
- Icon (upload cloud) centered at 48px size
- Supporting text: "Drop files here or click to browse"
- File type indicators below
- Uploaded files display as compact list items with thumbnails (40px × 40px), filename truncation, and remove button

### JSON Editor
- Full-width textarea in sidebar
- Monospace font with syntax highlighting (if possible via library)
- Line numbers gutter on left (32px width)
- Min-height: 400px, max-height: flexible
- Validation indicator (checkmark/error icon) in top-right corner

### Canvas/Preview Area
- Centered in main area with 24px padding
- Aspect ratio maintained (16:9 default)
- Playback controls bar below canvas (48px height)
- Progress timeline (scrubber) integrated into controls
- Time display (00:00 / 00:00 format)

### Control Panel Sections
Collapsible accordions in sidebar for:
- Project Settings (title, theme, FPS, aspect ratio)
- Clip Management (add, reorder, delete)
- Text Styling (font, position, effects)
- Export Options (resolution, format, quality)

Each section header: 40px height, semibold text, chevron icon
Expanded content: 16px padding all sides

### Buttons
**Primary Action** (Render, Export):
- Height: 40px
- Full width in sidebar or auto-width in main area
- Rounded corners (6px)
- Bold text
- Icon + text combination

**Secondary Actions** (Clear, Reset):
- Height: 36px
- Outlined style with 2px border
- Rounded corners (6px)

**Icon Buttons** (Remove, Reorder):
- 32px × 32px
- Rounded (4px)
- Icon only, 16px size

### Status Indicators
- Rendering progress: Linear progress bar (4px height) with percentage text
- Processing state: Spinner (24px) with status text
- Success/Error: Toast notifications (top-right, auto-dismiss)

### Navigation/Top Bar
- App title/logo on left
- Global actions on right (Save Project, Templates, Settings)
- Height: 64px with centered content
- Divider below (1px)

---

## Animations

**Use Sparingly**:
- Accordion expand/collapse: 200ms ease
- File upload success: Subtle scale (0.98 → 1.0)
- Button hover: Simple opacity shift
- Toast notifications: Slide-in from top-right

**Avoid**: Canvas animations, heavy transitions, decorative motion

---

## Icon Library

**Selected**: Lucide React icons (via CDN or npm)
- Upload: Upload Cloud
- Play/Pause: Play, Pause
- Export: Download
- Settings: Settings
- Add: Plus Circle
- Remove: X Circle
- Reorder: Grip Vertical

---

## Accessibility

- All interactive elements meet 44px minimum touch target
- Form inputs include visible labels (not just placeholders)
- Canvas preview includes alt text describing current state
- Keyboard shortcuts for common actions (Space = play/pause, R = render)
- Focus indicators on all interactive elements (2px outline)
- Status announcements for screen readers during rendering

---

## Images

**No hero images required** - this is a functional tool, not a marketing page.

**Asset Thumbnails**: 40px × 40px for uploaded files in list view
**Preview Area**: Dynamically rendered canvas content, no static images needed
**Icon Set**: Use Lucide icons throughout, no custom illustrations