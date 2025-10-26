import React, { useState, useMemo } from 'react';
import {
  Box,
  Paper,
  ToggleButton,
  ToggleButtonGroup,
  IconButton,
  Typography,
  CircularProgress,
  Button,
} from '@mui/material';
import {
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  Today as TodayIcon,
} from '@mui/icons-material';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, addMonths, subMonths, isSameMonth, isSameDay } from 'date-fns';
import { Event, CalendarView } from '../types/Event';
import MonthView from './MonthView';
import WeekView from './WeekView';
import DayView from './DayView';

interface CalendarProps {
  events: Event[];
  currentView: CalendarView;
  selectedDate: Date;
  onViewChange: (view: CalendarView) => void;
  onDateChange: (date: Date) => void;
  onEventClick: (event: Event) => void;
  onCreateEvent: () => void;
  loading: boolean;
}

const Calendar: React.FC<CalendarProps> = ({
  events,
  currentView,
  selectedDate,
  onViewChange,
  onDateChange,
  onEventClick,
  onCreateEvent,
  loading,
}) => {
  const [currentDate, setCurrentDate] = useState(selectedDate);

  const handleViewChange = (
    event: React.MouseEvent<HTMLElement>,
    newView: CalendarView | null,
  ) => {
    if (newView !== null) {
      onViewChange(newView);
    }
  };

  const handlePrevious = () => {
    const newDate = subMonths(currentDate, 1);
    setCurrentDate(newDate);
    onDateChange(newDate);
  };

  const handleNext = () => {
    const newDate = addMonths(currentDate, 1);
    setCurrentDate(newDate);
    onDateChange(newDate);
  };

  const handleToday = () => {
    const today = new Date();
    setCurrentDate(today);
    onDateChange(today);
  };

  const getDateRange = () => {
    switch (currentView) {
      case 'month':
        return {
          start: startOfMonth(currentDate),
          end: endOfMonth(currentDate),
        };
      case 'week':
        return {
          start: startOfWeek(currentDate),
          end: endOfWeek(currentDate),
        };
      case 'day':
        return {
          start: currentDate,
          end: currentDate,
        };
      default:
        return {
          start: startOfMonth(currentDate),
          end: endOfMonth(currentDate),
        };
    }
  };

  const filteredEvents = useMemo(() => {
    const { start, end } = getDateRange();
    return events.filter(event => {
      const eventDate = new Date(event.startTime);
      return eventDate >= start && eventDate <= end;
    });
  }, [events, currentDate, currentView]);

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="100%"
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <Box 
        sx={{ 
          p: 2, 
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #dadce0',
        }}
        className="calendar-header"
      >
        <Box 
          display="flex" 
          alignItems="center" 
          justifyContent="space-between" 
          sx={{ 
            maxWidth: '100%',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: { xs: 2, sm: 0 }
          }}
        >
          <Box 
            display="flex" 
            alignItems="center" 
            gap={1} 
            className="calendar-navigation"
            sx={{ 
              flexWrap: { xs: 'wrap', sm: 'nowrap' },
              justifyContent: { xs: 'center', sm: 'flex-start' }
            }}
          >
            <Button
              variant="text"
              onClick={handleToday}
              sx={{ 
                textTransform: 'none',
                color: '#5f6368',
                fontWeight: 500,
                px: 2,
                py: 1,
                borderRadius: '4px',
                '&:hover': { 
                  backgroundColor: '#f1f3f4',
                }
              }}
            >
              Today
            </Button>
            <IconButton 
              onClick={handlePrevious}
              size="small"
              sx={{ 
                '&:hover': { 
                  backgroundColor: '#f1f3f4',
                }
              }}
            >
              <ChevronLeftIcon />
            </IconButton>
            <IconButton 
              onClick={handleNext}
              size="small"
              sx={{ 
                '&:hover': { 
                  backgroundColor: '#f1f3f4',
                }
              }}
            >
              <ChevronRightIcon />
            </IconButton>
            <Typography 
              variant="h6" 
              sx={{ 
                fontWeight: 400, 
                color: '#3c4043',
                ml: { xs: 0, sm: 2 },
                minWidth: 'fit-content',
                textAlign: { xs: 'center', sm: 'left' }
              }}
            >
              {format(currentDate, 'MMMM yyyy')}
            </Typography>
          </Box>
          
          <ToggleButtonGroup
            value={currentView}
            exclusive
            onChange={handleViewChange}
            size="small"
            className="calendar-view-toggle"
            sx={{
              '& .MuiToggleButton-root': {
                borderRadius: '4px',
                textTransform: 'none',
                fontWeight: 500,
                px: { xs: 1, sm: 2 },
                py: 1,
                fontSize: { xs: '0.75rem', sm: '0.875rem' },
                '&.Mui-selected': {
                  backgroundColor: '#1a73e8',
                  color: 'white',
                  '&:hover': {
                    backgroundColor: '#1557b0',
                  }
                },
                '&:hover': {
                  backgroundColor: '#f1f3f4',
                }
              }
            }}
          >
            <ToggleButton value="month">Month</ToggleButton>
            <ToggleButton value="week">Week</ToggleButton>
            <ToggleButton value="day">Day</ToggleButton>
          </ToggleButtonGroup>
        </Box>
      </Box>

      {/* Calendar View */}
      <Box sx={{ flexGrow: 1, overflow: 'hidden' }}>
        {currentView === 'month' && (
          <MonthView
            currentDate={currentDate}
            events={filteredEvents}
            onEventClick={onEventClick}
            onCreateEvent={onCreateEvent}
          />
        )}
        {currentView === 'week' && (
          <WeekView
            currentDate={currentDate}
            events={filteredEvents}
            onEventClick={onEventClick}
            onCreateEvent={onCreateEvent}
          />
        )}
        {currentView === 'day' && (
          <DayView
            currentDate={currentDate}
            events={filteredEvents}
            onEventClick={onEventClick}
            onCreateEvent={onCreateEvent}
          />
        )}
      </Box>
    </Box>
  );
};

export default Calendar;
