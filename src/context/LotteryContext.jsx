import React, { createContext, useState, useEffect } from 'react';

export const LotteryContext = createContext();

export const LotteryProvider = ({ children }) => {
  const [lotteries] = useState([
    {
      id: '1',
      name: 'Daily Jackpot',
      prize: '₹50,000',
      date: '2025-10-10',
      price: 100,
      img: 'https://imgs.search.brave.com/x9krw4rlKIz3F5JVb_FVqs4jUrz5_fVUyE303VKVdIs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvNDY3/MTQ4MjU5L3Bob3Rv/L2dlb3JnaWEtbG90/dGVyeS10aWNrZXRz/LmpwZz9zPTYxMng2/MTImdz0wJms9MjAm/Yz1zMnkxMkllQ2N6/TDlNQ1hZQVcxOTJE/ekpFc0lzVDdTNjN0/Z1RsdnF5UExVPQ',
      category: 'Daily',
      ticketsSold: 120,
      maxTickets: 500,
      featured: true,
      description: 'Win the daily jackpot and start your day with a fortune!'
    },
    {
      id: '2',
      name: 'Mega Win',
      prize: '₹1,00,000',
      date: '2025-10-15',
      price: 200,
      img: 'https://media.istockphoto.com/id/516138926/vector/lottery-scratch-and-win-card.jpg?s=2048x2048&w=is&k=20&c=Zrm6HSQ-29xthpvgVqIxmGJudrKz35zuAAVzK-b2S7w=',
      category: 'Mega',
      ticketsSold: 350,
      maxTickets: 500,
      featured: false,
      description: 'Mega prize for the brave! Try your luck now.'
    },
    {
      id: '3',
      name: 'Lucky Seven',
      prize: '₹75,000',
      date: '2025-10-20',
      price: 150,
      img: 'https://media.istockphoto.com/id/2210758874/vector/colorful-admit-one-ticket-collection.jpg?s=2048x2048&w=is&k=20&c=BizRO9Lvfl0lQzxHUbufC3tkkkvUnJ00hbr9Vyd5PjM=',
      category: 'Special',
      ticketsSold: 200,
      maxTickets: 500,
      featured: false,
      description: 'The lucky seven brings you fortune and excitement!'
    }
  ]);

  const [tickets, setTickets] = useState(() => {
    // Load tickets from localStorage on initial load
    const saved = localStorage.getItem('tickets');
    return saved ? JSON.parse(saved) : [];
  });

  const [selectedLottery, setSelectedLottery] = useState(null);
  const [latestTicket, setLatestTicket] = useState(null);

  // Save tickets to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('tickets', JSON.stringify(tickets));
  }, [tickets]);

  // Add one or multiple tickets
  const addTickets = (newTickets) => {
    setTickets(prev => [...prev, ...newTickets]);
    setLatestTicket(newTickets[newTickets.length - 1]);
  };

  const selectLottery = (lottery) => setSelectedLottery(lottery);

  const getFeaturedLotteries = () => lotteries.filter(l => l.featured);
  const getUpcomingLotteries = () => lotteries.filter(l => new Date(l.date) > new Date());
  const getLotteryProgress = (id) => {
    const lottery = lotteries.find(l => l.id === id);
    return lottery ? (lottery.ticketsSold / lottery.maxTickets) * 100 : 0;
  };

  return (
    <LotteryContext.Provider
      value={{
        lotteries,
        tickets,
        addTickets,        // multiple tickets
        selectedLottery,
        selectLottery,
        latestTicket,
        getFeaturedLotteries,
        getUpcomingLotteries,
        getLotteryProgress
      }}
    >
      {children}
    </LotteryContext.Provider>
  );
};
