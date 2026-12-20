import { useState } from 'react'
import { rooms, WHATSAPP_NUMBER } from './data/rooms'
import RoomCard from './components/RoomCard'
import BookingModal from './components/BookingModal'

function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedRoom, setSelectedRoom] = useState(null)

  const openBooking = (roomId = null) => {
    setSelectedRoom(roomId)
    setModalOpen(true)
  }

  return (
    <>
      <div className="bg" />
      <div className="user-icon" title="User account (coming soon)">👤</div>

      <section className="hero">
        <h1>ALONE</h1>
        <div className="subtitle">Cabin No. 7 · The Hermitage Collection</div>
      </section>

      <div className="booking-card">
        <div className="form-row" onClick={() => openBooking()}>
          <span>📅</span>
          <span>Dates (From – To)</span>
        </div>
        <div className="form-row" onClick={() => openBooking()}>
          <span>👤</span>
          <span>Guests (1–2 Persons)</span>
        </div>
        <button className="btn-primary" onClick={() => openBooking()}>
          Check Availability
        </button>
      </div>

      <div className="amenities-card">
        <div className="amenities">
          <div className="amenity"><div className="icon">🛏️</div>1 Bedroom</div>
          <div className="amenity"><div className="icon">📶</div>Wifi</div>
          <div className="amenity"><div className="icon">🔥</div>Fireplace</div>
          <div className="amenity"><div className="icon">♨️</div>Natural Hot Springs<br />(Nearby)</div>
        </div>
        <div className="preview-row">
          <img src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=400&q=70" alt="Bedroom" />
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=70" alt="Fireplace" />
          <div>
            <div className="stars">★★★★★</div>
            <div style={{ fontSize: 14, marginTop: 4 }}>A true sanctuary.<br />Perfect peace.</div>
          </div>
        </div>
      </div>

      <section className="rooms-section">
        <h2>The Collection</h2>
        <div className="room-grid">
          {rooms.map(room => (
            <RoomCard key={room.id} room={room} onReserve={() => openBooking(room.id)} />
          ))}
        </div>
      </section>

      <footer>
        RECLUSIA · The Hermitage Collection · Secluded luxury in the mist<br />
        © 2026 All rights reserved. Reservations are confirmed by our team.
      </footer>

      <BookingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        preselectedRoomId={selectedRoom}
        rooms={rooms}
        whatsappNumber={WHATSAPP_NUMBER}
      />
    </>
  )
}

export default App
