import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import AOS from "aos";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Lotteries from "./pages/Lotteries";
import BuyTicket from "./pages/BuyTicket";
import Results from "./pages/Results";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About";
import Contact from "./pages/Contact";
import PaymentForm from "./components/PaymentForm";
import TicketGenerator from "./components/TicketGenerator";
import LotterySlot from "./pages/LotterySlot"; // ✅ Import the new page
import { LotteryProvider } from "./context/LotteryContext";
import { ThemeProvider } from "./context/ThemeContext";

const App = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <ThemeProvider>
      <LotteryProvider>
        <div className="app">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/lotteries" element={<Lotteries />} />
              <Route path="/buy/:id" element={<BuyTicket />} />
              <Route path="/results" element={<Results />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />

              {/* Ticket buying system */}
              <Route path="/payment" element={<PaymentForm />} />
              <Route path="/ticket-generator" element={<TicketGenerator />} />

              {/* ✅ New route for Lottery Slot page */}
              <Route path="/lottery-slots" element={<LotterySlot />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </LotteryProvider>
    </ThemeProvider>
  );
};

export default App;
