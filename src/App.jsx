import React from 'react'
import CinemaSeatBooking from './components/CinemaSeatBooking'

export default function App() {
  return <CinemaSeatBooking layout={{ rows: 8, seatsPerRow: 12, aislePosition: 5 }} seatTypes={{
    regular: { price: 150, name: "Regular", rows: [0, 1, 2] },
    premium: { price: 200, name: "Premium", rows: [3, 4, 5] },
    vip: { price: 350, name: "VIP", rows: [6, 7] }
  }} bookedSeats={["C2", "C4"]} onBookingComplete={(booking) => console.log(booking)}
  />
}
