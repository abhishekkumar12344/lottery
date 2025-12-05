import React, { useEffect, useState } from "react";
import "./Dashboard.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useNavigate } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";

const Dashboard = () => {
  const navigate = useNavigate();
  const [tickets, setTickets] = useState([]);
  const [stats, setStats] = useState({ totalTickets: 0, upcomingDraws: 0, totalPrize: 0 });

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
    loadTickets();
    window.addEventListener("storage", loadTickets);
    return () => window.removeEventListener("storage", loadTickets);
  }, []);

  const loadTickets = () => {
    const storedTickets = JSON.parse(localStorage.getItem("selectedTickets")) || [];
    setTickets(storedTickets);

    const totalTickets = storedTickets.length;
    const upcomingDraws = storedTickets.filter(t => new Date(t.date) >= new Date()).length;
    const totalPrize = storedTickets.reduce((sum, t) => sum + t.price * 10, 0); // Example multiplier
    setStats({ totalTickets, upcomingDraws, totalPrize });
  };

  return (
    <div className="dashboard-page">
      {/* Header */}
      <header className="dashboard-header" data-aos="fade-down">
        <h1>Welcome Back! 🎉</h1>
        <p>Here’s your lottery overview.</p>
      </header>

      {/* Stats Section */}
      <section className="stats-section" data-aos="fade-up">
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Tickets</h3>
            <p>{stats.totalTickets}</p>
          </div>
          <div className="stat-card">
            <h3>Upcoming Draws</h3>
            <p>{stats.upcomingDraws}</p>
          </div>
          <div className="stat-card">
            <h3>Total Prize Pool</h3>
            <p>₹{stats.totalPrize}</p>
          </div>
        </div>
      </section>

      {/* Purchased Tickets */}
      <section className="tickets-section" data-aos="fade-up">
        <h2>Your Purchased Tickets</h2>
        {tickets.length > 0 ? (
          <div className="tickets-grid">
            {tickets.map((ticket, idx) => (
              <div key={idx} className="ticket-card" data-aos="zoom-in">
                <div className="ticket-header">
                  <h3>{ticket.lotteryName}</h3>
                  <span>ID: #{ticket.lotteryId}</span>
                </div>

                <div className="ticket-numbers">
                  {ticket.ticketNumber.replace("LTY-", "").split("").map((num, i) => (
                    <span key={i} className="number">{num}</span>
                  ))}
                </div>

                <div className="ticket-footer">
                  <p>Price: ₹{ticket.price}</p>
                  <p>Status: Purchased</p>
                  <p>Draw Date: {ticket.date || new Date().toLocaleDateString()}</p>
                </div>

                <div className="ticket-qr">
                  <QRCodeSVG value={ticket.ticketNumber} size={80} bgColor="#ffd700" fgColor="#0d47a1" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-tickets">No tickets purchased yet. Buy your first ticket!</p>
        )}
      </section>

      {/* CTA */}
      <section className="cta-section" data-aos="fade-up">
        <button className="buy-btn" onClick={() => navigate("/lotteries")}>
          🎟️ Buy New Ticket
        </button>
      </section>
    </div>
  );
};

export default Dashboard;

