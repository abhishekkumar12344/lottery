import React, { useContext, useEffect, useState } from "react";
import { LotteryContext } from "../context/LotteryContext";
import AOS from "aos";
import "aos/dist/aos.css";
import { useNavigate } from "react-router-dom";
import { FaTicketAlt, FaStar, FaClock } from "react-icons/fa";
import "./Lotteries.css";

const Lotteries = () => {
  const { lotteries, getLotteryProgress } = useContext(LotteryContext);
  const [timeLefts, setTimeLefts] = useState({});
  const [activeTab, setActiveTab] = useState("active");
  const [currentFeatured, setCurrentFeatured] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  // Countdown timer for lotteries
  useEffect(() => {
    const interval = setInterval(() => {
      const newTimeLefts = {};
      lotteries.forEach((lottery) => {
        const target = new Date(lottery.date).getTime();
        const now = new Date().getTime();
        const distance = target - now;
        if (distance <= 0) {
          newTimeLefts[lottery.id] = "Expired";
        } else {
          const days = Math.floor(distance / (1000 * 60 * 60 * 24));
          const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
          const minutes = Math.floor((distance / (1000 * 60)) % 60);
          newTimeLefts[lottery.id] = `${days}d ${hours}h ${minutes}m`;
        }
      });
      setTimeLefts(newTimeLefts);
    }, 1000);
    return () => clearInterval(interval);
  }, [lotteries]);

  // Featured and active lotteries
  const activeLotteries = lotteries.filter(
    (lottery) => timeLefts[lottery.id] !== "Expired"
  );
  const expiredLotteries = lotteries.filter(
    (lottery) => timeLefts[lottery.id] === "Expired"
  );
  const featuredLotteries = activeLotteries.slice(0, 3);

  // Navigate to LotterySlot page
  const handleShowSlot = (lottery) => {
    navigate("/lottery-slots", { state: { lottery } });
  };

  // Carousel for featured lotteries
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFeatured((prev) => (prev + 1) % featuredLotteries.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [featuredLotteries.length]);

  return (
    <section className="lotteries-page container" data-aos="fade-up">
      {/* Hero Section */}
      <div className="hero-banner" data-aos="fade-down">
        <div className="hero-content">
          <h1>🎉 Win Big with Our Exciting Lotteries!</h1>
          <p>Join now — tickets start from just ₹10 and your dreams await!</p>
          <button className="cta-btn" onClick={() => navigate("/lotteries")}>
            Explore Now <FaTicketAlt />
          </button>
        </div>
        <img
          src="https://media.istockphoto.com/id/477903467/photo/buying-luck.jpg?s=612x612&w=0&k=20&c=Xy3Joo7d5HCvsSwbwtgkFFA9ykI2nOVSy2H5IQzPLJg="
          alt="Lottery Banner"
          className="hero-img"
        />
      </div>

      {/* Featured Lotteries */}
      {featuredLotteries.length > 0 && (
        <div className="featured-section" data-aos="zoom-in">
          <h2 className="section-title">⭐ Featured Lotteries</h2>
          <div className="carousel-container">
            <div
              className="carousel-slide"
              style={{ transform: `translateX(-${currentFeatured * 100}%)` }}
            >
              {featuredLotteries.map((lottery) => (
                <div key={lottery.id} className="featured-card">
                  <img
                    src={lottery.img}
                    alt={lottery.name}
                    className="featured-img"
                  />
                  <div className="featured-info">
                    <h3>{lottery.name}</h3>
                    <p>Prize: {lottery.prize}</p>
                    <p>
                      Draw In: <FaClock /> {timeLefts[lottery.id]}
                    </p>
                    <button
                      className="show-slot-btn featured-slot"
                      onClick={() => handleShowSlot(lottery)}
                    >
                      Show Slot
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="carousel-dots">
              {featuredLotteries.map((_, idx) => (
                <span
                  key={idx}
                  className={`dot ${idx === currentFeatured ? "active" : ""}`}
                  onClick={() => setCurrentFeatured(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="tabs-section" data-aos="fade-up">
        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === "active" ? "active" : ""}`}
            onClick={() => setActiveTab("active")}
          >
            Active Lotteries
          </button>
          <button
            className={`tab-btn ${activeTab === "expired" ? "active" : ""}`}
            onClick={() => setActiveTab("expired")}
          >
            Past Lotteries
          </button>
        </div>

        {/* Active Lotteries Grid */}
        {activeTab === "active" && (
          <div className="lottery-grid">
            {activeLotteries.map((lottery, index) => (
              <div
                key={lottery.id}
                className="lottery-card"
                data-aos="zoom-in"
                data-aos-delay={index * 100}
              >
                <div className="ticket-header">
                  <h3>{lottery.name}</h3>
                  <span className="ticket-id">ID: #{lottery.id}</span>
                </div>
                <img
                  src={lottery.img}
                  alt={lottery.name}
                  className="lottery-img"
                />
                <div className="lottery-info">
                  <p>{lottery.description}</p>
                  <p>
                    Prize: <FaStar /> {lottery.prize}
                  </p>
                  <p>Price: ₹{lottery.price}</p>
                  <p>
                    Draw In: <FaClock /> {timeLefts[lottery.id]}
                  </p>
                  <div className="progress-bar">
                    <div
                      className="progress"
                      style={{ width: `${getLotteryProgress(lottery.id)}%` }}
                    ></div>
                  </div>
                  <button
                    className="show-slot-btn"
                    onClick={() => handleShowSlot(lottery)}
                  >
                    Show Slot
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Expired Lotteries */}
        {activeTab === "expired" && (
          <div className="lottery-grid">
            {expiredLotteries.map((lottery, index) => (
              <div
                key={lottery.id}
                className="lottery-card expired"
                data-aos="zoom-in"
                data-aos-delay={index * 100}
              >
                <div className="ticket-header">
                  <h3>{lottery.name} (Ended)</h3>
                  <span className="ticket-id">ID: #{lottery.id}</span>
                </div>
                <img
                  src={lottery.img}
                  alt={lottery.name}
                  className="lottery-img"
                />
                <div className="lottery-info">
                  <p>{lottery.description}</p>
                  <p>
                    Prize: {lottery.prize} - <strong>Winner Announced!</strong>
                  </p>
                  <button
                    className="view-btn"
                    onClick={() => navigate("/results")}
                  >
                    View Results
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* How To Play Section */}
      <div className="how-to-play-section" data-aos="fade-up">
        <h2>How to Play</h2>
        <div className="steps">
          <div className="step">1️⃣ Choose a lottery</div>
          <div className="step">2️⃣ Select your ticket</div>
          <div className="step">3️⃣ Make a payment & wait for results!</div>
        </div>
      </div>
    </section>
  );
};

export default Lotteries;