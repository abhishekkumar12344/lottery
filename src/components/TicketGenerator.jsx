import React, { useEffect, useState, useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { LotteryContext } from "../context/LotteryContext";
import { QRCodeSVG } from "qrcode.react"; 
import "./TicketGenerator.css";
import AOS from "aos";
import "aos/dist/aos.css";

const TicketGenerator = () => {
  const { selectLottery, tickets: purchasedTickets } = useContext(LotteryContext); 
  const navigate = useNavigate();
  const location = useLocation();
  const { lottery } = location.state || {};

  const [tickets, setTickets] = useState([]);
  const [selectedTickets, setSelectedTickets] = useState([]);

  // Filter purchased tickets for current lottery
  const lotteryPurchasedTickets = purchasedTickets.filter(t => t.lotteryId === lottery?.id);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  useEffect(() => {
    if (!lottery) {
      navigate("/lottery-slots");
    } else {
      // Generate 20 random tickets
      const generatedTickets = Array.from({ length: 20 }, () =>
        "LTY-" + Math.floor(100000 + Math.random() * 900000)
      );
      setTickets(generatedTickets);
      selectLottery(lottery); // save current lottery in context
    }
  }, [lottery, navigate, selectLottery]);

  const handleSelect = (ticket) => {
    // Prevent selecting already purchased tickets
    if (lotteryPurchasedTickets.some(t => t.ticketNumber === ticket)) return;

    if (selectedTickets.includes(ticket)) {
      setSelectedTickets(selectedTickets.filter((t) => t !== ticket));
    } else {
      setSelectedTickets([...selectedTickets, ticket]);
    }
  };

  const handleProceedPayment = () => {
    if (selectedTickets.length === 0) {
      alert("⚠️ Please select at least one ticket!");
      return;
    }

    // Save selected tickets temporarily to localStorage for Payment page
    const ticketData = selectedTickets.map((ticket) => ({
      lotteryId: lottery.id,
      lotteryName: lottery.name,
      ticketNumber: ticket,
      price: lottery.price,
      date: lottery.date || new Date().toLocaleDateString(),
    }));
    localStorage.setItem("selectedTickets", JSON.stringify(ticketData));

    navigate("/payment");
  };

  if (!lottery) return null;

  return (
    <div className="ticket-generator-container" data-aos="fade-up">
      <h2>🎟 Tickets for {lottery.name}</h2>

      <div className="tickets-grid">
        {tickets.map((ticket) => {
          const isPurchased = lotteryPurchasedTickets.some(t => t.ticketNumber === ticket);
          const isSelected = selectedTickets.includes(ticket);

          return (
            <div
              key={ticket}
              className={`ticket-card ${isSelected ? "selected" : ""} ${isPurchased ? "purchased" : ""}`}
              onClick={() => handleSelect(ticket)}
              data-aos="zoom-in"
            >
              <div className="ticket-top">
                <h3 className="ticket-number">{ticket}</h3>
                <span className="ticket-price">₹{lottery.price}</span>
              </div>

              <div className="ticket-middle">
                <p className="winning-prize">Prize: {lottery.prize}</p>
              </div>

              <div className="ticket-bottom">
                <QRCodeSVG value={ticket} size={70} bgColor={isPurchased ? "#d3d3d3" : "#ffd700"} fgColor="#000" />
                {isPurchased && <span className="ticket-status">Purchased</span>}
              </div>
            </div>
          );
        })}
      </div>

      {selectedTickets.length > 0 && (
        <div className="mini-cart" data-aos="fade-up">
          <h3>🛒 Selected Tickets</h3>
          <ul>
            {selectedTickets.map((ticket) => (
              <li key={ticket}>{ticket} - ₹{lottery.price}</li>
            ))}
          </ul>
          <p>
            <strong>Total:</strong> ₹{selectedTickets.length * lottery.price}
          </p>
        </div>
      )}

      <button className="proceed-btn" onClick={handleProceedPayment}>
        💳 Proceed to Payment ({selectedTickets.length} Ticket
        {selectedTickets.length > 1 ? "s" : ""})
      </button>
    </div>
  );
};

export default TicketGenerator;
