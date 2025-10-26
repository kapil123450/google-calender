# Google Calendar Clone

A high-fidelity fullstack clone of Google Calendar built with React.js frontend and Java Spring Boot backend. This application replicates the core functionality of Google Calendar with smooth animations, interactive UI, and comprehensive event management.

## 🚀 Features

### Core Functionality
- **Multiple Calendar Views**: Monthly, weekly, and daily calendar views with seamless switching
- **Event Management**: Create, edit, and delete events with rich details
- **Interactive UI**: High-fidelity Google Calendar-like interface with smooth animations
- **Event Details**: Comprehensive event information including title, description, location, time, and color coding
- **All-Day Events**: Support for both timed and all-day events
- **Responsive Design**: Works seamlessly across different screen sizes

### Advanced Features
- **Smooth Animations**: Hover effects, transitions, and micro-interactions
- **Color Coding**: Customizable event colors for better organization
- **Time Grid**: Detailed time-based view in week and day modes
- **Event Overlap Detection**: Backend support for detecting overlapping events
- **Real-time Updates**: Immediate UI updates when events are modified

## 🏗️ Project Structure

```
google-calender/
├── frontend/                    # React.js application
│   ├── public/
│   ├── src/
│   │   ├── components/         # React components
│   │   │   ├── Calendar.tsx
│   │   │   ├── MonthView.tsx
│   │   │   ├── WeekView.tsx
│   │   │   ├── DayView.tsx
│   │   │   └── EventModal.tsx
│   │   ├── services/          # API services
│   │   ├── types/            # TypeScript interfaces
│   │   ├── App.tsx
│   │   └── index.tsx
│   └── package.json
├── backend/                     # Spring Boot application
│   ├── src/main/java/com/googlecalendar/
│   │   ├── controller/        # REST controllers
│   │   ├── service/          # Business logic
│   │   ├── repository/       # Data access layer
│   │   ├── model/           # Entity models
│   │   └── dto/             # Data transfer objects
│   └── pom.xml
└── README.md
```

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript for type safety
- **Material-UI (MUI)** for Google Calendar-like components
- **React Router** for navigation
- **Axios** for HTTP client
- **Date-fns** for date manipulation
- **MUI X Date Pickers** for date/time selection
- **CSS-in-JS** for styling with smooth animations

### Backend
- **Java 17** with Spring Boot 3.2.0
- **Spring Data JPA** for data persistence
- **H2 Database** for development (in-memory)
- **Maven** for dependency management
- **Spring Web** for REST APIs
- **Spring Validation** for data validation

## 🚀 Setup Instructions

### Prerequisites
- **Node.js** (v16 or higher)
- **Java 17** or higher
- **Maven 3.6** or higher

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies and run the application:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

3. The backend will be available at `http://localhost:8080`
4. H2 Database console: `http://localhost:8080/h2-console`

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. The frontend will be available at `http://localhost:3000`

## 🏛️ Architecture

### Backend Architecture
- **Controller Layer**: RESTful APIs with proper HTTP status codes
- **Service Layer**: Business logic and data transformation
- **Repository Layer**: Data access with custom queries
- **Entity Layer**: JPA entities with proper relationships
- **DTO Layer**: Data transfer objects for API communication

### Frontend Architecture
- **Component-Based**: Modular React components with TypeScript
- **Service Layer**: Centralized API communication
- **State Management**: React hooks for local state
- **Type Safety**: Full TypeScript implementation
- **Responsive Design**: Mobile-first approach

## 📊 API Endpoints

### Events
- `GET /api/events` - Get all events
- `GET /api/events/range?startDate&endDate` - Get events by date range
- `GET /api/events/{id}` - Get event by ID
- `POST /api/events` - Create new event
- `PUT /api/events/{id}` - Update event
- `DELETE /api/events/{id}` - Delete event
- `GET /api/events/overlapping?startTime&endTime` - Get overlapping events

## 🎨 UI/UX Features

### Animations & Interactions
- **Smooth Transitions**: All UI elements have smooth hover and click animations
- **Micro-interactions**: Button hover effects, card lifting, and scale transforms
- **Loading States**: Elegant loading indicators
- **Responsive Animations**: Different animations for different screen sizes

### Google Calendar Fidelity
- **Color Scheme**: Matches Google Calendar's color palette
- **Typography**: Roboto font family for authentic look
- **Layout**: Grid-based layout matching Google Calendar structure
- **Icons**: Material Design icons consistent with Google's design system

## 🔧 Business Logic & Edge Cases

### Event Management
- **Time Validation**: Ensures end time is after start time
- **All-Day Events**: Special handling for events without specific times
- **Event Overlap**: Backend detection of overlapping events
- **Date Range Queries**: Efficient querying of events within date ranges

### Data Persistence
- **H2 Database**: In-memory database for development
- **JPA Entities**: Proper entity relationships and constraints
- **Data Validation**: Server-side validation for data integrity
- **Error Handling**: Comprehensive error handling

## 🚀 Future Enhancements

### Planned Features
- **Recurring Events**: Support for daily, weekly, monthly, and yearly recurring events
- **Event Conflict Detection**: Real-time conflict warnings
- **User Authentication**: Multi-user support with authentication
- **Real-time Synchronization**: WebSocket support for live updates
- **Mobile App**: React Native mobile application
- **Event Categories**: Custom event categories and filtering
- **Export/Import**: Calendar data export and import functionality
- **Notifications**: Email and browser notifications for events
- **Calendar Sharing**: Share calendars between users
- **Advanced Search**: Full-text search across events

### Technical Improvements
- **Database Migration**: PostgreSQL for production
- **Caching**: Redis for improved performance
- **Testing**: Comprehensive unit and integration tests
- **CI/CD**: Automated deployment pipeline
- **Monitoring**: Application performance monitoring
- **Security**: Enhanced security measures and authentication

## 📝 Development Notes

### Animation Implementation
- CSS transitions for smooth hover effects
- Transform animations for interactive elements
- Reduced motion support for accessibility
- Performance-optimized animations

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interactions
- Adaptive typography

### Accessibility
- Keyboard navigation support
- Screen reader compatibility
- High contrast mode support
- Focus indicators for better navigation

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is for educational purposes and demonstrates fullstack development capabilities.
