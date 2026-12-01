# Image-Carousel
# Ex05 Image Carousel
## Date: 30/11/2026

## AIM
To create a Image Carousel using React 

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

### Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo:
currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image:
currentIndex = (currentIndex - 1 + images.length) % images.length;

### Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

### Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM
**App.css**
```css

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Arial, sans-serif;
  background: #f8f9fc;
  color: #252525;
}

.container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 30px 20px;
}

/* Main Heading */
h1 {
  font-size: 32px;
  font-weight: 800;
  margin-bottom: 10px;
  letter-spacing: -0.8px;
  color: #000000;
  opacity: 1;
}

/* Subtitle */
.subtitle {
  color: #666666;
  font-size: 14px;
  margin-bottom: 28px;
}

/* Carousel Container */
.carousel {
  position: relative;
  width: 100%;
  max-width: 850px;
  height: 460px;
  overflow: hidden;
  border-radius: 18px;
  background: white;
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.09);
}

/* Carousel Image */
.carousel-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: opacity 0.3s ease;
}

/* Navigation Buttons */
button {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.95);
  color: #222222;
  font-size: 20px;
  cursor: pointer;
  box-shadow: 0 3px 12px rgba(0, 0, 0, 0.15);
  transition: 0.2s ease;
}

button:hover {
  background: #f28c28;
  color: white;
  transform: translateY(-50%) scale(1.08);
}

.prev {
  left: 18px;
}

.next {
  right: 18px;
}

/* Image Indicators */
.dots {
  display: flex;
  justify-content: center;
  gap: 9px;
  margin-top: 24px;
}

.dot {
  width: 9px;
  height: 9px;
  background: #d5d5d5;
  border-radius: 50%;
  cursor: pointer;
  transition: 0.3s ease;
}

.dot.active {
  width: 25px;
  border-radius: 10px;
  background: #f28c28;
}

/* Image Counter */
.image-count {
  margin-top: 14px;
  font-size: 13px;
  color: #666666;
}

/* Responsive Design */
@media (max-width: 600px) {
  h1 {
    font-size: 26px;
  }

  .carousel {
    height: 280px;
  }

  .container {
    padding: 20px 15px;
  }
}
```
**App.jsx**
```jsx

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
```

## OUTPUT
![alt text](<Screenshot 2026-12-01 151231.png>)

<video controls src="Screen Recording 2026-12-01 151405.mp4" title="Title"></video>



https://github.com/user-attachments/assets/7f8e17ef-37e3-44cf-be82-c7cc85b5e9a3



## RESULT
The program for creating Image Carousel using React is executed successfully.
