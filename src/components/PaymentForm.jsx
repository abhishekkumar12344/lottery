import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { LotteryContext } from "../context/LotteryContext";
import "./PaymentForm.css";
import AOS from "aos";
import "aos/dist/aos.css";

const PaymentForm = () => {
  const { addTicket } = useContext(LotteryContext);
  const navigate = useNavigate();

  // Load selected tickets from localStorage
  const selectedTickets = JSON.parse(localStorage.getItem("selectedTickets")) || [];
  const totalAmount = selectedTickets.reduce((sum, ticket) => sum + ticket.price, 0);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    paymentMethod: "card", // card, googlepay, phonepay, paytm
  });

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  // Fake expiry validation
  const validateExpiry = (exp) => {
    if (!/^\d{2}\/\d{2}$/.test(exp)) return false;
    const [mmStr, yyStr] = exp.split("/");
    const mm = parseInt(mmStr, 10);
    const yy = parseInt(yyStr, 10);
    if (mm < 1 || mm > 12) return false;

    const current = new Date();
    const fullYear = 2000 + yy;
    const expDate = new Date(fullYear, mm, 0, 23, 59, 59); // end of month
    return expDate >= current;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePayment = () => {
    if (!formData.name || !formData.email || !formData.paymentMethod) {
      alert("⚠️ Please fill all required fields!");
      return;
    }

    if (selectedTickets.length === 0) {
      alert("⚠️ No tickets selected! Please go back and select tickets.");
      navigate("/lotteries");
      return;
    }

    if (formData.paymentMethod === "card") {
      if (!formData.cardNumber || formData.cardNumber.length < 12) {
        alert("⚠️ Enter a valid card number!");
        return;
      }
      if (!formData.expiry || !validateExpiry(formData.expiry)) {
        alert("⚠️ Enter a valid expiry month/year!");
        return;
      }
      if (!formData.cvv || formData.cvv.length < 3) {
        alert("⚠️ Enter a valid CVV!");
        return;
      }
    }

    // Simulate payment success
    setTimeout(() => {
      alert(`✅ Payment Successful! ${selectedTickets.length} ticket(s) purchased.`);

      // Save tickets to context with purchased status
      selectedTickets.forEach(ticket => {
        addTicket({
          ...ticket,
          status: "Purchased",
          buyerName: formData.name,
          buyerEmail: formData.email,
          paymentMethod: formData.paymentMethod,
          boughtAt: new Date().toLocaleString(),
        });
      });

      // Clear temporary selected tickets
      localStorage.removeItem("selectedTickets");

      // Redirect to Dashboard
      navigate("/dashboard");
    }, 1000);
  };

  return (
    <div className="payment-container" data-aos="fade-up">
      <div className="payment-card">
        <h2>🎟️ Lottery Ticket Payment</h2>

        {selectedTickets.length > 0 && (
          <div className="selected-ticket-info">
            <h3>🛒 Selected Tickets</h3>
            <ul>
              {selectedTickets.map(ticket => (
                <li key={ticket.ticketNumber}>
                  {ticket.ticketNumber} - {ticket.lotteryName} - ₹{ticket.price}
                </li>
              ))}
            </ul>
            <p><strong>Total Amount:</strong> ₹{totalAmount}</p>
          </div>
        )}

        <p className="payment-subtext">
          Fill your details to purchase your lucky lottery ticket(s) securely.
        </p>

        <form className="payment-form" onSubmit={e => e.preventDefault()}>
          <label>Full Name</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />

          <label>Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />

          <label>Payment Method</label>
          <select name="paymentMethod" value={formData.paymentMethod} onChange={handleChange}>
            <option value="card">Card</option>
            <option value="googlepay">Google Pay</option>
            <option value="phonepay">PhonePe</option>
            <option value="paytm">Paytm</option>
          </select>

          {formData.paymentMethod === "card" && (
            <>
              <label>Card Number</label>
              <input type="text" name="cardNumber" placeholder="xxxx-xxxx-xxxx-xxxx" value={formData.cardNumber} onChange={handleChange} maxLength={19} required />

              <div className="card-row">
                <div>
                  <label>Expiry (MM/YY)</label>
                  <input type="text" name="expiry" placeholder="MM/YY" value={formData.expiry} onChange={handleChange} maxLength={5} required />
                </div>

                <div>
                  <label>CVV</label>
                  <input type="password" name="cvv" placeholder="***" value={formData.cvv} onChange={handleChange} maxLength={4} required />
                </div>
              </div>
            </>
          )}

          {(formData.paymentMethod === "googlepay" ||
            formData.paymentMethod === "phonepay" ||
            formData.paymentMethod === "paytm") && (
            <div className="qr-code">
              <p>Scan this QR code with your {formData.paymentMethod} app to pay (demo)</p>
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?data=PAY-${formData.paymentMethod.toUpperCase()}&size=150x150`}
                alt={`${formData.paymentMethod} QR Code`}
              />
            </div>
          )}

          <button type="button" className="pay-btn" onClick={handlePayment}>
            💳 Pay ₹{totalAmount} Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default PaymentForm;
