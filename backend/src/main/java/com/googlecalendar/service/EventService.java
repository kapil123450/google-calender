package com.googlecalendar.service;

import com.googlecalendar.dto.EventDto;
import com.googlecalendar.model.Event;
import com.googlecalendar.repository.EventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class EventService {
    
    @Autowired
    private EventRepository eventRepository;
    
    public List<EventDto> getAllEvents() {
        return eventRepository.findAll().stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }
    
    public List<EventDto> getEventsByDateRange(LocalDateTime startDate, LocalDateTime endDate) {
        return eventRepository.findEventsByDateRange(startDate, endDate).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }
    
    public Optional<EventDto> getEventById(Long id) {
        return eventRepository.findById(id)
                .map(this::convertToDto);
    }
    
    public EventDto createEvent(EventDto eventDto) {
        Event event = convertToEntity(eventDto);
        Event savedEvent = eventRepository.save(event);
        return convertToDto(savedEvent);
    }
    
    public Optional<EventDto> updateEvent(Long id, EventDto eventDto) {
        return eventRepository.findById(id)
                .map(existingEvent -> {
                    existingEvent.setTitle(eventDto.getTitle());
                    existingEvent.setDescription(eventDto.getDescription());
                    existingEvent.setStartTime(eventDto.getStartTime());
                    existingEvent.setEndTime(eventDto.getEndTime());
                    existingEvent.setLocation(eventDto.getLocation());
                    existingEvent.setColor(eventDto.getColor());
                    existingEvent.setAllDay(eventDto.isAllDay());
                    
                    Event savedEvent = eventRepository.save(existingEvent);
                    return convertToDto(savedEvent);
                });
    }
    
    public boolean deleteEvent(Long id) {
        if (eventRepository.existsById(id)) {
            eventRepository.deleteById(id);
            return true;
        }
        return false;
    }
    
    public List<EventDto> getOverlappingEvents(LocalDateTime startTime, LocalDateTime endTime) {
        return eventRepository.findOverlappingEvents(startTime, endTime).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }
    
    private EventDto convertToDto(Event event) {
        return new EventDto(
                event.getId(),
                event.getTitle(),
                event.getDescription(),
                event.getStartTime(),
                event.getEndTime(),
                event.getLocation(),
                event.getColor(),
                event.isAllDay()
        );
    }
    
    private Event convertToEntity(EventDto eventDto) {
        Event event = new Event();
        event.setTitle(eventDto.getTitle());
        event.setDescription(eventDto.getDescription());
        event.setStartTime(eventDto.getStartTime());
        event.setEndTime(eventDto.getEndTime());
        event.setLocation(eventDto.getLocation());
        event.setColor(eventDto.getColor());
        event.setAllDay(eventDto.isAllDay());
        return event;
    }
}
