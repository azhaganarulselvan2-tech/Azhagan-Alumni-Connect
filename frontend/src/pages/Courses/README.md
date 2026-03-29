# Course Roadmap Feature Documentation

## Overview

The Course Roadmap system provides a comprehensive learning pathway management interface for both students and administrators. Students can browse curated learning paths across different departments, while admins can create, edit, and manage these roadmaps with full CRUD operations.

## Features

### For Students
- ✅ Browse learning roadmaps by department/specialization
- ✅ View 4-phase curriculum structure (Foundation → Intermediate → Advanced → Certification)
- ✅ Expand course details to see full descriptions, topics, outcomes, and prerequisites
- ✅ Access external course links (Udemy, Coursera, LinkedIn Learning, edX, etc.)
- ✅ Switch between Timeline and Carousel display modes
- ✅ View course statistics (total courses, estimated duration, phases)
- ✅ Track learning progression with visual indicators

### For Administrators
- ✅ **Create** new roadmaps with multiple phases and courses
- ✅ **Read** all existing roadmaps with search and filter capabilities
- ✅ **Update** roadmaps and individual course information
- ✅ **Delete** roadmaps with confirmation dialog
- ✅ **Duplicate** roadmaps to create variations quickly
- ✅ Manage multiple departments/specializations
- ✅ Add/remove courses per phase
- ✅ Configure course metadata (platform, duration, certificate status, etc.)
- ✅ Tab-based interface for View and Manage sections

## File Structure

```
frontend/src/pages/Courses/
├── course.jsx                          # Main page component
├── CourseCard.jsx                      # Individual course display with expand/collapse
├── CourseRoadmapDisplay.jsx            # Student-facing roadmap view
├── PhaseSection.jsx                    # Reusable phase container (timeline/carousel)
├── AdminPanel.jsx                      # Admin tab navigation and UI
├── RoadmapModal.jsx                    # Form modal for create/edit operations
├── RoadmapManagement.jsx               # Admin management list view
├── index.js                            # Barrel exports
├── styles.css                          # Additional custom styles
├── data/
│   └── course-roadmaps-data.js        # Pre-populated roadmap data
├── utils/
│   └── course-helpers.js              # Utility functions and helpers
└── components/ (structure placeholder)
    ├── forms/
    ├── layout/
    └── ui/
```

## Component Architecture

### Course Page (`course.jsx`)
**Responsibility:** Main orchestrator component handling routing, state management, and CRUD operations

**Key State:**
- `roadmaps`: Array of all roadmap objects
- `selectedRoadmapId`: Currently selected roadmap ID
- `displayMode`: "timeline" or "carousel" view
- `form`: Current form data for create/edit operations
- `showModal`: Modal visibility state
- `error`/`successMessage`: User feedback messages

**Renders:**
- Non-admin users: `CourseRoadmapDisplay` only
- Admin users: Full dashboard with `AdminPanel`, modal controls

### CourseCard (`CourseCard.jsx`)
**Responsibility:** Individual course display with expandable details

**Props:**
- `course`: Course object with metadata
- `level`: Difficulty level/phase name
- `index`: For stagger animations

**Features:**
- Click to expand course description, topics, prerequisites, outcomes
- "Start Course" button opens external link in new tab
- Animated chevron icon rotation
- Framer Motion entrance animations with stagger delays
- Platform badge with icon

### CourseRoadmapDisplay (`CourseRoadmapDisplay.jsx`)
**Responsibility:** Student-facing interface for browsing roadmaps

**Props:**
- `roadmaps`: Array of roadmap objects
- `selectedRoadmapId`: Currently selected roadmap
- `onSelectRoadmap`: Callback for selection
- `displayMode`: "timeline" or "carousel"

**Features:**
- Dropdown selector for roadmaps
- Statistics display (total courses, avg duration, phases)
- Roadmap description and metadata
- Progress indicator dots
- Completion info section

### PhaseSection (`PhaseSection.jsx`)
**Responsibility:** Reusable component displaying courses within a phase

**Props:**
- `phase`: Phase data with courses array
- `displayMode`: "timeline" or "carousel"
- `index`: For stagger animations
- `totalPhases`: For calculating layout
- `isLast`: To hide arrow on final phase

**Display Modes:**
- **Timeline:** All phases visible vertically with connecting lines
- **Carousel:** One phase at a time with navigation

### AdminPanel (`AdminPanel.jsx`)
**Responsibility:** Tab navigation and display mode selector for admins

**Props:**
- `roadmaps`: Array of roadmaps
- `selectedRoadmapId`: Current selection
- `displayMode`: Current display mode
- `onEdit`, `onDelete`, `onDuplicate`, `onCreate`: CRUD callbacks

**Tabs:**
- View Roadmaps (with display mode selector)
- Manage Roadmaps (list management interface)

### RoadmapModal (`RoadmapModal.jsx`)
**Responsibility:** Form for creating and editing roadmaps

**Props:**
- `isOpen`: Modal visibility
- `roadmap`: Roadmap to edit (null for create)
- `onClose`: Close handler
- `onSave`: Submit handler

**Features:**
- Multi-phase form sections
- Expandable phase sections
- Course input rows with platform selector
- Add/remove course buttons
- Form validation with error display
- Full responsiveness

### RoadmapManagement (`RoadmapManagement.jsx`)
**Responsibility:** Admin list view of all roadmaps

**Features:**
- Search by department name
- Display roadmap statistics (courses, phases, difficulty)
- Phase badges with colors
- Dropdown action menu (Edit, Duplicate, Delete)
- Delete confirmation dialog
- Empty state messaging

## Data Structure

### Roadmap Object
```javascript
{
  id: "roadmap-cse",
  departmentName: "Computer Science Engineering",
  shortDescription: "Master core CS concepts...",
  totalDuration: "12-16 months",
  difficultyLevel: "Beginner to Advanced",
  targetAudience: "CS Students",
  phases: [
    {
      phaseNumber: 1,
      phaseName: "Foundation",
      description: "...",
      courses: [/* ... */]
    },
    // ... phases 2-4
  ],
  createdAt: "2024-01-01T00:00:00Z",
  updatedAt: "2024-01-01T00:00:00Z"
}
```

### Course Object
```javascript
{
  name: "Introduction to Programming with Python",
  link: "https://www.udemy.com/course/python-programming",
  platform: "Udemy",
  duration: "8 weeks",
  difficulty: "Beginner",
  description: "Learn Python basics...",
  topics: ["Python", "Variables", "Loops", "Functions"],
  prerequisites: "None",
  outcomes: ["Write basic Python programs"],
  hasCertificate: true
}
```

## Pre-populated Data

The system comes with 4 pre-configured roadmaps:

1. **Computer Science Engineering** (40 courses)
   - Foundation, Intermediate, Advanced, Certification phases
   - Covers: Python, Data Structures, Web Dev, Databases, Git, OOP, Algorithms

2. **Information Technology** (40 courses)
   - IT Fundamentals to Enterprise Architecture
   - Covers: Networking, Systems Admin, Security, Cloud, ITIL

3. **Electronics & Communication** (40 courses)
   - Basic Electronics to Advanced VLSI Design
   - Covers: Digital Logic, Microcontrollers, IoT, RF, FPGA

4. **Mechanical Engineering** (40 courses)
   - CAD Fundamentals to Professional Engineering
   - Covers: SolidWorks, FEA, CFD, Thermal Analysis, Optimization

## Utility Functions

Located in `course-helpers.js`:

- `getPlatformIcon(platform)` - Get icon component for platform
- `getPlatformColor(platform)` - Get badge color class
- `isValidCourseURL(url)` - Validate course URL
- `parseDurationToWeeks(duration)` - Convert duration string to weeks
- `calculateRoadmapDurationWeeks(phases)` - Total roadmap duration
- `formatWeeksToDuration(weeks)` - Format weeks to readable string
- `getDifficultyColor(difficulty)` - Get color for difficulty level
- `getPhaseColorConfig(phaseNumber)` - Get phase-specific colors
- `searchCourses(courses, keyword)` - Search courses by keyword
- `validateRoadmap(roadmap)` - Full roadmap validation
- `duplicateRoadmap(roadmap)` - Create roadmap copy
- `exportRoadmapAsCSV(roadmap)` - Export to CSV format
- `downloadFile(content, filename, type)` - Trigger file download

## Styling

### Color System
Follows the Alumni Connect standard Oklahoma color system:
- **Phase 1:** Error (Red) - Foundation
- **Phase 2:** Warning (Orange) - Intermediate
- **Phase 3:** Accent (Cyan) - Advanced
- **Phase 4:** Success (Green) - Certification

### Animation Effects
- **Entrance:** Fade + Scale with 0.3s duration
- **Stagger:** 0.05s between items
- **Expand/Collapse:** Smooth height transitions (0.3s)
- **Hover:** Subtle translate and shadow effects

## Role-Based Access

### Student View (Non-admins)
- Roadmap browser and selector
- Course detail expansion
- Display mode switching (Timeline/Carousel)
- External link access
- No management functionality

### Admin View (role === "admin")
- Full feature set (Create, Read, Update, Delete)
- Manage tab with search and filters
- Modal forms for CRUD operations
- Duplicate and delete options
- Confirmation dialogs

## Integration Points

### Authentication
Uses `useAuth()` hook from `AuthContext` to check user role:
```javascript
const { user, role } = useAuth();
if (role !== "admin") {
  // Show student view
}
```

### Theme
Uses `useTheme()` hook for theme support:
```javascript
const { currentTheme } = useTheme();
```

### Backend Integration (Future)
The `fetchRoadmaps()` function has a TODO placeholder:
```javascript
// TODO: Replace with actual API call
const response = await fetch(`${API_URL}/api/roadmaps`);
const data = await response.json();
setRoadmaps(data);
```

## Validation Rules

1. **Roadmap Name:** Required, non-empty string
2. **Courses:** At least one course required across all phases
3. **Course Name:** Required per course
4. **Course URL:** Must be valid URL format
5. **Platform:** Must be selected from list
6. **Duration:** Numeric value with unit (weeks/months)

## Future Enhancements

- [ ] Tree view display mode for hierarchical visualization
- [ ] Course completion tracking for users
- [ ] Wishlist/bookmark functionality
- [ ] Course recommendations based on user progress
- [ ] Earning badges/certifications
- [ ] Course ratings and reviews
- [ ] User progress dashboard
- [ ] Email notifications for roadmap updates
- [ ] Export to PDF with custom styling
- [ ] Import roadmaps from external sources
- [ ] Multi-language support
- [ ] Accessibility audit and improvements

## Performance Considerations

1. **Memoization:** Components use React.memo for optimization
2. **Lazy Loading:** Modal opens only when needed
3. **Animation Throttling:** Framer Motion handles GPU acceleration
4. **List Virtualization:** Consider for large roadmap lists
5. **Image Optimization:** Platform icons are inline SVG (no external files)

## Browser Support

- Chrome/Edge: Latest versions
- Firefox: Latest versions
- Safari: Latest versions
- Mobile browsers: iOS Safari, Chrome Mobile

## Accessibility

- Semantic HTML5 elements
- ARIA labels on buttons and form fields
- Keyboard navigation support
- Sufficient color contrast (WCAG AA)
- Focus indicators visible
- Modal focus trap implemented

## Troubleshooting

### Modal not opening
- Verify `showModal` state is updating
- Check if `handleOpenModal` is being called correctly

### Courses not displaying
- Ensure roadmap has courses in phases array
- Check browser console for data structure issues

### Animations not smooth
- Enable GPU acceleration in browser settings
- Verify Framer Motion is properly installed

### Styles not applying
- Import CSS file in component
- Check Tailwind CSS compilation
- Verify DaisyUI theme is configured

## Contributing

When adding new features:
1. Follow existing component structure
2. Use DaisyUI components when available
3. Add Framer Motion animations for entrance/exit
4. Include helper functions in `course-helpers.js`
5. Update README with new features
6. Test on mobile and desktop

## License

Same as Alumni Connect project.
