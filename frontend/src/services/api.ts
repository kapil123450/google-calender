import axios from 'axios';
import { Event } from '../types/Event';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const eventService = {
  getAllEvents: async (): Promise<Event[]> => {
    const response = await api.get('/events');
    return response.data;
  },

  getEventsByDateRange: async (startDate: string, endDate: string): Promise<Event[]> => {
    const response = await api.get('/events/range', {
      params: { startDate, endDate },
    });
    return response.data;
  },

  getEventById: async (id: number): Promise<Event> => {
    const response = await api.get(`/events/${id}`);
    return response.data;
  },

  createEvent: async (event: Omit<Event, 'id'>): Promise<Event> => {
    const response = await api.post('/events', event);
    return response.data;
  },

  updateEvent: async (id: number, event: Event): Promise<Event> => {
    const response = await api.put(`/events/${id}`, event);
    return response.data;
  },

  deleteEvent: async (id: number): Promise<void> => {
    await api.delete(`/events/${id}`);
  },

  getOverlappingEvents: async (startTime: string, endTime: string): Promise<Event[]> => {
    const response = await api.get('/events/overlapping', {
      params: { startTime, endTime },
    });
    return response.data;
  },
};

export default api;
