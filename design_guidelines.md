# ClickUp Clone Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern productivity tools like ClickUp, Linear, and Notion. This project management application requires a clean, professional interface that prioritizes functionality while maintaining visual appeal.

## Core Design Elements

### Color Palette
**Primary Colors:**
- Light mode: 220 85% 15% (deep navy blue)
- Dark mode: 220 20% 85% (light blue-gray)

**Background Colors:**
- Light mode: 220 15% 98% (very light gray-blue)
- Dark mode: 220 15% 8% (dark navy)

**Accent Colors:**
- Success: 142 70% 45% (green for completed tasks)
- Warning: 38 85% 55% (orange for in-progress)
- Danger: 0 75% 55% (red for urgent/overdue)

### Typography
- **Primary Font**: Inter (Google Fonts)
- **Headings**: 600-700 weight
- **Body Text**: 400-500 weight
- **Code/Labels**: 500 weight, slightly smaller sizes

### Layout System
**Spacing Units**: Consistent use of Tailwind units 2, 4, 6, 8, 12, 16
- Micro spacing: p-2, m-2
- Standard spacing: p-4, m-4, gap-4
- Section spacing: p-6, p-8
- Major layout spacing: p-12, p-16

### Component Library

**Navigation:**
- Collapsible sidebar with workspace switcher
- Breadcrumb navigation for deep project structures
- Top navigation bar with search, notifications, and user menu

**Task Management:**
- Kanban board cards with drag-and-drop
- List view with sortable columns
- Task detail modals with tabbed content
- Priority indicators using color-coded badges

**Data Displays:**
- Clean tables with hover states
- Progress bars for project completion
- Status badges with rounded corners
- Timeline views for project milestones

**Forms:**
- Floating label inputs
- Multi-select dropdowns for assignees
- Date/time pickers for due dates
- Rich text editor for task descriptions

**Overlays:**
- Slide-over panels for task details
- Modal dialogs for project creation
- Tooltip overlays for quick information
- Dropdown menus with proper z-index hierarchy

### Visual Hierarchy
- **Cards**: Subtle shadows (shadow-sm) with rounded corners (rounded-lg)
- **Interactive Elements**: Clear hover states with 100ms transitions
- **Status Indicators**: Color-coded with consistent iconography
- **Content Sections**: Clear visual separation using borders and spacing

### Key Design Principles
1. **Clarity**: Clean layouts with ample whitespace
2. **Efficiency**: Quick access to frequently used features
3. **Consistency**: Uniform spacing, typography, and interaction patterns
4. **Scalability**: Design accommodates growing project complexity
5. **Accessibility**: Proper contrast ratios and keyboard navigation

### Images
No large hero images required. Focus on:
- Small avatar images for team members (32x32, 40x40 sizes)
- File attachment thumbnails
- Project icons/logos (64x64 maximum)
- Empty state illustrations for new projects/tasks

This design system creates a professional, efficient workspace that balances ClickUp's functionality with modern design standards.