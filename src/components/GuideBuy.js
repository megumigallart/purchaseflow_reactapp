import React from 'react'
import gcashmini from '../images/gcashlogomini.png'

export const GuideBuy = () => {
  return (
    <div>
      <br />
      <div>
        <label>Payment Method</label>
        <div><img className="gcashmini" src={gcashmini} alt="gcash"></img></div>
      </div>
      <h5>STANDARD SHIPPING IN THE PHILIPPINES ₱200</h5>
      <p>Ships from <label>Pioneer St., Mandaluyong City</label>~ Silang, Cavite guaranteed by<a>(3-6) November</a></p>
    </div>
  )
}

export default GuideBuy
