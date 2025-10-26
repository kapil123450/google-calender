-- Sample data for development and testing
INSERT INTO events (title, description, start_time, end_time, location, color, all_day) VALUES
('Team Meeting', 'Weekly team standup meeting', '2024-01-15 10:00:00', '2024-01-15 11:00:00', 'Conference Room A', '#4285f4', false),
('Project Review', 'Review project progress and milestones', '2024-01-16 14:00:00', '2024-01-16 15:30:00', 'Office', '#34a853', false),
('Client Presentation', 'Present quarterly results to client', '2024-01-17 09:00:00', '2024-01-17 10:30:00', 'Client Office', '#ea4335', false),
('All Day Event', 'Company-wide training day', '2024-01-18 00:00:00', '2024-01-18 23:59:59', 'Main Office', '#fbbc04', true),
('Lunch Meeting', 'Discuss new project requirements', '2024-01-19 12:00:00', '2024-01-19 13:00:00', 'Restaurant', '#9c27b0', false),
('Code Review', 'Review pull requests and code quality', '2024-01-20 16:00:00', '2024-01-20 17:00:00', 'Development Room', '#00bcd4', false);
