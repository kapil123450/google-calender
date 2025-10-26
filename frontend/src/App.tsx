import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Box, AppBar, Toolbar, Typography, IconButton, Button } from '@mui/material';
import { Menu as MenuIcon, Add as AddIcon } from '@mui/icons-material';
import Calendar from './components/Calendar';
import EventModal from './components/EventModal';
import Sidebar from './components/Sidebar';
import { Event, CalendarView } from './types/Event';
import { eventService } from './services/api';

function App() {
  const [events, setEvents] = useState<Event[]>([]);
  const [currentView, setCurrentView] = useState<CalendarView>('month');
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      setLoading(true);
      console.log('Loading events...');
      const eventsData = await eventService.getAllEvents();
      console.log('Events loaded:', eventsData);
      setEvents(eventsData);
    } catch (error) {
      console.error('Error loading events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateEvent = () => {
    setSelectedEvent(null);
    setIsEventModalOpen(true);
  };

  const handleEditEvent = (event: Event) => {
    setSelectedEvent(event);
    setIsEventModalOpen(true);
  };

  const handleSaveEvent = async (eventData: Event) => {
    try {
      console.log('Saving event:', eventData);
      if (selectedEvent) {
        console.log('Updating existing event');
        await eventService.updateEvent(selectedEvent.id!, eventData);
      } else {
        console.log('Creating new event');
        await eventService.createEvent(eventData);
      }
      console.log('Event saved successfully, reloading events...');
      await loadEvents();
      setIsEventModalOpen(false);
      setSelectedEvent(null);
    } catch (error) {
      console.error('Error saving event:', error);
    }
  };

  const handleDeleteEvent = async (eventId: number) => {
    try {
      await eventService.deleteEvent(eventId);
      await loadEvents();
      setIsEventModalOpen(false);
      setSelectedEvent(null);
    } catch (error) {
      console.error('Error deleting event:', error);
    }
  };

  return (
    <Router>
      <Box sx={{ display: 'flex', height: '100vh' }}>
        <Sidebar
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          currentView={currentView}
          onViewChange={setCurrentView}
          onCreateEvent={handleCreateEvent}
          selectedDate={selectedDate}
        />
        
        <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, width: '100%' }}>
          <AppBar position="static" sx={{ backgroundColor: '#ffffff', color: '#5f6368', boxShadow: 'none', borderBottom: '1px solid #dadce0' }}>
            <Toolbar sx={{ minHeight: '64px !important' }}>
              <IconButton 
                edge="start" 
                color="inherit" 
                aria-label="menu"
                onClick={() => setSidebarOpen(true)}
                sx={{ mr: 2 }}
              >
                <MenuIcon />
              </IconButton>
              <Typography variant="h6" component="div" sx={{ flexGrow: 1, color: '#3c4043', fontWeight: 400 }}>
                Calendar
              </Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleCreateEvent}
                sx={{ 
                  backgroundColor: '#1a73e8',
                  borderRadius: '20px',
                  textTransform: 'none',
                  px: 2,
                  '&:hover': { backgroundColor: '#1557b0' }
                }}
              >
                Create
              </Button>
            </Toolbar>
          </AppBar>
          
          <Box sx={{ flexGrow: 1, overflow: 'hidden' }}>
            <Calendar
              events={events}
              currentView={currentView}
              selectedDate={selectedDate}
              onViewChange={setCurrentView}
              onDateChange={setSelectedDate}
              onEventClick={handleEditEvent}
              onCreateEvent={handleCreateEvent}
              loading={loading}
            />
          </Box>

          <EventModal
            open={isEventModalOpen}
            onClose={() => {
              setIsEventModalOpen(false);
              setSelectedEvent(null);
            }}
            onSave={handleSaveEvent}
            onDelete={handleDeleteEvent}
            event={selectedEvent}
          />
        </Box>
      </Box>
    </Router>
  );
}

export default App;
