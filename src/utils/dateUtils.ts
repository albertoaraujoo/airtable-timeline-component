import { parseISO, format, addDays, differenceInDays, startOfDay } from 'date-fns';

/**
 * Formats a date string to a display format
 */
export function formatDateForDisplay(dateString: string): string {
  return format(parseISO(dateString), 'MMM dd, yyyy');
}

/**
 * Formats a date to YYYY-MM-DD string
 */
export function formatDateToString(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}

/**
 * Calculates the timeline bounds from a list of items
 */
export function getTimelineBounds(items: Array<{ start: string; end: string }>) {
  if (items.length === 0) {
    const today = new Date();
    return {
      start: startOfDay(today),
      end: startOfDay(addDays(today, 30))
    };
  }

  const allDates = items.flatMap(item => [parseISO(item.start), parseISO(item.end)]);
  const minDate = new Date(Math.min(...allDates.map(d => d.getTime())));
  const maxDate = new Date(Math.max(...allDates.map(d => d.getTime())));

  // Add some padding
  return {
    start: startOfDay(addDays(minDate, -2)),
    end: startOfDay(addDays(maxDate, 2))
  };
}

/**
 * Generates date labels for the timeline header
 */
export function generateDateLabels(startDate: Date, endDate: Date, dayWidth: number): Array<{ date: Date; label: string; position: number }> {
  const labels: Array<{ date: Date; label: string; position: number }> = [];
  const totalDays = differenceInDays(endDate, startDate);
  
  // Determine the step based on day width and container size
  let step = 1;
  if (dayWidth < 30) step = 7; // Weekly labels
  else if (dayWidth < 60) step = 2; // Every 2 days
  
  for (let i = 0; i <= totalDays; i += step) {
    const date = addDays(startDate, i);
    const position = (i / totalDays) * 100; // Percentage position
    
    let label: string;
    if (step >= 7) {
      label = format(date, 'MMM dd');
    } else {
      label = format(date, 'dd');
    }
    
    labels.push({
      date,
      label,
      position
    });
  }
  
  return labels;
}

/**
 * Clamps a date between min and max bounds
 */
export function clampDate(date: Date, min: Date, max: Date): Date {
  if (date < min) return min;
  if (date > max) return max;
  return date;
}
