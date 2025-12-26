# AF Clinical Decision Support Tool - Project Outline

## File Structure Overview

### Core Application Files
```
/mnt/okcomputer/output/
├── index.html                 # Main application entry point
├── main.js                   # Core JavaScript functionality
├── resources/                # Static assets and media
│   ├── hero-medical.jpg      # Professional medical hero image
│   ├── cardiology-bg.jpg     # Background for cardiology context
│   ├── ecg-rhythm.png        # ECG pattern illustrations
│   └── guideline-icons/      # Medical iconography
├── interaction.md            # Interaction design documentation
├── design.md                 # Visual design system
└── outline.md               # This project outline
```

## Page Structure & Content Organization

### 1. index.html - Main Clinical Decision Support Interface

#### Header Section
- **Clinical Navigation Bar**: Fixed header with app title, emergency shortcut, progress indicator
- **Breadcrumb Navigation**: Current pathway location with clickable segments
- **Patient Context**: Anonymous patient identifier and current step indicator

#### Main Content Areas

##### Left Panel: Interactive Decision Tree (30% width)
- **Clinical Presentation Entry**: Symptom selection buttons with medical icons
- **AF Classification Tree**: Clickable decision nodes for AF type determination
- **ABC Pathway Navigator**: Three-pillar structure with expandable sections
- **Progress Tracker**: Visual completion status for current patient workup

##### Center Panel: Primary Workflow Area (45% width)
- **Dynamic Content Display**: Context-sensitive forms and calculators
- **Risk Stratification Calculators**: 
  - CHA₂DS₂-VA Score Calculator (real-time scoring)
  - HAS-BLED Score Calculator (bleeding risk assessment)
- **Interactive Decision Flowcharts**: Clickable pathway navigation
- **Investigation Recommendations**: Dynamic checklist generation
- **Management Strategy Display**: Evidence-based treatment recommendations

##### Right Panel: Clinical Information & Guidelines (25% width)
- **Evidence Tooltips**: Hover-over guideline references and explanations
- **Clinical Pearls**: Context-sensitive clinical insights
- **Drug Reference**: Quick access to medication information
- **Emergency Protocols**: Always-visible critical decision shortcuts

#### Interactive Components Detail

##### 1. Clinical Presentation Module
- **Symptom Selector**: Grid of clickable symptom cards with medical icons
- **Hemodynamic Status**: Critical stability assessment with color coding
- **Duration Input**: Time since symptom onset with validation

##### 2. Diagnosis Confirmation
- **ECG Criteria Checker**: Interactive checklist for AF diagnosis
- **Duration Validation**: ≥30 seconds requirement with timer
- **Source Attribution**: ECG, telemetry, wearable, or device confirmation

##### 3. AF Classification System
- **Decision Tree Navigation**: Clickable branching for AF types
- **Temporal Definitions**: ESC guideline-based classification
- **Visual Pathway Mapping**: Clear progression through classification

##### 4. Risk Stratification Engine
- **CHA₂DS₂-VA Calculator**: 
  - Interactive checkboxes for each risk factor
  - Real-time score calculation and interpretation
  - Treatment recommendation based on score
- **HAS-BLED Calculator**:
  - Point-and-click risk factor selection
  - Bleeding risk interpretation with color coding
  - Risk mitigation strategies popup

##### 5. ABC Pathway Integration
- **A - Anticoagulation Module**:
  - DOAC vs VKA decision matrix
  - Contraindication checker
  - Peri-procedural anticoagulation planning
- **B - Symptom Control Module**:
  - Rate vs Rhythm control decision tree
  - Target heart rate selection
  - Drug selection interactive matrix
- **C - Comorbidity Management**:
  - Hypertension control targets
  - Heart failure management (SGLT2 emphasis)
  - Lifestyle factor assessment

##### 6. Special Scenarios Handler
- **Condition-Specific Modules**: Dedicated interfaces for:
  - AF with Heart Failure
  - AF with ACS
  - AF in Pregnancy
  - AF with Valvular Disease
  - Post-operative AF
  - AF with Stroke/TIA
  - AF with CKD
  - AF in Elderly/Frail patients

##### 7. Investigation Planner
- **Dynamic Checklist**: Evidence-based investigation recommendations
- **Justification Tooltips**: Rationale for each recommended test
- **Priority Indicators**: Urgency levels for different investigations
- **Cost Considerations**: Resource-appropriate recommendations

##### 8. Follow-up Scheduler
- **Surveillance Strategy**: Rhythm monitoring recommendations
- **OAC Adherence**: Monitoring and support planning
- **Risk Re-assessment**: Timing for repeat risk evaluation
- **Patient Education**: Customizable education materials

#### Footer Section
- **Guideline Attribution**: ESC/AHA/ACC/HRS guideline references
- **Version Information**: Tool version and last update date
- **Disclaimer**: Clinical decision support limitations
- **Contact Information**: Support and feedback channels

### 2. main.js - Core JavaScript Functionality

#### Application Architecture
```javascript
// Core modules structure
const AFDecisionTool = {
    navigation: {},     // Page navigation and state management
    calculators: {},  // Risk score calculators
    decisionTrees: {}, // Clinical decision pathways
    guidelines: {},   // Evidence-based recommendations
    validation: {},   // Clinical safety checks
    storage: {},      // Local storage for session persistence
    export: {}        // Summary generation and printing
};
```

#### Key Functionality Modules

##### 1. Navigation & State Management
- **Multi-step Workflow**: Progressive clinical decision navigation
- **State Persistence**: Maintaining patient context during session
- **Breadcrumb System**: Clear pathway navigation with history
- **Emergency Shortcuts**: Direct access to critical protocols

##### 2. Risk Calculator Engine
- **Real-time Calculation**: Immediate score updates with user input
- **Validation Logic**: Clinical validation of input parameters
- **Risk Interpretation**: Automatic risk level assessment
- **Recommendation Engine**: Evidence-based treatment suggestions

##### 3. Decision Tree Logic
- **Conditional Branching**: Dynamic pathway based on clinical inputs
- **Guideline Integration**: ESC/AHA/ACC/HRS recommendation mapping
- **Pathway Validation**: Ensuring clinically appropriate decision flows
- **Alternative Pathways**: Multiple valid clinical approaches

##### 4. Clinical Validation System
- **Drug Interaction Checking**: Real-time interaction alerts
- **Contraindication Monitoring**: Safety constraint enforcement
- **Dose Validation**: Appropriate dosing for special populations
- **Emergency Protocols**: Always-accessible critical care pathways

##### 5. Data Export & Summary
- **Clinical Summary Generation**: Comprehensive patient management plan
- **Print Optimization**: Clean, professional clinical summaries
- **Digital Integration**: Export to electronic health records
- **Audit Trail**: Decision logging for quality improvement

### 3. resources/ - Static Assets

#### Medical Imagery
- **Hero Images**: Professional medical photography for credibility
- **Background Elements**: Subtle medical textures and patterns
- **Clinical Diagrams**: ECG patterns, anatomical illustrations
- **Icon Library**: Medical symbols, risk indicators, pathway arrows

#### Content Resources
- **Guideline References**: Direct links to ESC/AHA/ACC/HRS sources
- **Drug Information**: Medication reference materials
- **Clinical Algorithms**: Visual flowchart components
- **Educational Materials**: Patient education templates

## Technical Implementation Strategy

### Progressive Enhancement
1. **Core Functionality**: Essential clinical decision support works without JavaScript
2. **Enhanced Interactivity**: Rich user experience with full JavaScript functionality
3. **Offline Capability**: Critical clinical information available offline
4. **Mobile Optimization**: Responsive design for tablet-based clinical use

### Clinical Safety Features
- **Input Validation**: Comprehensive clinical parameter validation
- **Error Handling**: Graceful degradation with clinical safety preserved
- **Audit Logging**: Decision tracking for clinical governance
- **Version Control**: Regular updates aligned with guideline revisions

### Performance Optimization
- **Lazy Loading**: Loading clinical modules on demand
- **Caching Strategy**: Efficient caching of guideline content and calculators
- **Responsive Images**: Optimized medical imagery for various screen sizes
- **Minimal Dependencies**: Reduced external dependencies for clinical reliability

This comprehensive structure ensures a professional, evidence-based clinical decision support tool that meets the complex needs of consultant cardiologists while maintaining the highest standards of clinical safety and usability.