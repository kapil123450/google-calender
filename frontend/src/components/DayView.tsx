import React, { useMemo } from 'react';
import {
  Box,
  Typography,
  Paper,
  Tooltip,
} from '@mui/material';
import {
  format,
  isSameDay,
  isToday,
  getHours,
  getMinutes,
} from 'date-fns';
import { Event } from '../types/Event';
import { processOverlappingEvents, formatEventTime } from '../utils/eventUtils';

interface DayViewProps {
  currentDate: Date;
  events: Event[];
  onEventClick: (event: Event) => void;
  onCreateEvent: () => void;
}

const DayView: React.FC<DayViewProps> = ({
  currentDate,
  events,
  onEventClick,
  onCreateEvent,
}) => {
  const dayEvents = useMemo(() => {
    return events.filter(event => {
      const eventDate = new Date(event.startTime);
      return isSameDay(eventDate, currentDate);
    });
  }, [events, currentDate]);


  const hours = Array.from({ length: 24 }, (_, i) => i);

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <Box sx={{ p: 2, borderBottom: '1px solid #dadce0' }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 400,
            color: '#3c4043',
          }}
        >
          {format(currentDate, 'EEEE, MMMM d, yyyy')}
        </Typography>
      </Box>

      {/* Time grid */}
      <Box sx={{ flexGrow: 1, display: 'flex', overflow: 'auto' }}>
        {/* Time column */}
        <Box sx={{ width: '80px', borderRight: '1px solid #dadce0' }}>
          {hours.map((hour) => (
            <Box
              key={hour}
              sx={{
                height: '60px',
                borderBottom: '1px solid #dadce0',
                display: 'flex',
                alignItems: 'flex-start',
                p: 1,
              }}
            >
              <Typography variant="body2" sx={{ color: '#5f6368' }}>
                {hour === 0 ? '12 AM' : hour < 12 ? `${hour} AM` : hour === 12 ? '12 PM' : `${hour - 12} PM`}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* Day column */}
        <Box 
          sx={{ 
            flex: 1, 
            position: 'relative',
            cursor: 'pointer',
            '&:hover': {
              backgroundColor: '#f8f9fa',
            },
          }}
          onClick={() => onCreateEvent()}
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
                    p: 1,
                    cursor: 'pointer',
                    borderRadius: 1,
                    boxShadow: 1,
                    transition: 'all 0.2s ease-in-out',
                    zIndex: position.zIndex,
                    '&:hover': {
                      opacity: 0.9,
                      transform: 'translateY(-2px)',
                      boxShadow: '0 6px 12px rgba(0, 0, 0, 0.2)',
                    },
                  }}
                  onClick={() => onEventClick(processedEvent)}
                >
                  <Typography
                    variant="body2"
                    sx={{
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
                        opacity: 0.9,
                        display: 'block',
                        mt: 0.5,
                      }}
                    >
                      {formatEventTime(processedEvent)}
                    </Typography>
                  )}
                  {processedEvent.location && (
                    <Typography
                      variant="caption"
                      sx={{
                        opacity: 0.8,
                        display: 'block',
                        mt: 0.5,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      📍 {processedEvent.location}
                    </Typography>
                  )}
                </Paper>
              </Tooltip>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
};

export default DayView;
