import { useState, useEffect } from 'react'

export default function BookingModal({ isOpen, onClose, preselectedRoomId, rooms, whatsappNumber }) {
  const [roomId, setRoomId] = useState(preselectedRoomId || rooms[0]?.id || '')
  const [checkin, setCheckin] = useState('')
  const [checkout, setCheckout] = useState('')
  const [guests, setGuests] = useState('2')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [requests, setRequests] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)
  const [priceInfo, setPriceInfo] = useState(null)

  useEffect(() => {
    if (preselectedRoomId) setRoomId(preselectedRoomId)
  }, [preselectedRoomId])

  useEffect(() => {
    if (!checkin || !checkout || !roomId) {
      setPriceInfo(null)
      return
    }
    const room = rooms.find(r => r.id === roomId)
    if (!room) return
    const nights = Math.max(1, Math.ceil((new Date(checkout) - new Date(checkin)) / (1000 * 60 * 60 * 24)))
    const total = nights * room.price
    setPriceInfo({ total, nights, price: room.price })
  }, [checkin, checkout, roomId, rooms])

  const handleSubmit = (e) => {
    e.preventDefault()
    const room = rooms.find(r => r.id === roomId)
    if (!room || !checkin || !checkout) return

    const nights = Math.max(1, Math.ceil((new Date(checkout) - new Date(checkin)) / (1000 * 60 * 60 * 24)))
    const total = nights * room.price

    const message = `NEW RESERVATION REQUEST — RECLUSIA

Room: ${room.name}
Price: $${room.price}/night
Dates: ${checkin} → ${checkout} (${nights} nights)
Total Estimate: $${total}
Guests: ${guests}

Guest Name: ${name}
Email: ${email}
Phone: ${phone || 'Not provided'}

Special Requests:
${requests || 'None'}`

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    const link = document.createElement('a')
    link.href = url
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    setShowSuccess(true)
  }

  const today = new Date().toISOString().split('T')[0]

  if (!isOpen) return null

  return (
    <div className="modal active" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-content">
        <h2>Reserve Your Sanctuary</h2>

        {!showSuccess ? (
          <form className="full-form" onSubmit={handleSubmit}>
            <label>Room Type</label>
            <select value={roomId} onChange={(e) => setRoomId(e.target.value)} required>
              {rooms.map(r => (
                <option key={r.id} value={r.id}>{r.name}</option>
              ))}
            </select>

            <label>Check-in</label>
            <input type="date" value={checkin} onChange={(e) => setCheckin(e.target.value)} min={today} required />

            <label>Check-out</label>
            <input type="date" value={checkout} onChange={(e) => setCheckout(e.target.value)} min={today} required />

            {priceInfo && (
              <div className="price-display">
                <div style={{ fontSize: 13, opacity: 0.8 }}>Estimated Total</div>
                <div className="total">${priceInfo.total}</div>
                <div style={{ fontSize: 13, opacity: 0.7, marginTop: 2 }}>
                  {priceInfo.nights} night{priceInfo.nights > 1 ? 's' : ''} × ${priceInfo.price}/night
                </div>
              </div>
            )}

            <label>Guests</label>
            <select value={guests} onChange={(e) => setGuests(e.target.value)} required>
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
            </select>

            <label>Full Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required placeholder="Your full name" />

            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@email.com" />

            <label>Phone</label>
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+994 XX XXX XX XX" />

            <label>Special Requests</label>
            <textarea value={requests} onChange={(e) => setRequests(e.target.value)} placeholder="Arrival time, dietary needs, celebrations..." />

            <button type="submit" className="btn-primary" style={{ marginTop: 24 }}>
              Confirm Reservation Request
            </button>
            <button type="button" className="btn-primary" style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.3)', color: 'white', marginTop: 10 }} onClick={onClose}>
              Cancel
            </button>
          </form>
        ) : (
          <div className="success-msg">
            <h3>Request Received</h3>
            <p>Your reservation request has been prepared.<br />WhatsApp will open with the details ready to send to the hotel.</p>
            <p style={{ marginTop: 16, opacity: 0.7, fontSize: 14 }}>No full details are shown here.</p>
            <button className="btn-primary" style={{ marginTop: 24 }} onClick={onClose}>Close</button>
          </div>
        )}
      </div>
    </div>
  )
}
