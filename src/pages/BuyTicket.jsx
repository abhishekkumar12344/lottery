import React, { useContext, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { LotteryContext } from "../context/LotteryContext";
import AOS from "aos";
import "aos/dist/aos.css";
import "./BuyTicket.css";

const BuyTicket = () => {
  const { lotteries } = useContext(LotteryContext);
  const { id } = useParams();
  const navigate = useNavigate();

  const lottery = lotteries.find((item) => item.id === parseInt(id));

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const handleBuy = () => {
    // Pass price and lottery name to PaymentForm
    navigate("/payment", {
      state: {
        amount: lottery.price,
        lotteryName: lottery.name,
      },
    });
  };

  if (!lottery) {
    return (
      <div className="buyticket-error" data-aos="fade-up">
        <h2>Lottery not found ❌</h2>
        <p>Please return to the lottery list and choose again.</p>
      </div>
    );
  }

  return (
    <div className="buyticket-container" data-aos="fade-up">
      <div className="buyticket-card">
        <img
          src={lottery.image}
          alt={lottery.name}
          className="buyticket-image"
        />

        <div className="buyticket-info">
          <h2>{lottery.name}</h2>
          <p className="desc">{lottery.description}</p>

          <div className="details">
            <p>
              <strong>Price:</strong> ₹{lottery.price}
            </p>
            <p>
              <strong>Draw Date:</strong> {lottery.date}
            </p>
          </div>

          <button className="buy-btn" onClick={handleBuy}>
            🎟️ Buy This Ticket
          </button>
        </div>
      </div>
    </div>
  );
};

export default BuyTicket;
