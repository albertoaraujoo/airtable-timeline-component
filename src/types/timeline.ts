export interface TimelineItem {
  id: string;
  name: string;
  start: string; // YYYY-MM-DD format
  end: string; // YYYY-MM-DD format
  color?: string;
}

export interface Lane {
  items: TimelineItem[];
}

export interface TimelineProps {
  items: TimelineItem[];
  startDate?: Date;
  endDate?: Date;
  onItemChange?: (item: TimelineItem) => void;
  onItemDelete?: (itemId: string) => void;
  className?: string;
}

export interface DragState {
  isDragging: boolean;
  draggedItem: TimelineItem | null;
  dragStartX: number;
  initialDate: Date;
}

export interface ZoomLevel {
  scale: number;
  label: string;
  dayWidth: number;
}
