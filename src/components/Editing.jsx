import { useState } from "react";
import { motion } from "framer-motion";
import "./Editing.css";

export const Editing = () => {
  const [photoCurrent, setPhotoCurrent] = useState(0);

  const videos = ["GSyi7ze4EW0?si=-2MmdACJeIk6Qz4Y"];

  const photos = [
    "images/EditingPhotos/e0.jpg",
    "images/EditingPhotos/e1.JPG",
    "images/EditingPhotos/e2.jpg",
    "images/EditingPhotos/e3.jpg",
  ];

  const totalPhotos = photos.length + 1; // +1 for Instagram card

  const nextPhoto = () => {
    setPhotoCurrent((prev) => (prev + 1) % totalPhotos);
  };

  const prevPhoto = () => {
    setPhotoCurrent((prev) => (prev - 1 + totalPhotos) % totalPhotos);
  };

  const goToPhoto = (index) => {
    setPhotoCurrent(index);
  };

  return (
    <section className="editing-playground">
      <div className="section-title">
        <h2>Video EDITS</h2>
      </div>

      <div className="video-viewport">
        <motion.div
          className="video-layer"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
        >
          <iframe
            src={`https://www.youtube.com/embed/${videos[0]}?autoplay=1&mute=1`}
            title="Video Edit"
            allowFullScreen
          />
          <div className="video-overlay">
            <p>Visit my YouTube or Instagram for more video edits!</p>
          </div>
        </motion.div>
      </div>

      <div className="section-title" style={{ marginTop: "4rem" }}>
        <h2>Clicks</h2>
      </div>

      <div className="photo-slider-container">
        <motion.div
          className="photo-slider-track"
          animate={{ x: `-${photoCurrent * 100}%` }}
          transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
        >
          {photos.map((src, index) => (
            <div key={index} className="photo-slide">
              <img src={src} alt={`Edit ${index + 1}`} />
            </div>
          ))}

          <div className="photo-slide instagram-card">
            <div className="insta-content">
              <div className="insta-icon">📸</div>
              <h3>See more on Instagram</h3>
              <p>Check out my latest raw cuts and daily edits.</p>
              <a
                href="https://instagram.com/iaml0kesh"
                target="_blank"
                rel="noopener noreferrer"
                className="insta-btn"
              >
                FOLLOW @iaml0kesh
              </a>
            </div>
          </div>
        </motion.div>

        <div className="photo-nav">
          <button onClick={prevPhoto} className="round-btn">
            ←
          </button>
          <button onClick={nextPhoto} className="round-btn">
            →
          </button>
        </div>
      </div>

      <div className="dots-container">
        {[...Array(totalPhotos)].map((_, i) => (
          <div
            key={i}
            className={`dot ${i === photoCurrent ? "active" : ""}`}
            onClick={() => goToPhoto(i)}
          />
        ))}
      </div>
    </section>
  );
};
