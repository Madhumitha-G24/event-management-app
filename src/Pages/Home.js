import React, { useState } from "react";

const Home = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");

  const events = [
    {
      id: 1,
      college: "Anna University",
      name: "Tech Symposium 2025",
      category: "Workshop",
      date: "2025-09-05",
      location: "Chennai",
      description: "A 3-day technical fest with workshops, hackathons and paper presentations.",
    },
    {
      id: 2,
      college: "IIT Madras",
      name: "Startup Conclave",
      category: "Conference",
      date: "2025-09-10",
      location: "Chennai",
      description: "Conference connecting startups, investors and students.",
    },
    {
      id: 3,
      college: "PSG College",
      name: "Cultural Fest 2025",
      category: "Social Gathering",
      date: "2025-09-15",
      location: "Coimbatore",
      description: "An annual celebration with music, dance and art competitions.",
    },
  ];

  const filteredEvents = events.filter((event) => {
    return (
      (category ? event.category === category : true) &&
      (location ? event.location.toLowerCase().includes(location.toLowerCase()) : true) &&
      (date ? event.date === date : true) &&
      (search ? event.name.toLowerCase().includes(search.toLowerCase()) || event.college.toLowerCase().includes(search.toLowerCase()) : true)
    );
  });

  return (
    <div className="home-container">
      <h1 className="title">🎉 Upcoming Events</h1>

      {/* Filters */}
      <div className="filters">
        <input
          type="text"
          placeholder="🔍 Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option value="Workshop">Workshop</option>
          <option value="Conference">Conference</option>
          <option value="Social Gathering">Social Gathering</option>
        </select>
        <input
          type="text"
          placeholder="📍 Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>

      {/* Event Cards */}
      <div className="events-grid">
        {filteredEvents.length > 0 ? (
          filteredEvents.map((event) => (
            <div key={event.id} className="event-card">
              <h2>{event.name}</h2>
              <h3>📍 {event.college} - {event.location}</h3>
              <p><b>Category:</b> {event.category}</p>
              <p><b>Date:</b> {event.date}</p>
              <p>{event.description}</p>
              <button className="register-btn">Register</button>
            </div>
          ))
        ) : (
          <p className="no-events">No events found 🚫</p>
        )}
      </div>

      {/* CSS Inside Same File */}
      <style jsx>{`
        .home-container {
          padding: 20px;
          font-family: Arial, sans-serif;
          background: #f9f9f9;
          min-height: 100vh;
        }
        .title {
          text-align: center;
          margin-bottom: 20px;
          color: #4a148c;
        }
        .filters {
          display: flex;
          gap: 10px;
          justify-content: center;
          margin-bottom: 20px;
          flex-wrap: wrap;
        }
        .filters input,
        .filters select {
          padding: 10px;
          border-radius: 8px;
          border: 1px solid #ccc;
          outline: none;
        }
        .events-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
        }
        .event-card {
          background: white;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
          transition: transform 0.2s ease;
        }
        .event-card:hover {
          transform: translateY(-5px);
        }
        .event-card h2 {
          margin: 0;
          color: #6a1b9a;
        }
        .event-card h3 {
          margin: 5px 0;
          color: #333;
        }
        .register-btn {
          margin-top: 10px;
          padding: 10px 15px;
          background: #6a1b9a;
          color: white;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: 0.3s;
        }
        .register-btn:hover {
          background: #4a148c;
        }
        .no-events {
          text-align: center;
          font-size: 18px;
          color: gray;
        }
      `}</style>
    </div>
  );
};

export default Home;
