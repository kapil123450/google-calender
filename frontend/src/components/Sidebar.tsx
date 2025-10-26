import React, { useState } from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Box,
  Typography,
  IconButton,
  Collapse,
  Chip,
} from '@mui/material';
import {
  Menu as MenuIcon,
  CalendarToday as CalendarTodayIcon,
  ExpandLess,
  ExpandMore,
  Add as AddIcon,
  Settings as SettingsIcon,
  Archive as ArchiveIcon,
  Delete as TrashIcon,
  Palette as PaletteIcon,
  Search as SearchIcon,
  Person as PersonIcon,
} from '@mui/icons-material';
import { CalendarView } from '../types/Event';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, isSameMonth, isSameDay, isToday } from 'date-fns';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  currentView: CalendarView;
  onViewChange: (view: CalendarView) => void;
  onCreateEvent: () => void;
  selectedDate?: Date;
}

const Sidebar: React.FC<SidebarProps> = ({
  open,
  onClose,
  currentView,
  onViewChange,
  onCreateEvent,
  selectedDate = new Date(),
}) => {
  const [expanded, setExpanded] = useState(true);

  const handleToggle = () => {
    setExpanded(!expanded);
  };

  // Mini calendar data
  const monthStart = startOfMonth(selectedDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const miniCalendarDates = [];
  let date = startDate;
  while (date <= endDate) {
    miniCalendarDates.push(date);
    date = addDays(date, 1);
  }

  const weekDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  const menuItems = [
    {
      icon: <CalendarTodayIcon />,
      text: 'Month',
      view: 'month' as CalendarView,
    },
    {
      icon: <CalendarTodayIcon />,
      text: 'Week',
      view: 'week' as CalendarView,
    },
    {
      icon: <CalendarTodayIcon />,
      text: 'Day',
      view: 'day' as CalendarView,
    },
  ];

  const otherItems = [
    {
      icon: <AddIcon />,
      text: 'Create Event',
      action: onCreateEvent,
    },
    {
      icon: <SettingsIcon />,
      text: 'Settings',
      action: () => console.log('Settings'),
    },
    {
      icon: <ArchiveIcon />,
      text: 'Archived Events',
      action: () => console.log('Archived'),
    },
    {
      icon: <TrashIcon />,
      text: 'Trash',
      action: () => console.log('Trash'),
    },
  ];

  return (
    <Drawer
      variant="temporary"
      anchor="left"
      open={open}
      onClose={onClose}
      sx={{
        width: 280,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 280,
          boxSizing: 'border-box',
          backgroundColor: '#ffffff',
          borderRight: '1px solid #dadce0',
          boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
        },
      }}
    >
      <Box sx={{ p: 2, borderBottom: '1px solid #dadce0' }}>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Typography variant="h6" sx={{ fontWeight: 500, color: '#3c4043' }}>
            Google Calendar
          </Typography>
          <IconButton onClick={onClose} size="small">
            <MenuIcon />
          </IconButton>
        </Box>
      </Box>

      <Box sx={{ p: 2 }}>
        {/* Mini Calendar */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 500, color: '#5f6368', mb: 1 }}>
            {format(selectedDate, 'MMMM yyyy')}
          </Typography>
          
          {/* Week day headers */}
          <Box sx={{ display: 'flex', mb: 1 }}>
            {weekDays.map((day) => (
              <Box
                key={day}
                sx={{
                  flex: 1,
                  textAlign: 'center',
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  color: '#5f6368',
                  py: 0.5,
                }}
              >
                {day}
              </Box>
            ))}
          </Box>
          
          {/* Calendar grid */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap' }}>
            {miniCalendarDates.map((date) => {
              const isCurrentMonth = isSameMonth(date, selectedDate);
              const isCurrentDay = isToday(date);
              const isSelected = isSameDay(date, selectedDate);
              
              return (
                <Box
                  key={date.toISOString()}
                  sx={{
                    width: '14.28%',
                    aspectRatio: '1',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    borderRadius: '50%',
                    fontSize: '0.75rem',
                    backgroundColor: isSelected ? '#1a73e8' : isCurrentDay ? '#e8f0fe' : 'transparent',
                    color: isSelected ? 'white' : isCurrentMonth ? '#3c4043' : '#9aa0a6',
                    fontWeight: isCurrentDay ? 600 : 400,
                    '&:hover': {
                      backgroundColor: isSelected ? '#1557b0' : '#f1f3f4',
                    },
                  }}
                >
                  {format(date, 'd')}
                </Box>
              );
            })}
          </Box>
        </Box>

        <Box
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          sx={{ cursor: 'pointer' }}
          onClick={handleToggle}
        >
          <Typography variant="subtitle2" sx={{ fontWeight: 500, color: '#5f6368' }}>
            VIEWS
          </Typography>
          {expanded ? <ExpandLess /> : <ExpandMore />}
        </Box>
        
        <Collapse in={expanded} timeout="auto" unmountOnExit>
          <List dense sx={{ pt: 1 }}>
            {menuItems.map((item) => (
              <ListItem key={item.text} disablePadding>
                <ListItemButton
                  selected={currentView === item.view}
                  onClick={() => onViewChange(item.view)}
                  className="sidebar-menu-item"
                  sx={{
                    borderRadius: 1,
                    mb: 0.5,
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 40, color: '#5f6368' }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText 
                    primary={item.text}
                    primaryTypographyProps={{
                      fontSize: '0.875rem',
                      fontWeight: currentView === item.view ? 500 : 400,
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Collapse>
      </Box>

      <Divider />

      <Box sx={{ p: 2 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 500, color: '#5f6368', mb: 1 }}>
          SEARCH
        </Typography>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: '#f8f9fa',
            borderRadius: '20px',
            px: 2,
            py: 1,
            border: '1px solid #dadce0',
            '&:hover': {
              backgroundColor: '#ffffff',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
            },
          }}
        >
          <SearchIcon sx={{ color: '#5f6368', mr: 1, fontSize: '1.2rem' }} />
          <Typography variant="body2" sx={{ color: '#5f6368', flexGrow: 1 }}>
            Search for people
          </Typography>
        </Box>
      </Box>

      <Divider />

      <Box sx={{ p: 2 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 500, color: '#5f6368', mb: 1 }}>
          QUICK ACTIONS
        </Typography>
        <List dense>
          {otherItems.map((item) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton
                onClick={item.action}
                className="sidebar-menu-item"
                sx={{
                  borderRadius: 1,
                  mb: 0.5,
                }}
              >
                <ListItemIcon sx={{ minWidth: 40, color: '#5f6368' }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText 
                  primary={item.text}
                  primaryTypographyProps={{
                    fontSize: '0.875rem',
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>

      <Divider />

      <Box sx={{ p: 2 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 500, color: '#5f6368', mb: 1 }}>
          CALENDARS
        </Typography>
        <Box display="flex" alignItems="center" gap={1} mb={1}>
          <Box
            sx={{
              width: 12,
              height: 12,
              backgroundColor: '#4285f4',
              borderRadius: '50%',
            }}
          />
          <Typography variant="body2" sx={{ flexGrow: 1 }}>
            My Calendar
          </Typography>
          <Chip label="6" size="small" sx={{ height: 20, fontSize: '0.75rem' }} />
        </Box>
        <Box display="flex" alignItems="center" gap={1} mb={1}>
          <Box
            sx={{
              width: 12,
              height: 12,
              backgroundColor: '#34a853',
              borderRadius: '50%',
            }}
          />
          <Typography variant="body2" sx={{ flexGrow: 1 }}>
            Work
          </Typography>
          <Chip label="3" size="small" sx={{ height: 20, fontSize: '0.75rem' }} />
        </Box>
        <Box display="flex" alignItems="center" gap={1}>
          <Box
            sx={{
              width: 12,
              height: 12,
              backgroundColor: '#ea4335',
              borderRadius: '50%',
            }}
          />
          <Typography variant="body2" sx={{ flexGrow: 1 }}>
            Personal
          </Typography>
          <Chip label="2" size="small" sx={{ height: 20, fontSize: '0.75rem' }} />
        </Box>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
