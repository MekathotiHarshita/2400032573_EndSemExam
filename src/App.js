import React, { useState } from 'react';
import EventCard from './components/EventCard';
import EventModal from './components/EventModal';
import './App.css';

// Sample events data
const sampleEvents = [
  {
    id: 1,
    title: 'Annual Tech Conference 2024',
    category: 'Technology',
    date: '2024-03-15',
    time: '9:00 AM - 5:00 PM',
    location: 'Convention Center, Downtown',
    organizer: 'Tech Community Inc.',
    speakers: ['John Doe', 'Jane Smith', 'Mike Johnson'],
    description: 'Join us for the biggest technology conference of the year! This event brings together industry leaders, innovators, and enthusiasts to discuss the latest trends in AI, web development, and cloud computing.',
    agenda: [
      { time: '9:00 AM', activity: 'Registration & Breakfast' },
      { time: '10:00 AM', activity: 'Keynote: Future of AI' },
      { time: '11:30 AM', activity: 'Web Development Workshop' },
      { time: '1:00 PM', activity: 'Lunch & Networking' },
      { time: '2:30 PM', activity: 'Cloud Computing Panel' },
      { time: '4:00 PM', activity: 'Closing Remarks' }
    ]
  },
  {
    id: 2,
    title: 'Startup Networking Mixer',
    category: 'Business',
    date: '2024-03-20',
    time: '6:00 PM - 9:00 PM',
    location: 'Innovation Hub, Tech Park',
    organizer: 'Entrepreneurs Association',
    speakers: ['Sarah Wilson', 'Alex Chen'],
    description: 'Network with fellow entrepreneurs, investors, and industry experts. Perfect opportunity for startups looking to connect and grow.',
    agenda: [
      { time: '6:00 PM', activity: 'Welcome & Registration' },
      { time: '6:30 PM', activity: 'Keynote Speech' },
      { time: '7:15 PM', activity: 'Networking Session' },
      { time: '8:30 PM', activity: 'Pitch Presentations' }
    ]
  },
  {
    id: 3,
    title: 'React Workshop for Beginners',
    category: 'Education',
    date: '2024-03-25',
    time: '10:00 AM - 4:00 PM',
    location: 'Digital Learning Center',
    organizer: 'Code Academy',
    speakers: ['Emily Davis'],
    description: 'Learn React fundamentals in this hands-on workshop. Perfect for beginners looking to start their web development journey.',
    agenda: [
      { time: '10:00 AM', activity: 'React Basics' },
      { time: '11:30 AM', activity: 'Components & Props' },
      { time: '1:00 PM', activity: 'Lunch Break' },
      { time: '2:00 PM', activity: 'State Management' },
      { time: '3:30 PM', activity: 'Building a Mini Project' }
    ]
  }
];

function App() {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleEventClick = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Events Portal</h1>
        <p>Discover and register for upcoming events</p>
      </header>
      
      <main className="events-container">
        <div className="events-grid">
          {sampleEvents.map(event => (
            <EventCard 
              key={event.id}
              event={event}
              onEventClick={handleEventClick}
            />
          ))}
        </div>
      </main>

      <EventModal 
        event={selectedEvent}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;