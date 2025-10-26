package com.googlecalendar.repository;

import com.googlecalendar.model.Event;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface EventRepository extends JpaRepository<Event, Long> {
    
    @Query("SELECT e FROM Event e WHERE e.startTime >= :startDate AND e.startTime < :endDate ORDER BY e.startTime ASC")
    List<Event> findEventsByDateRange(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT e FROM Event e WHERE e.startTime >= :startDate AND e.startTime < :endDate AND e.allDay = true ORDER BY e.startTime ASC")
    List<Event> findAllDayEventsByDateRange(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT e FROM Event e WHERE (e.startTime <= :endTime AND e.endTime >= :startTime) ORDER BY e.startTime ASC")
    List<Event> findOverlappingEvents(@Param("startTime") LocalDateTime startTime, @Param("endTime") LocalDateTime endTime);
}
