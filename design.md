# AF Clinical Decision Support Tool - Visual Design System

## Design Philosophy

### Clinical Aesthetic Principles
- **Professional Medical Environment**: Clean, sterile aesthetic appropriate for clinical settings
- **High Contrast & Readability**: Ensuring clear visibility under various lighting conditions in hospitals/clinics
- **Calming Color Palette**: Reducing clinical anxiety while maintaining professional authority
- **Evidence-Based Visual Hierarchy**: Guiding clinical decision-making through clear information architecture

### Color Palette

#### Primary Colors (Medical Grade)
- **Clinical Blue**: `#2563eb` (Primary actions, key decision points)
- **Medical Teal**: `#0891b2` (Secondary actions, supportive information)
- **Diagnostic Gray**: `#64748b` (Neutral elements, borders, text)
- **Background White**: `#ffffff` (Clean clinical background)

#### Risk Stratification Colors (Standardized Medical)
- **Low Risk Green**: `#059669` (CHA₂DS₂-VA score 0-1, HAS-BLED 0-1)
- **Moderate Risk Amber**: `#d97706` (CHA₂DS₂-VA score 2-3, HAS-BLED 2-3)
- **High Risk Red**: `#dc2626` (CHA₂DS₂-VA score ≥4, HAS-BLED ≥4)
- **Critical Alert Red**: `#b91c1c` (Hemodynamically unstable, emergency protocols)

#### Interactive Element Colors
- **Hover Blue**: `#1d4ed8` (Interactive elements on hover)
- **Active Teal**: `#0e7490` (Active/selected states)
- **Disabled Gray**: `#94a3b8` (Non-interactive/disabled elements)
- **Success Green**: `#10b981` (Completed actions, positive outcomes)

### Typography

#### Primary Typeface: Inter (Clinical Sans-Serif)
- **Display/Headers**: Inter Bold (700) - Clear hierarchy for clinical sections
- **Body Text**: Inter Regular (400) - High readability for clinical content
- **Emphasis**: Inter Medium (500) - Important clinical information
- **Data/Numbers**: Inter Tabular Numbers - Consistent alignment for scores

#### Font Sizing Scale (Optimized for Clinical Viewing)
- **H1 Headers**: 2.5rem (40px) - Main section titles
- **H2 Headers**: 2rem (32px) - Subsection headers
- **H3 Headers**: 1.5rem (24px) - Component titles
- **Body Text**: 1rem (16px) - Standard clinical content
- **Small Text**: 0.875rem (14px) - Tooltips, references
- **Data Display**: 1.125rem (18px) - Risk scores, calculations

### Visual Language

#### Clinical Iconography
- **Medical Symbols**: Standard medical iconography (heart, ECG, stethoscope)
- **Risk Indicators**: Geometric shapes for risk levels (circles, triangles, squares)
- **Decision Arrows**: Clean, directional flow indicators
- **Status Indicators**: Checkmarks, warning symbols, information icons

#### Layout Principles
- **Grid-Based Alignment**: 12-column responsive grid for clinical workstations
- **Generous Whitespace**: Reducing cognitive load in complex clinical decisions
- **Consistent Spacing**: 8px base unit for predictable visual rhythm
- **Card-Based Components**: Grouping related clinical information
- **Progressive Disclosure**: Layering complexity to prevent information overload

## Visual Effects & Styling

### Interactive Elements

#### Decision Node Styling
- **Default State**: Clean white cards with subtle border (`border: 1px solid #e2e8f0`)
- **Hover Effect**: Soft shadow elevation (`box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1)`)
- **Selected State**: Blue border with light blue background (`border-color: #2563eb`, `background: #eff6ff`)
- **Transition**: Smooth 200ms transitions for all state changes

#### Button Styling
- **Primary Buttons**: Clinical blue background, white text, rounded corners (8px)
- **Secondary Buttons**: White background, blue border and text
- **Risk Assessment Buttons**: Color-coded based on risk level (green/amber/red)
- **Hover Effects**: Subtle scale transform (1.02x) with deeper color

#### Calculator Interface
- **Input Fields**: Clean white background, gray border, focused blue border
- **Score Display**: Large, bold numbers with color-coded risk background
- **Real-time Updates**: Smooth number transitions with brief highlight effect
- **Validation**: Green checkmark for valid inputs, red warning for invalid

### Animation & Motion

#### Clinical Workflow Animations
- **Page Transitions**: Smooth slide transitions between decision steps (300ms)
- **Progress Indicators**: Animated progress bar showing clinical pathway completion
- **Loading States**: Subtle pulse animation for data processing
- **Success Feedback**: Brief green highlight for completed clinical actions

#### Interactive Feedback
- **Hover Responses**: Immediate visual feedback for all clickable elements
- **Click Confirmation**: Brief scale-down effect (0.98x) on click
- **Data Updates**: Smooth number counting animations for risk scores
- **State Changes**: Fade transitions between different clinical states

### Header & Navigation Effects

#### Clinical Navigation Bar
- **Fixed Position**: Always visible during clinical decision-making
- **Breadcrumb Trail**: Clear pathway navigation with clickable segments
- **Progress Indicator**: Visual completion status for current patient workup
- **Emergency Shortcut**: Always-visible button for unstable patient protocols

#### Section Transitions
- **Smooth Scrolling**: Between clinical decision sections
- **Section Highlighting**: Subtle background color changes for different phases
- **Sticky Headers**: Section headers remain visible during scrolling
- **Back-to-Top**: Smooth return to navigation for long clinical workflows

### Data Visualization

#### Risk Score Displays
- **Gauge-Style Indicators**: Circular progress indicators for risk scores
- **Color-Coded Bars**: Horizontal bars showing risk level progression
- **Comparative Charts**: Side-by-side risk comparisons (stroke vs bleeding)
- **Trend Indicators**: Arrows showing risk changes over time

#### Clinical Decision Trees
- **Flowchart Styling**: Clean lines, rounded corners, consistent spacing
- **Decision Diamonds**: Standard flowchart symbols for clinical decisions
- **Pathway Highlighting**: Active pathway highlighted, inactive paths dimmed
- **Connector Arrows**: Smooth curves showing clinical decision flow

### Responsive Design Elements

#### Clinical Workstation Optimization
- **High-Resolution Support**: Crisp display on medical-grade monitors
- **Tablet Compatibility**: Touch-friendly interface for bedside use
- **Keyboard Navigation**: Full accessibility for clinical efficiency
- **Print Optimization**: Clean clinical summary printing

#### Mobile Considerations
- **Simplified Navigation**: Collapsible menu for smaller screens
- **Touch Targets**: Minimum 44px touch targets for clinical gloves
- **Swipe Gestures**: Intuitive navigation between clinical steps
- **Landscape Priority**: Optimized for tablet landscape orientation

### Accessibility & Clinical Usability

#### Medical Environment Considerations
- **High Contrast Mode**: Enhanced visibility in bright clinical lighting
- **Color-Blind Support**: Pattern and texture alternatives to color coding
- **Font Scaling**: Support for clinical user preferences
- **Screen Reader**: Full compatibility for accessibility compliance

#### Clinical Workflow Integration
- **Quick Access**: Keyboard shortcuts for common clinical actions
- **Context Preservation**: Maintaining state during clinical interruptions
- **Error Prevention**: Clear validation and confirmation dialogs
- **Emergency Protocols**: Always-accessible critical decision paths

This design system ensures a professional, clinically-appropriate interface that enhances rather than complicates the complex process of AF management decision-making while maintaining the highest standards of medical software usability.