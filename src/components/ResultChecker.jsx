import React, { useState } from 'react'

const ResultChecker = ({winning}) => {
  const [input, setInput] = useState('')
  const [match, setMatch] = useState(null)

  const check = () => {
    const nums = input.split(',').map(s=>parseInt(s.trim())).filter(Boolean)
    const m = nums.filter(n=>winning.includes(n)).length
    setMatch(m)
  }

  return (
    <div className="result-checker" data-aos="fade-up">
      <h3>Check Your Ticket</h3>
      <input placeholder="Enter your numbers e.g. 5,12,23,34,45,50" value={input} onChange={e=>setInput(e.target.value)} />
      <button className="btn" onClick={check}>Check</button>
      {match !== null && (
        <p className="match-msg">You matched <strong>{match}</strong> number{match!==1?'s':''} {match===6 ? '— JACKPOT! 🎉' : ''}</p>
      )}
    </div>
  )
}

export default ResultChecker
