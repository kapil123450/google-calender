import React, { useMemo } from 'react';
import {
  Box,
  Paper,
  Typography,
  Chip,
  Tooltip,
} from '@mui/material';
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  format,
  isSameMonth,
  isSameDay,
  isToday,
} from 'date-fns';
import { Event } from '../types/Event';

interface MonthViewProps {
  currentDate: Date;
  events: Event[];
  onEventClick: (event: Event) => void;
  onCreateEvent: () => void;
}

const MonthView: React.FC<MonthViewProps> = ({
  currentDate,
  events,
  onEventClick,
  onCreateEvent,
}) => {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const dateRange = useMemo(() => {
    const dates = [];
    let date = startDate;
    while (date <= endDate) {
      dates.push(date);
      date = addDays(date, 1);
    }
    return dates;
  }, [startDate, endDate]);

  const getEventsForDate = (date: Date) => {
    return events.filter(event => {
      const eventDate = new Date(event.startTime);
      return isSameDay(eventDate, date);
    });
  };

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Week day headers */}
      <Box sx={{ 
        display: 'flex', 
        borderBottom: '1px solid #dadce0',
        minHeight: '32px'
      }}>
        {weekDays.map((day) => (
          <Box
            key={day}
            sx={{
              flex: 1,
              p: { xs: 0.5, sm: 1 },
              textAlign: 'center',
              fontWeight: 500,
              color: '#5f6368',
              fontSize: { xs: '0.75rem', sm: '0.875rem' },
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {day}
          </Box>
        ))}
      </Box>

      {/* Calendar grid */}
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        {Array.from({ length: Math.ceil(dateRange.length / 7) }, (_, weekIndex) => (
          <Box key={weekIndex} sx={{ display: 'flex', flexGrow: 1, borderBottom: '1px solid #dadce0' }}>
            {dateRange.slice(weekIndex * 7, (weekIndex + 1) * 7).map((date) => {
              const isCurrentMonth = isSameMonth(date, currentDate);
              const isCurrentDay = isToday(date);
              const dayEvents = getEventsForDate(date);

              return (
                <Box
                  key={date.toISOString()}
                  className="calendar-grid-cell"
                  onClick={() => onCreateEvent()}
                  sx={{
                    flex: 1,
                    borderRight: '1px solid #dadce0',
                    p: { xs: 0.25, sm: 0.5 },
                    minHeight: { xs: '80px', sm: '120px' },
                    backgroundColor: isCurrentDay ? '#e8f0fe' : 'transparent',
                    position: 'relative',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease-in-out',
                    '&:hover': {
                      backgroundColor: '#f8f9fa',
                      boxShadow: 'inset 0 0 0 1px #dadce0',
                    },
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      color: isCurrentMonth ? '#3c4043' : '#9aa0a6',
                      fontWeight: isCurrentDay ? 600 : 400,
                      mb: 0.5,
                    }}
                  >
                    {format(date, 'd')}
                  </Typography>

                  {/* Events */}
                  <Box sx={{ maxHeight: '80px', overflow: 'hidden' }}>
                    {dayEvents.slice(0, 3).map((event) => (
                      <Tooltip key={event.id} title={event.title}>
                        <Chip
                          label={event.title}
                          size="small"
                          className="event-chip"
                          sx={{
                            width: '100%',
                            mb: 0.5,
                            fontSize: '0.75rem',
                            height: '20px',
                            backgroundColor: event.color || '#4285f4',
                            color: 'white',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease-in-out',
                            '&:hover': {
                              opacity: 0.9,
                              transform: 'translateY(-1px)',
                              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                            },
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            onEventClick(event);
                          }}
                        />
                      </Tooltip>
                    ))}
                    {dayEvents.length > 3 && (
                      <Typography
                        variant="caption"
                        sx={{
                          color: '#5f6368',
                          fontSize: '0.75rem',
                          display: 'block',
                          mt: 0.5,
                        }}
                      >
                        +{dayEvents.length - 3} more
                      </Typography>
                    )}
                  </Box>
                </Box>
              );
            })}
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default MonthView;
