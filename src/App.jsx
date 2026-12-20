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

const experiences = [
  { title: "Private Cabin", desc: "Your own secluded wooden sanctuary surrounded by ancient pines.", icon: "cabin" },
  { title: "Stone Fireplace", desc: "Warm evenings by the fire with the sound of the forest.", icon: "fire" },
  { title: "Natural Hot Springs", desc: "A short walk to geothermal pools hidden in the mist.", icon: "spring" },
  { title: "Total Silence", desc: "No neighbors, no noise — only the wind through the trees.", icon: "silence" },
]

function Icon({ type }) {
  const style = { width: 28, height: 28, stroke: "currentColor", fill: "none", strokeWidth: 1.5 }
  if (type === "calendar") return (
    <svg {...style} viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
  )
  if (type === "user") return (
    <svg {...style} viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
  )
  if (type === "cabin") return (
    <svg {...style} viewBox="0 0 24 24"><path d="M3 21h18"/><path d="M5 21V8l7-5 7 5v13"/><path d="M9 21v-6h6v6"/></svg>
  )
  if (type === "fire") return (
    <svg {...style} viewBox="0 0 24 24"><path d="M12 2c1 3 3 5 3 8a5 5 0 0 1-10 0c0-3 2-5 3-8"/><path d="M12 22c2 0 4-1 4-3s-2-3-4-5c-2 2-4 3-4 5s2 3 4 3z"/></svg>
  )
  if (type === "spring") return (
    <svg {...style} viewBox="0 0 24 24"><path d="M12 22c4 0 7-2 7-6s-3-6-7-10c-4 4-7 6-7 10s3 6 7 6z"/><path d="M12 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/></svg>
  )
  if (type === "silence") return (
    <svg {...style} viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
  )
  return null
}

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
      <div className="user-icon" title="User account (coming soon)">
        <Icon type="user" />
      </div>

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
          <Icon type="calendar" />
          <span>Dates (From – To)</span>
        </div>
        <div className="form-row" onClick={() => openBooking()}>
          <Icon type="user" />
          <span>Guests (1–2 Persons)</span>
        </div>
        <button className="btn-primary" onClick={() => openBooking()}>
          Check Availability
        </button>
      </motion.div>

      <section className="experience-section">
        <h2>The Experience</h2>
        <div className="experience-grid">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              className="experience-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="exp-icon"><Icon type={exp.icon} /></div>
              <h3>{exp.title}</h3>
              <p>{exp.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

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
