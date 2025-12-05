import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import "./LotterySlot.css";

const LotterySlot = () => {
  const navigate = useNavigate();

  const slots = [
    { id: 1, name: "Morning Draw", time: "10:00 AM", prize: "₹10,000", price: 50 },
    { id: 2, name: "Afternoon Draw", time: "2:00 PM", prize: "₹15,000", price: 75 },
    { id: 3, name: "Evening Draw", time: "6:00 PM", prize: "₹25,000", price: 100 },
    { id: 4, name: "Night Draw", time: "10:00 PM", prize: "₹50,000", price: 150 },
  ];

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const handleBuyNow = (slot) => {
    navigate("/ticket-generator", { state: { lottery: slot } });
  };

  return (
    <div className="lottery-slot-container" data-aos="fade-up">
      <h2>🎰 Available Lottery Slots Today</h2>
      <p>Select your favorite slot and try your luck!</p>

      <div className="slot-grid">
        {slots.map((slot) => (
          <div key={slot.id} className="slot-card" data-aos="zoom-in">
            <h3>{slot.name}</h3>
            <p>🕓 Time: {slot.time}</p>
            <p>🏆 Prize: {slot.prize}</p>
            <p>💰 Ticket Price: ₹{slot.price}</p>
            <button className="buy-ticket-btn" onClick={() => handleBuyNow(slot)}>
              🎟 Buy Ticket
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LotterySlot;
