export interface Event {
  id?: number;
  title: string;
  description?: string;
  startTime: string;
  endTime: string;
  location?: string;
  color?: string;
  allDay?: boolean;
}

export interface EventFormData {
  title: string;
  description: string;
  startTime: string;
  endTime: string;
  location: string;
  color: string;
  allDay: boolean;
}

export type CalendarView = 'month' | 'week' | 'day';
