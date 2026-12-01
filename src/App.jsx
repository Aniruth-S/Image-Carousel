
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  // List of images
  const images = [
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200",
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
    "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1200"
  ];

  // Track current image
  const [currentIndex, setCurrentIndex] = useState(0);

  // Next image
  const nextImage = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex + 1) % images.length
    );
  };

  // Previous image
  const previousImage = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex - 1 + images.length) % images.length
    );
  };

  // Automatic image rotation
  useEffect(() => {
    const interval = setInterval(() => {
      nextImage();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">

      <h1>Image Carousel</h1>
      <p className="subtitle">Explore beautiful moments</p>

      <div className="carousel">

        <img
          src={images[currentIndex]}
          alt={`Slide ${currentIndex + 1}`}
          className="carousel-image"
        />

        <button className="prev" onClick={previousImage}>
          &#10094;
        </button>

        <button className="next" onClick={nextImage}>
          &#10095;
        </button>

      </div>

      {/* Image navigation dots */}
      <div className="dots">
        {images.map((image, index) => (
          <span
            key={index}
            className={
              currentIndex === index
                ? "dot active"
                : "dot"
            }
            onClick={() => setCurrentIndex(index)}
          ></span>
        ))}
      </div>

      <p className="image-count">
        Image {currentIndex + 1} of {images.length}
      </p>

    </div>
  );
}

export default App;
