import type { ZoomLevel } from '../../types/timeline';
import './ZoomControls.css';

interface ZoomControlsProps {
  currentZoom: ZoomLevel;
  onZoomChange: (zoom: ZoomLevel) => void;
  availableZooms: ZoomLevel[];
}

export default function ZoomControls({ currentZoom, onZoomChange, availableZooms }: ZoomControlsProps) {
  return (
    <div className="zoom-controls">
      <label htmlFor="zoom-select" className="zoom-label">
        Zoom:
      </label>
      <select
        id="zoom-select"
        className="zoom-select"
        value={currentZoom.scale}
        onChange={(e) => {
          const selectedZoom = availableZooms.find(
            zoom => zoom.scale === parseFloat(e.target.value)
          );
          if (selectedZoom) {
            onZoomChange(selectedZoom);
          }
        }}
      >
        {availableZooms.map((zoom) => (
          <option key={zoom.scale} value={zoom.scale}>
            {zoom.label}
          </option>
        ))}
      </select>
      <div className="zoom-buttons">
        <button
          className="zoom-button"
          onClick={() => {
            const currentIndex = availableZooms.findIndex(z => z.scale === currentZoom.scale);
            if (currentIndex > 0) {
              onZoomChange(availableZooms[currentIndex - 1]);
            }
          }}
          disabled={availableZooms[0].scale === currentZoom.scale}
          aria-label="Zoom out"
        >
          
        </button>
        <button
          className="zoom-button"
          onClick={() => {
            const currentIndex = availableZooms.findIndex(z => z.scale === currentZoom.scale);
            if (currentIndex < availableZooms.length - 1) {
              onZoomChange(availableZooms[currentIndex + 1]);
            }
          }}
          disabled={availableZooms[availableZooms.length - 1].scale === currentZoom.scale}
          aria-label="Zoom in"
        >
          +
        </button>
      </div>
    </div>
  );
}
