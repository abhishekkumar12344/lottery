import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(7200); // 2 hours in seconds

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (secs) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${h.toString().padStart(2, "0")}h : ${m
      .toString()
      .padStart(2, "0")}m : ${s.toString().padStart(2, "0")}s`;
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-left">
          <h1>🎉 Win Big with Every Ticket</h1>
          <p>Secure, fast, and fair online lottery experience.</p>
          <button className="cta-button" onClick={() => navigate("/lotteries")}>
            Buy Ticket Now
          </button>
        </div>
        <div className="hero-right">
          <div className="jackpot-box">
            <h2>Current Jackpot</h2>
            <p className="jackpot-amount">₹1,250,000</p>
            <p className="countdown">Next Draw in: {formatTime(timeLeft)}</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="steps">
        <h2>How It Works</h2>
        <div className="step-cards">
          <div className="step-card">🎟 Pick your numbers</div>
          <div className="step-card">💳 Buy your ticket</div>
          <div className="step-card">🎯 Check results</div>
        </div>
      </section>

      {/* Sample Lottery Ticket */}
      <section className="ticket-preview">
        <h2>Sample Lottery Ticket</h2>
        <div className="ticket-card">
          <div className="ticket-header">
            <h3>🎟️ Lottery #12345</h3>
            <span className="ticket-price">₹50</span>
          </div>
          <div className="ticket-body">
            <p className="ticket-title">Your Numbers</p>
            <div className="ticket-numbers">
              {[5, 12, 23, 34, 41, 48].map((n, i) => (
                <span key={i}>{n}</span>
              ))}
            </div>
            <p className="ticket-prize">Prize: ₹10,000</p>
          </div>
          <button className="buy-btn" onClick={() => navigate("/lotteries")}>
            Buy Ticket
          </button>
        </div>
      </section>

      {/* Live Winners */}
      <section className="winners">
        <h2>Recent Winners 🏆</h2>
        <div className="winner-marquee">
          🎉 Priya from Mumbai won ₹500 | 🎉 John from Delhi won ₹250 | 🎉
          Ayesha from Pune won ₹100 | 🎉 Raj from Bangalore won ₹1000
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <h2>Why Choose Us?</h2>
        <div className="feature-cards">
          <div className="feature-card">🔒 Secure & Trusted</div>
          <div className="feature-card">⚡ Instant Ticket Generation</div>
          <div className="feature-card">🎯 Fair & Transparent Draws</div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <h2>What Players Say</h2>
        <div className="testimonial-cards">
          <div className="testimonial-card">
            ⭐⭐⭐⭐⭐
            <p>"I won ₹200 last week, amazing experience!"</p>
            <span>- Priya</span>
          </div>
          <div className="testimonial-card">
            ⭐⭐⭐⭐⭐
            <p>"Secure and fast payments, I trust this site."</p>
            <span>- Arjun</span>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter">
        <h2>Stay Updated</h2>
        <p>Subscribe for jackpot alerts and latest results.</p>
        <form>
          <input type="email" placeholder="Enter your email" required />
          <button type="submit">Subscribe</button>
        </form>
      </section>
    </div>
  );
};

export default Home;
