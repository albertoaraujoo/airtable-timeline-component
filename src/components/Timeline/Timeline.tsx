import { useState, useEffect, useMemo } from 'react';
import type { TimelineProps, ZoomLevel } from '../../types/timeline';
import { assignLanes, calculateItemPosition } from '../../utils/laneAssignment';
import { getTimelineBounds, generateDateLabels } from '../../utils/dateUtils';
import { useDragAndDrop } from '../../hooks/useDragAndDrop';
import TimelineItemComponent from '../TimelineItem';
import ZoomControls from '../ZoomControls';
import { clsx } from 'clsx';
import './Timeline.css';

const AVAILABLE_ZOOMS: ZoomLevel[] = [
  { scale: 0.5, label: 'Fit to window', dayWidth: 20 },
  { scale: 1, label: '1x', dayWidth: 40 },
  { scale: 2, label: '2x', dayWidth: 80 },
  { scale: 3, label: '3x', dayWidth: 120 }
];

interface ExtendedTimelineProps extends TimelineProps {
  onEditItem?: (item: any) => void; // Add new prop
}

export default function Timeline({
  items,
  startDate,
  endDate,
  onItemChange,
  onItemDelete,
  onEditItem,
  className
}: ExtendedTimelineProps) {
  const [zoom, setZoom] = useState<ZoomLevel>(AVAILABLE_ZOOMS[1]);
  const [containerWidth, setContainerWidth] = useState(800);

  // Calculate timeline bounds
  const timelineBounds = useMemo(() => {
    if (startDate && endDate) {
      return { start: startDate, end: endDate };
    }
    return getTimelineBounds(items);
  }, [items, startDate, endDate]);

  // Calculate timeline width based on zoom
  const timelineWidth = useMemo(() => {
    const totalDays = Math.ceil((timelineBounds.end.getTime() - timelineBounds.start.getTime()) / (1000 * 60 * 60 * 24));
    return Math.max(totalDays * zoom.dayWidth, containerWidth);
  }, [timelineBounds, zoom.dayWidth, containerWidth]);

  // Assign items to lanes
  const assignedItems = useMemo(() => {
    return assignLanes(items);
  }, [items]);

  // Calculate maximum number of lanes needed
  const maxLanes = useMemo(() => {
    return Math.max(...assignedItems.map(item => item.laneIndex)) + 1;
  }, [assignedItems]);

  // Generate date labels
  const dateLabels = useMemo(() => {
    return generateDateLabels(timelineBounds.start, timelineBounds.end, zoom.dayWidth);
  }, [timelineBounds, zoom.dayWidth]);

  // Drag and drop functionality
  const {
    dragState,
    handleDragStart,
    handleDragEnd,
    handleDrop,
    handleDragOver
  } = useDragAndDrop({
    onItemChange,
    timelineStart: timelineBounds.start,
    timelineEnd: timelineBounds.end,
    containerWidth: timelineWidth
  });

  // Update container width on resize
  useEffect(() => {
    const handleResize = () => {
      const container = document.querySelector('.timeline-container');
      if (container) {
        setContainerWidth(container.clientWidth);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const timelineHeight = maxLanes * 45 + 16; // 45px per lane + padding

  return (
    <div className={clsx('timeline-wrapper', className)}>
      <ZoomControls
        currentZoom={zoom}
        onZoomChange={setZoom}
        availableZooms={AVAILABLE_ZOOMS}
      />
      
      <div className="timeline-container">
        {/* Date header */}
        <div className="timeline-header" style={{ width: timelineWidth }}>
          {dateLabels.map((label, index) => (
            <div
              key={index}
              className="timeline-date-label"
              style={{ left: `${(label.position * timelineWidth) / 100}px` }}
            >
              {label.label}
            </div>
          ))}
        </div>

        {/* Timeline content area */}
        <div
          className="timeline-content"
          style={{
            width: timelineWidth,
            height: timelineHeight
          }}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          {/* Lane backgrounds */}
          {Array.from({ length: maxLanes }, (_, index) => (
            <div
              key={index}
              className="timeline-lane"
              style={{
                top: `${index * 45 + 8}px`,
                width: timelineWidth
              }}
            />
          ))}

          {/* Timeline items */}
          {assignedItems.map((item) => {
            const position = calculateItemPosition(
              item,
              timelineBounds.start,
              timelineBounds.end,
              timelineWidth
            );

            return (
              <TimelineItemComponent
                key={item.id}
                item={item}
                position={position}
                laneIndex={item.laneIndex}
                isDragging={dragState.draggedItem?.id === item.id}
                onDragStart={handleDragStart}
                onItemChange={onItemChange}
                onItemDelete={onItemDelete}
                onEditItem={onEditItem}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
