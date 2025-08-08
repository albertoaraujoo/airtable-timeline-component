import { useState, useCallback } from 'react';
import type { TimelineItem, DragState } from '../types/timeline';
import { parseISO, differenceInDays } from 'date-fns';
import { formatDateToString, clampDate } from '../utils/dateUtils';

interface UseDragAndDropProps {
  onItemChange?: (item: TimelineItem) => void;
  timelineStart: Date;
  timelineEnd: Date;
  containerWidth: number;
}

export function useDragAndDrop({ 
  onItemChange, 
  timelineStart, 
  timelineEnd, 
  containerWidth 
}: UseDragAndDropProps) {
  const [dragState, setDragState] = useState<DragState>({
    isDragging: false,
    draggedItem: null,
    dragStartX: 0,
    initialDate: new Date()
  });

  const handleDragStart = useCallback((
    event: React.DragEvent<HTMLDivElement>,
    item: TimelineItem
  ) => {
    const initialDate = parseISO(item.start);
    setDragState({
      isDragging: true,
      draggedItem: item,
      dragStartX: event.clientX,
      initialDate
    });
    
    // Set drag data for accessibility
    event.dataTransfer.setData('text/plain', item.id);
    event.dataTransfer.effectAllowed = 'move';
  }, []);

  const handleDragEnd = useCallback(() => {
    setDragState({
      isDragging: false,
      draggedItem: null,
      dragStartX: 0,
      initialDate: new Date()
    });
  }, []);

  const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    
    if (!dragState.draggedItem || !onItemChange) {
      handleDragEnd();
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const dropX = event.clientX - rect.left;
    const deltaX = dropX - (dragState.dragStartX - rect.left);
    
    // Calculate new start date based on pixel movement
    const totalDays = differenceInDays(timelineEnd, timelineStart);
    const pixelsPerDay = containerWidth / totalDays;
    const daysDelta = Math.round(deltaX / pixelsPerDay);
    
    // Calculate new dates
    const originalStart = parseISO(dragState.draggedItem.start);
    const originalEnd = parseISO(dragState.draggedItem.end);
    const duration = differenceInDays(originalEnd, originalStart);
    
    const newStart = new Date(originalStart);
    newStart.setDate(newStart.getDate() + daysDelta);
    
    const newEnd = new Date(newStart);
    newEnd.setDate(newEnd.getDate() + duration);
    
    // Clamp dates to timeline bounds
    const clampedStart = clampDate(newStart, timelineStart, timelineEnd);
    const clampedEnd = clampDate(newEnd, timelineStart, timelineEnd);
    
    // Update the item
    const updatedItem: TimelineItem = {
      ...dragState.draggedItem,
      start: formatDateToString(clampedStart),
      end: formatDateToString(clampedEnd)
    };
    
    onItemChange(updatedItem);
    handleDragEnd();
  }, [dragState, onItemChange, timelineStart, timelineEnd, containerWidth, handleDragEnd]);

  const handleDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  return {
    dragState,
    handleDragStart,
    handleDragEnd,
    handleDrop,
    handleDragOver
  };
}
