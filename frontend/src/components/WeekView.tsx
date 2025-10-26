import React, { useMemo } from 'react';
import {
  Box,
  Typography,
  Paper,
  Chip,
  Tooltip,
} from '@mui/material';
import {
  startOfWeek,
  endOfWeek,
  addDays,
  format,
  isSameDay,
  isToday,
  getHours,
  getMinutes,
} from 'date-fns';
import { Event } from '../types/Event';
import { processOverlappingEvents, formatEventTime } from '../utils/eventUtils';

interface WeekViewProps {
  currentDate: Date;
  events: Event[];
  onEventClick: (event: Event) => void;
  onCreateEvent: () => void;
}

const WeekView: React.FC<WeekViewProps> = ({
  currentDate,
  events,
  onEventClick,
  onCreateEvent,
}) => {
  const weekStart = startOfWeek(currentDate);
  const weekEnd = endOfWeek(currentDate);

  const weekDays = useMemo(() => {
    const days = [];
    let date = weekStart;
    while (date <= weekEnd) {
      days.push(date);
      date = addDays(date, 1);
    }
    return days;
  }, [weekStart, weekEnd]);

  const getEventsForDate = (date: Date) => {
    return events.filter(event => {
      const eventDate = new Date(event.startTime);
      return isSameDay(eventDate, date);
    });
  };

  const hours = Array.from({ length: 24 }, (_, i) => i);

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header with days */}
      <Box sx={{ display: 'flex', borderBottom: '1px solid #dadce0' }}>
        <Box sx={{ width: '60px', p: 1 }}></Box>
        {weekDays.map((day) => (
          <Box
            key={day.toISOString()}
            sx={{
              flex: 1,
              p: 1,
              textAlign: 'center',
              borderRight: '1px solid #dadce0',
              backgroundColor: isToday(day) ? '#e8f0fe' : 'transparent',
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontWeight: isToday(day) ? 600 : 400,
                color: isToday(day) ? '#1a73e8' : '#3c4043',
              }}
            >
              {format(day, 'EEE')}
            </Typography>
            <Typography
              variant="h6"
              sx={{
                fontWeight: isToday(day) ? 600 : 400,
                color: isToday(day) ? '#1a73e8' : '#3c4043',
              }}
            >
              {format(day, 'd')}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* Time grid */}
      <Box sx={{ flexGrow: 1, display: 'flex', overflow: 'auto' }}>
        {/* Time column */}
        <Box sx={{ width: '60px', borderRight: '1px solid #dadce0' }}>
          {hours.map((hour) => (
            <Box
              key={hour}
              sx={{
                height: '60px',
                borderBottom: '1px solid #dadce0',
                display: 'flex',
                alignItems: 'flex-start',
                p: 0.5,
              }}
            >
              <Typography variant="caption" sx={{ color: '#5f6368' }}>
                {hour === 0 ? '12 AM' : hour < 12 ? `${hour} AM` : hour === 12 ? '12 PM' : `${hour - 12} PM`}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* Day columns */}
        {weekDays.map((day) => {
          const dayEvents = getEventsForDate(day);
          
          return (
            <Box
              key={day.toISOString()}
              onClick={() => onCreateEvent()}
              sx={{
                flex: 1,
                borderRight: '1px solid #dadce0',
                position: 'relative',
                cursor: 'pointer',
                '&:hover': {
                  backgroundColor: '#f8f9fa',
                },
              }}
            >
              {hours.map((hour) => (
                <Box
                  key={hour}
                  sx={{
                    height: '60px',
                    borderBottom: '1px solid #dadce0',
                    '&:hover': {
                      backgroundColor: '#f8f9fa',
                    },
                  }}
                />
              ))}
              
              {/* Events */}
              {processOverlappingEvents(dayEvents, 60).map((processedEvent) => {
                const { position } = processedEvent;
                return (
                  <Tooltip key={processedEvent.id} title={`${processedEvent.title} - ${formatEventTime(processedEvent)}`}>
                    <Paper
                      className="event-card"
                      sx={{
                        position: 'absolute',
                        left: `${position.left}%`,
                        width: `${position.width}%`,
                        top: `${position.top}px`,
                        height: `${position.height}px`,
                        backgroundColor: processedEvent.color || '#4285f4',
                        color: 'white',
                        p: 0.5,
                        cursor: 'pointer',
                        borderRadius: 1,
                        transition: 'all 0.2s ease-in-out',
                        zIndex: position.zIndex,
                        '&:hover': {
                          opacity: 0.9,
                          transform: 'translateY(-1px)',
                          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.15)',
                        },
                      }}
                      onClick={() => onEventClick(processedEvent)}
                    >
                      <Typography
                        variant="caption"
                        sx={{
                          fontSize: '0.75rem',
                          fontWeight: 500,
                          display: 'block',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {processedEvent.title}
                      </Typography>
                      {!processedEvent.allDay && (
                        <Typography
                          variant="caption"
                          sx={{
                            fontSize: '0.7rem',
                            opacity: 0.9,
                            display: 'block',
                          }}
                        >
                          {format(new Date(processedEvent.startTime), 'h:mm a')}
                        </Typography>
                      )}
                    </Paper>
                  </Tooltip>
                );
              })}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default WeekView;
