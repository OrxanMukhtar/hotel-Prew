import { useState } from 'react'

export default function RoomCard({ room, onReserve }) {
  const [mainImage, setMainImage] = useState(room.images[0])
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightbox, setLightbox] = useState(false)

  const changeImage = (img, index) => {
    setMainImage(img)
    setActiveIndex(index)
  }

  return (
    <>
      <div className="room-card">
        <div className="room-images" onClick={() => setLightbox(true)}>
          <img src={mainImage} alt={room.name} />
        </div>
        <div className="room-info">
          <h3>{room.name}</h3>
          <p>{room.description}</p>
          <div className="gallery-thumbs">
            {room.images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt=""
                className={i === activeIndex ? 'active' : ''}
                onClick={() => changeImage(img, i)}
              />
            ))}
          </div>
          <button className="btn-primary" style={{ marginTop: 16, padding: 12 }} onClick={onReserve}>
            Reserve
          </button>
        </div>
      </div>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(false)}>
          <span className="lightbox-close" onClick={() => setLightbox(false)}>×</span>
          <img src={mainImage} alt={room.name} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </>
  )
}
