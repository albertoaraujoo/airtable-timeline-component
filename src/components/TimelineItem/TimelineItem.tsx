import { useState } from 'react';
import type { TimelineItem as TimelineItemType } from '../../types/timeline';
import { formatDateForDisplay } from '../../utils/dateUtils';
import { clsx } from 'clsx';
import './TimelineItem.css';

interface TimelineItemProps {
  item: TimelineItemType;
  position: { left: number; width: number };
  laneIndex: number;
  isDragging?: boolean;
  onDragStart?: (event: React.DragEvent<HTMLDivElement>, item: TimelineItemType) => void;
  onItemChange?: (item: TimelineItemType) => void;
  onItemDelete?: (itemId: string) => void;
  onEditItem?: (item: TimelineItemType) => void; // New prop for opening edit modal
}

export default function TimelineItem({
  item,
  position,
  laneIndex,
  isDragging = false,
  onDragStart,
  onItemChange,
  onItemDelete,
  onEditItem
}: TimelineItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(item.name);

  const handleNameEdit = (event: React.MouseEvent) => {
    event.stopPropagation();
    setIsEditing(true);
  };

  const handleNameSave = () => {
    if (onItemChange && editedName.trim() !== item.name) {
      onItemChange({
        ...item,
        name: editedName.trim() || item.name
      });
    }
    setIsEditing(false);
  };

  const handleNameCancel = () => {
    setEditedName(item.name);
    setIsEditing(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      handleNameSave();
    } else if (event.key === 'Escape') {
      handleNameCancel();
    }
  };

  const handleDelete = (event: React.MouseEvent) => {
    event.stopPropagation();
    if (onItemDelete) {
      onItemDelete(item.id);
    }
  };

  const handleEdit = (event: React.MouseEvent) => {
    event.stopPropagation();
    if (onEditItem) {
      onEditItem(item);
    }
  };

  const handleDoubleClick = (event: React.MouseEvent) => {
    event.stopPropagation();
    if (onEditItem) {
      onEditItem(item);
    }
  };

  const style: React.CSSProperties = {
    left: `${position.left}px`,
    width: `${Math.max(position.width, 100)}px`, // Minimum width for readability
    top: `${laneIndex * 45 + 8}px`,
    backgroundColor: item.color || '#3b82f6',
  };

  return (
    <div
      className={clsx('timeline-item', {
        'timeline-item--dragging': isDragging,
        'timeline-item--editing': isEditing
      })}
      style={style}
      draggable={!isEditing}
      onDragStart={(e) => onDragStart?.(e, item)}
      onDoubleClick={handleDoubleClick}
      title={`${item.name} (${formatDateForDisplay(item.start)} - ${formatDateForDisplay(item.end)})
Double-click to edit  Drag to move`}
    >
      <div className="timeline-item__content">
        {isEditing ? (
          <input
            type="text"
            className="timeline-item__name-input"
            value={editedName}
            onChange={(e) => setEditedName(e.target.value)}
            onBlur={handleNameSave}
            onKeyDown={handleKeyDown}
            autoFocus
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <div className="timeline-item__name" onClick={handleNameEdit}>
            {item.name}
          </div>
        )}
        
        <div className="timeline-item__dates">
          {formatDateForDisplay(item.start)} - {formatDateForDisplay(item.end)}
        </div>
      </div>
      
      <div className="timeline-item__actions">
        {onEditItem && (
          <button
            className="timeline-item__edit"
            onClick={handleEdit}
            aria-label={`Edit ${item.name}`}
            title="Edit task"
          >
            
          </button>
        )}
        {onItemDelete && (
          <button
            className="timeline-item__delete"
            onClick={handleDelete}
            aria-label={`Delete ${item.name}`}
            title="Delete task"
          >
            
          </button>
        )}
      </div>
    </div>
  );
}
