# Airtable Timeline Component

A modern, responsive timeline component built with React, TypeScript, and Vite. Features drag-and-drop functionality, zoom controls, and intelligent lane assignment for optimal space utilization.

##  Features

- **Compact Lane Assignment**: Automatically arranges timeline items in horizontal lanes for space-efficient visualization
- **Drag & Drop**: Full drag-and-drop support to adjust item start and end dates
- **Zoom Controls**: Multiple zoom levels from fit-to-window to detailed view
- **Inline Editing**: Double-click item names to edit them inline
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **TypeScript**: Fully typed for better development experience
- **Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation
- **Modern Architecture**: Clean, maintainable code split into focused components

##  Technology Stack

- **React 18** - Modern React with functional components and hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server
- **date-fns** - Modern date manipulation library
- **clsx** - Utility for conditional CSS classes
- **CSS3** - Modern styling with custom properties and flexbox

##  Installation & Setup

1. **Clone or extract the project**
   ```bash
   cd airtable-timeline
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

##  Project Structure

```
src/
 components/           # Reusable UI components
    Timeline/        # Main timeline component
    TimelineItem/    # Individual timeline items
    ZoomControls/    # Zoom control interface
 hooks/               # Custom React hooks
    useDragAndDrop.ts
 types/               # TypeScript type definitions
    timeline.ts
 utils/               # Utility functions
    laneAssignment.ts
    dateUtils.ts
 data/                # Sample data
    timelineItems.ts
 App.tsx             # Main application component
 main.tsx            # Application entry point
```

##  What I Like About This Implementation

1. **Clean Architecture**: Components are well-separated with single responsibilities
2. **TypeScript Integration**: Full type safety throughout the application
3. **Performance**: Efficient lane assignment algorithm with O(n²) complexity in worst case
4. **User Experience**: Intuitive drag-and-drop with visual feedback
5. **Accessibility**: Proper ARIA labels, keyboard navigation, and focus management
6. **Responsive**: Works great across all device sizes
7. **Maintainability**: Code is well-documented and easy to extend

##  What I Would Change If Doing It Again

1. **Virtual Scrolling**: For very large datasets (1000+ items), implement virtual scrolling
2. **WebWorkers**: Move lane assignment calculations to a web worker for better performance
3. **Animation Library**: Use Framer Motion or similar for smoother animations
4. **State Management**: For complex applications, consider Zustand or Redux Toolkit
5. **Testing**: Add comprehensive unit tests with Jest and React Testing Library
6. **Internationalization**: Add i18n support for multiple languages
7. **Themes**: Implement a theming system for customizable appearance

##  Design Decisions
**Note:** For the design decisions and brainstorming, I used AI assistance to help generate and refine ideas for the architecture and features of this project.

### Lane Assignment Algorithm
- **Inspiration**: Based on interval scheduling algorithms from computer science
- **Approach**: Greedy algorithm that assigns items to the first available lane
- **Optimization**: Items are sorted by start date for optimal lane utilization
- **Flexibility**: Allows slight overlap tolerance for better visual presentation



### Drag & Drop Implementation
- **Native HTML5 API**: Uses browser's built-in drag-and-drop for accessibility
- **Visual Feedback**: Items provide clear visual cues during dragging
- **Constraint Handling**: Automatically clamps dates to timeline boundaries
- **Precision**: Snaps to day boundaries for consistent behavior

### Component Architecture
- **Composition**: Small, focused components that can be easily tested
- **Hooks**: Custom hooks encapsulate complex logic for reusability
- **Props Interface**: Clean, well-defined props for component communication
- **CSS Modules**: Component-scoped styles prevent style conflicts

##  How I Would Test This

### Unit Tests
```typescript
// Example test cases
describe('Lane Assignment', () => {
  it('should assign non-overlapping items to the same lane')
  it('should create new lanes for overlapping items')
  it('should handle edge cases like same-day items')
})

describe('Drag and Drop', () => {
  it('should update item dates when dropped')
  it('should respect timeline boundaries')
  it('should maintain item duration during drag')
})
```

### Integration Tests
- Timeline rendering with sample data
- Zoom functionality across different levels
- Responsive behavior on various screen sizes
- Keyboard navigation and accessibility

### E2E Tests
- Complete user workflows with Playwright or Cypress
- Cross-browser compatibility testing
- Performance testing with large datasets
- Mobile device testing

##  Usage Examples

### Basic Timeline
```tsx
import Timeline from './components/Timeline';

<Timeline
  items={timelineItems}
  onItemChange={handleItemChange}
  onItemDelete={handleItemDelete}
/>
```

### Custom Date Range
```tsx
<Timeline
  items={timelineItems}
  startDate={new Date('2025-08-01')}
  endDate={new Date('2025-09-30')}
  onItemChange={handleItemChange}
/>
```

### Read-Only Timeline
```tsx
<Timeline
  items={timelineItems}
  // Omit onItemChange and onItemDelete for read-only mode
/>
```

##  Performance Considerations

- **Lane Assignment**: O(n²) complexity, optimized for typical use cases (< 100 items)
- **Rendering**: React.memo used for expensive timeline items
- **Calculations**: Heavy computations memoized with useMemo
- **Scrolling**: Efficient horizontal scrolling with native browser support

##  Browser Support

- Chrome 88+
- Firefox 85+
- Safari 14+
- Edge 88+

##  License

MIT License - feel free to use this code in your projects!

##  Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

---

Built with  using React, TypeScript, and modern web development practices.
