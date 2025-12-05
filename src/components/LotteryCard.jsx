import React from 'react'
import { Link } from 'react-router-dom'
import './LotteryCard.css'

const LotteryCard = ({lottery}) => (
  <div className="lottery-card" data-aos="fade-up">
    <img src={lottery.img} alt={lottery.name} />
    <div className="info">
      <h3>{lottery.name}</h3>
      <p className="prize">Prize: <strong>{lottery.prize}</strong></p>
      <p>Draw: {lottery.date}</p>
      <p>Price: ₹{lottery.price}</p>
      <Link to={`/buy/${lottery.id}`} className="btn">Buy Now</Link>
    </div>
  </div>
)

export default LotteryCard
