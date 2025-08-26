import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);

  // filters
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/events");
        setEvents(res.data);
        setFilteredEvents(res.data);
      } catch (err) {
        console.error("Error fetching events:", err);
      }
    };
    fetchEvents();
  }, []);

  // Apply filters + search
  useEffect(() => {
    let updated = events;

    if (category) {
      updated = updated.filter((e) =>
        e.category.toLowerCase() === category.toLowerCase()
      );
    }
    if (location) {
      updated = updated.filter((e) =>
        e.location.toLowerCase().includes(location.toLowerCase())
      );
    }
    if (date) {
      updated = updated.filter(
        (e) => new Date(e.date).toISOString().split("T")[0] === date
      );
    }
    if (search) {
      updated = updated.filter(
        (e) =>
          e.eventName.toLowerCase().includes(search.toLowerCase()) ||
          e.collegeName.toLowerCase().includes(search.toLowerCase()) ||
          e.details.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFilteredEvents(updated);
  }, [category, location, date, search, events]);

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Browse Events</h1>
      </header>

      {/* Filters + Search */}
      <div className="filters">
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option value="conference">Conference</option>
          <option value="workshop">Workshop</option>
          <option value="seminar">Seminar</option>
          <option value="social">Social Gathering</option>
        </select>

        <input
          type="text"
          placeholder="Search by keyword"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      {/* Events Grid */}
      <div className="event-grid">
        {filteredEvents.length > 0 ? (
          filteredEvents.map((event) => (
            <div className="event-card" key={event._id}>
              <h3>{event.eventName}</h3>
              <p className="college">
                <strong>College:</strong> {event.collegeName}
              </p>
              <p className="details">{event.details}</p>
              <p>
                <strong>Date:</strong>{" "}
                {new Date(event.date).toLocaleDateString()}
              </p>
              <p>
                <strong>Location:</strong> {event.location}
              </p>
              <button onClick={() => navigate(`/event/${event._id}`)}>
                View Details / Register
              </button>
            </div>
          ))
        ) : (
          <p className="no-events">No events found</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
