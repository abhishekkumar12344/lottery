import React, { useContext, useState, useEffect } from "react";
import "./Results.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { LotteryContext } from "../context/LotteryContext";
import { useNavigate } from "react-router-dom";

const Result = () => {
  const { lotteries, tickets } = useContext(LotteryContext);
  const [latestResult, setLatestResult] = useState(null);
  const [ticketId, setTicketId] = useState("");
  const [checkResult, setCheckResult] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
    // Show the latest lottery result as featured
    if (lotteries.length > 0) {
      const sorted = [...lotteries].sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      );
      setLatestResult(sorted[0]);
    }
  }, [lotteries]);

  const handleCheckTicket = () => {
    const ticket = tickets.find((t) => t.id === ticketId);
    if (!ticket) {
      setCheckResult("❌ Ticket not found!");
      return;
    }
    if (ticketId === latestResult.id) {
      setCheckResult("🎉 Congratulations! Your ticket won!");
    } else {
      setCheckResult("😢 Sorry, better luck next time.");
    }
  };

  return (
    <div className="result-page">
      <header className="result-header" data-aos="fade-down">
        <h1>🎉 Lottery Results</h1>
        <p>Check the latest winning numbers and see if you’re a winner!</p>
      </header>

      {latestResult && (
        <section className="featured-result" data-aos="fade-up">
          <h2>🏆 Featured Winning Lottery</h2>
          <div className="ticket-card">
            <div className="ticket-header">
              <h3>{latestResult.name}</h3>
              <span>ID: #{latestResult.id}</span>
            </div>
            <img
              src={latestResult.img}
              alt={latestResult.name}
              className="lottery-img"
            />
            <div className="numbers">
              {Array.from({ length: 6 }, () =>
                Math.floor(Math.random() * 50) + 1
              ).map((num, i) => (
                <span key={i} className="number">
                  {num}
                </span>
              ))}
            </div>
            <div className="ticket-footer">
              <p>Prize: {latestResult.prize}</p>
              <p>Date: {latestResult.date}</p>
            </div>
          </div>
        </section>
      )}

      <section className="check-ticket" data-aos="fade-up">
        <h2>🔎 Check Your Ticket</h2>
        <div className="ticket-checker">
          <input
            type="text"
            placeholder="Enter your Ticket ID"
            value={ticketId}
            onChange={(e) => setTicketId(e.target.value)}
          />
          <button onClick={handleCheckTicket}>Check Result</button>
        </div>
        {checkResult && <p className="check-result">{checkResult}</p>}
      </section>

      <section className="past-results" data-aos="fade-up">
        <h2>📜 Past Results</h2>
        <div className="results-grid">
          {lotteries.map((lottery) => (
            <div key={lottery.id} className="ticket-card">
              <div className="ticket-header">
                <h3>{lottery.name}</h3>
                <span>ID: #{lottery.id}</span>
              </div>
              <div className="numbers">
                {Array.from({ length: 6 }, () =>
                  Math.floor(Math.random() * 50) + 1
                ).map((num, i) => (
                  <span key={i} className="number">
                    {num}
                  </span>
                ))}
              </div>
              <div className="ticket-footer">
                <p>Prize: {lottery.prize}</p>
                <p>Date: {lottery.date}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section" data-aos="fade-up">
        <button className="buy-btn" onClick={() => navigate("/lotteries")}>
          🎟️ Buy Next Ticket
        </button>
      </section>
    </div>
  );
};

export default Result;
