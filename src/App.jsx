import { useState } from 'react'
import { motion } from 'framer-motion'
import { rooms, WHATSAPP_NUMBER } from './data/rooms'
import RoomCard from './components/RoomCard'
import BookingModal from './components/BookingModal'

const reviews = [
  { text: "Absolute silence and pure nature. The fireplace and the mist made it unforgettable.", author: "Elena R.", stars: 5 },
  { text: "We needed to disappear. This cabin delivered perfect peace. Already planning the return.", author: "James & Sofia", stars: 5 },
  { text: "Every detail felt intentional. The hot springs nearby were the perfect complement.", author: "Mika T.", stars: 5 },
]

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

      <motion.section
        className="hero"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1>ALONE</h1>
        <div className="subtitle">Cabin No. 7 · The Hermitage Collection</div>
      </motion.section>

      <motion.div
        className="booking-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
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
      </motion.div>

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
          {rooms.map((room, i) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <RoomCard room={room} onReserve={() => openBooking(room.id)} />
            </motion.div>
          ))}
        </div>
      </section>

      <section className="reviews-section">
        <h2>Guest Voices</h2>
        <div className="reviews-grid">
          {reviews.map((r, i) => (
            <div key={i} className="review-card">
              <div className="stars">{'★'.repeat(r.stars)}</div>
              <p style={{ marginTop: 8, fontSize: 15, lineHeight: 1.5 }}>"{r.text}"</p>
              <div className="author">— {r.author}</div>
            </div>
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
