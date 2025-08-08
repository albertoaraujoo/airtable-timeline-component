import type { TimelineItem } from '../types/timeline';
import { parseISO, isAfter, isEqual } from 'date-fns';

export interface AssignedItem extends TimelineItem {
  laneIndex: number;
}

/**
 * Assigns timeline items to lanes in a compact, space-efficient way.
 * Items that don't overlap can share the same lane.
 */
export function assignLanes(items: TimelineItem[]): AssignedItem[] {
  // Sort items by start date, then by end date
  const sortedItems = [...items].sort((a, b) => {
    const startComparison = parseISO(a.start).getTime() - parseISO(b.start).getTime();
    if (startComparison !== 0) return startComparison;
    return parseISO(a.end).getTime() - parseISO(b.end).getTime();
  });

  const lanes: AssignedItem[][] = [];
  const result: AssignedItem[] = [];

  for (const item of sortedItems) {
    const itemStart = parseISO(item.start);
    
    let assignedLane = -1;
    
    // Find the first available lane
    for (let laneIndex = 0; laneIndex < lanes.length; laneIndex++) {
      const lane = lanes[laneIndex];
      const lastItemInLane = lane[lane.length - 1];
      
      if (lastItemInLane) {
        const lastItemEnd = parseISO(lastItemInLane.end);
        
        // Check if this item can fit in this lane (no overlap)
        // Allow items to be placed if they start after the previous item ends
        if (isAfter(itemStart, lastItemEnd) || isEqual(itemStart, lastItemEnd)) {
          assignedLane = laneIndex;
          break;
        }
      } else {
        // Empty lane, we can use it
        assignedLane = laneIndex;
        break;
      }
    }
    
    // If no existing lane is available, create a new one
    if (assignedLane === -1) {
      assignedLane = lanes.length;
      lanes.push([]);
    }
    
    const assignedItem: AssignedItem = {
      ...item,
      laneIndex: assignedLane
    };
    
    lanes[assignedLane].push(assignedItem);
    result.push(assignedItem);
  }
  
  return result;
}

/**
 * Groups assigned items by their lane index
 */
export function groupItemsByLane(assignedItems: AssignedItem[]): AssignedItem[][] {
  const maxLanes = Math.max(...assignedItems.map(item => item.laneIndex)) + 1;
  const lanes: AssignedItem[][] = Array.from({ length: maxLanes }, () => []);
  
  assignedItems.forEach(item => {
    lanes[item.laneIndex].push(item);
  });
  
  return lanes;
}

/**
 * Calculates the position and width of an item within the timeline
 */
export function calculateItemPosition(
  item: TimelineItem,
  timelineStart: Date,
  timelineEnd: Date,
  containerWidth: number
): { left: number; width: number } {
  const itemStart = parseISO(item.start);
  const itemEnd = parseISO(item.end);
  
  const totalDuration = timelineEnd.getTime() - timelineStart.getTime();
  const itemStartOffset = itemStart.getTime() - timelineStart.getTime();
  const itemDuration = itemEnd.getTime() - itemStart.getTime();
  
  const left = (itemStartOffset / totalDuration) * containerWidth;
  const width = (itemDuration / totalDuration) * containerWidth;
  
  return {
    left: Math.max(0, left),
    width: Math.max(1, width) // Ensure minimum width of 1px
  };
}
