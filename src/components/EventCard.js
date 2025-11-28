import React from 'react';

const EventCard = ({ event, onEventClick }) => {
  return (
    <div style={{
      border: '1px solid #ddd',
      padding: '15px',
      margin: '10px',
      borderRadius: '5px',
      backgroundColor: 'white'
    }}>
      <h3>{event.title}</h3>
      <p>{event.date} - {event.time}</p>
      <p>{event.location}</p>
      <button 
        onClick={() => onEventClick(event)}
        style={{
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          padding: '8px 16px',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        View
      </button>
    </div>
  );
};

export default EventCard;